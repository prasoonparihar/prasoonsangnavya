import { motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef } from "react";
import type { JSX } from "react";

import ganeshaAsset from "@/assets/ganesha-darshan.jpg.asset.json";
import { usePrayerTransition } from "@/hooks/use-prayer-transition";
import { ringBell } from "@/lib/audio";

import { useEdition } from "./edition";
import { MandalaHalo } from "./ornaments";
import { ParticleCanvas } from "./particles";
import type { StreamConfig } from "./particles";

interface GaneshaProps {
  readonly onEnter: () => void;
}

const SHLOKA = [
  "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।",
  "निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥",
];
/** Position of the raised Abhaya Mudra palm within the artwork. */
const PALM = { x: 0.3, y: 0.47 };

function LotusBase(): JSX.Element {
  return (
    <svg
      viewBox="0 0 300 70"
      className="absolute -bottom-4 left-1/2 w-[115%] -translate-x-1/2"
      aria-hidden="true"
    >
      {Array.from({ length: 9 }, (_, i) => {
        const x = 30 + i * 30;
        return (
          <motion.path
            key={i}
            d={`M${String(x)} 60 C${String(x - 16)} 40 ${String(x - 6)} 18 ${String(x)} 8 C${String(x + 6)} 18 ${String(x + 16)} 40 ${String(x)} 60 Z`}
            fill="var(--lotus)"
            stroke="var(--gold)"
            strokeWidth="0.6"
            style={{ transformBox: "view-box", originX: `${String(x)}px`, originY: "60px" }}
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{ scaleY: [0, 1, 0.94, 1], opacity: 0.85 }}
            transition={{ delay: 0.6 + Math.abs(4 - i) * 0.12, duration: 1.4 }}
          />
        );
      })}
    </svg>
  );
}

export function GaneshaAct({ onEnter }: GaneshaProps): JSX.Element {
  const reduced = useReducedMotion() === true;
  const imageRef = useRef<HTMLDivElement>(null);
  const { copy } = useEdition();
  usePrayerTransition(onEnter);

  useEffect(() => {
    const bell = window.setTimeout(() => {
      ringBell(528, 0.18);
    }, 4200);
    return (): void => {
      window.clearTimeout(bell);
    };
  }, []);

  const palmOrigin = useCallback((): { x: number; y: number } | null => {
    const el = imageRef.current;
    if (el === null) {
      return null;
    }
    const rect = el.getBoundingClientRect();
    return { x: rect.left + rect.width * PALM.x, y: rect.top + rect.height * PALM.y };
  }, []);

  const stream: StreamConfig = {
    origin: palmOrigin,
    perSecond: 14,
    kinds: ["star", "dust", "rose", "star"],
  };

  return (
    <motion.section
      className="fixed inset-0 z-20 overflow-y-auto bg-[radial-gradient(ellipse_at_50%_30%,var(--gold-deep)_0%,var(--sindoor)_40%,var(--velvet-deep)_85%)]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 1 }}
    >
      <motion.div
        className="pointer-events-none fixed inset-0 z-40 bg-ivory"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 1.6, ease: "easeOut" }}
      />
      <div className="pointer-events-none fixed left-1/2 top-[34%] h-[180vmax] w-[180vmax] -translate-x-1/2 -translate-y-1/2 opacity-40">
        <div className="h-full w-full animate-rays bg-[repeating-conic-gradient(from_0deg,color-mix(in_oklab,var(--gold-bright)_55%,transparent)_0deg_4deg,transparent_4deg_14deg)] [mask-image:radial-gradient(circle,black_0%,transparent_60%)]" />
      </div>
      <div className="pointer-events-none fixed inset-0 z-30">
        <ParticleCanvas stream={stream} ambientDust={20} />
      </div>

      <div className="relative mx-auto flex min-h-full max-w-md flex-col items-center px-6 pb-10 pt-10">
        <p className="font-display text-[11px] tracking-[0.45em] text-gold-bright/80">
          {copy.darshan}
        </p>

        <div className="relative mt-4 w-[78%] max-w-[300px]">
          <motion.div
            className="absolute -inset-[30%] -top-[34%]"
            initial={{ scale: 0.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.8, ease: "easeOut" }}
          >
            <MandalaHalo className="h-full w-full" />
          </motion.div>
          <motion.div
            ref={imageRef}
            className="relative"
            animate={reduced ? {} : { scale: [1, 1.015, 1] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <img
              src={ganeshaAsset.url}
              alt="Lord Ganesha seated on a lotus, raising His palm in blessing"
              fetchPriority="high"
              width={1104}
              height={1472}
              className="relative h-auto w-full"
              style={{
                maskImage:
                  "radial-gradient(ellipse 50% 52% at 50% 48%, black 62%, transparent 100%)",
              }}
            />
            <LotusBase />
          </motion.div>
        </div>

        <div className="relative z-10 mt-5 w-full border-t border-gold/40 px-2 py-5 text-center shadow-glow backdrop-blur-sm">
          <motion.p
            className="font-deva text-xl text-gold-bright"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            ॥ श्री गणेशाय नमः ॥
          </motion.p>
          <div className="mt-4 space-y-2">
            {SHLOKA.map((line, i) => (
              <motion.p
                key={line}
                className="font-deva text-base leading-relaxed text-champagne"
                initial={{ opacity: 0, filter: "blur(6px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                transition={{ delay: 1.8 + i * 1.2, duration: 1 }}
              >
                {line}
              </motion.p>
            ))}
          </div>
          <motion.p
            className="mt-3 font-serif text-sm italic text-champagne/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 4 }}
          >
            {copy.shlokaMeaning}
          </motion.p>
        </div>
      </div>
    </motion.section>
  );
}

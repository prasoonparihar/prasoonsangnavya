import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronsDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { JSX, ReactNode, RefObject } from "react";

import envelopePaper from "@/assets/envelope-paper.jpg.asset.json";
import palaceVideo from "@/assets/living-palace-court.mp4.asset.json";
import palacePoster from "@/assets/scene-palace-court.jpg.asset.json";
import type { FamilyLine } from "@/lib/wedding";

import { useEdition } from "./edition";
import { CornerFlourish, FadeLine, InkText } from "./lettering";
import { LivingScene } from "./living-scene";
import { FloralRule, Kalava } from "./ornaments";

function Reveal({
  children,
  className = "",
}: {
  readonly children: ReactNode;
  readonly className?: string;
}): JSX.Element {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

function Lineage({ lines }: { readonly lines: ReadonlyArray<FamilyLine> }): JSX.Element {
  const [first, ...rest] = lines;
  return (
    <div className="mt-4 space-y-3 font-serif text-[16px] leading-snug text-sindoor">
      {first !== undefined && (
        <p>
          <span className="block font-display text-[10px] tracking-[0.3em] text-gold-deep">
            {first.label.toUpperCase()}
          </span>
          {first.names}
        </p>
      )}
      {rest.map((line) =>
        line.compact === true ? (
          <p key={line.label} className="family-relative">
            <span className="font-display text-[10px] text-gold-deep">{line.label}</span>
            <span>{line.names}</span>
          </p>
        ) : (
          <p key={line.label}>
            <span className="block font-display text-[10px] tracking-[0.3em] text-gold-deep">
              {line.label.toUpperCase()}
            </span>
            {line.names}
          </p>
        ),
      )}
    </div>
  );
}

function Badge({ children }: { readonly children: ReactNode }): JSX.Element {
  return (
    <span className="mt-4 inline-block rounded-full border border-gold/70 bg-ivory/80 px-4 py-1.5 font-display text-[10px] tracking-[0.3em] text-gold-deep shadow-[0_4px_14px_-6px_var(--gold-deep)]">
      {children}
    </span>
  );
}

function KalashEmblem(): JSX.Element {
  return (
    <motion.svg
      viewBox="0 0 80 90"
      className="mx-auto h-20 w-20 drop-shadow-[0_6px_10px_color-mix(in_oklab,var(--gold-deep)_50%,transparent)]"
      animate={{ y: [0, -4, 0] }}
      transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
      aria-hidden="true"
    >
      {[-24, -12, 0, 12, 24].map((a) => (
        <path
          key={a}
          d="M40 30 q-5 -12 0 -22 q5 10 0 22"
          fill="var(--leaf)"
          transform={`rotate(${String(a)} 40 30)`}
        />
      ))}
      <circle cx="40" cy="22" r="8" fill="oklch(0.55 0.1 60)" stroke="var(--gold-deep)" />
      <path
        d="M26 34 H54 L52 40 Q66 50 58 66 Q50 78 40 78 Q30 78 22 66 Q14 50 28 40 Z"
        fill="var(--gold)"
        stroke="var(--gold-deep)"
      />
      <path d="M24 54 H56" stroke="var(--sindoor)" strokeWidth="2.5" />
      <text
        x="40"
        y="70"
        textAnchor="middle"
        fontSize="11"
        fill="var(--sindoor)"
        fontFamily="var(--font-deva)"
      >
        ॐ
      </text>
    </motion.svg>
  );
}

function ScrollCue({
  label,
  target,
}: {
  readonly label: string;
  readonly target: RefObject<HTMLElement | null>;
}): JSX.Element {
  const [visible, setVisible] = useState(true);
  const reduce = useReducedMotion() === true;
  useEffect(() => {
    const onScroll = (): void => {
      if (window.scrollY > 40) {
        setVisible(false);
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return (): void => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label={label}
          onClick={() => {
            target.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
          }}
          className="fixed inset-x-0 bottom-0 z-20 mx-auto flex w-max flex-col items-center gap-1 px-4 pb-[calc(env(safe-area-inset-bottom)+1.25rem)] pt-3"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ delay: 3.5, duration: 0.6 }}
        >
          <motion.span
            className="grid h-11 w-11 place-items-center rounded-full border border-gold/80 bg-velvet/70 text-gold-bright shadow-glow backdrop-blur-sm"
            animate={reduce ? { y: 0 } : { y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronsDown className="h-5 w-5" />
          </motion.span>
          <span className="rounded-full bg-velvet/70 px-3 py-1 font-serif text-sm italic text-champagne backdrop-blur-sm">
            {label}
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export function RoyalArchAct(): JSX.Element {
  const { copy, wedding } = useEdition();
  const lineageRef = useRef<HTMLElement>(null);
  return (
    <div>
      <ScrollCue label={copy.scrollCue} target={lineageRef} />
      <LivingScene
        poster={palacePoster.url}
        video={palaceVideo.url}
        alt="Painted Udaipur palace courtyard with royal elephants, peacocks and parakeets"
        particles={["rose", "marigold"]}
      >
        <div className="palace-heading">
          <InkText
            as="p"
            text="॥ शुभ विवाह ॥"
            className="font-hindi-display text-2xl text-sindoor"
          />
          <FloralRule className="mt-2" />
          <FadeLine
            delay={0.2}
            className="mx-auto mt-2 max-w-[18rem] font-serif text-[15px] font-medium italic leading-relaxed text-sindoor text-ink-emboss"
            text={copy.invite}
          />
          <InkText
            as="h1"
            text={copy.groomName}
            delay={0.45}
            className="mt-2 font-royal text-6xl leading-tight text-sindoor text-ink-emboss"
          />
          <FadeLine
            delay={0.65}
            text={copy.withWord}
            className="my-1 font-display text-xs tracking-[0.4em] text-sindoor"
          />
          <InkText
            as="h1"
            text={copy.brideName}
            delay={0.85}
            className="font-royal text-6xl leading-tight text-sindoor text-ink-emboss"
          />
        </div>
      </LivingScene>

      {/* Couple and lineage on handmade paper */}
      <section
        ref={lineageRef}
        className="relative px-4 py-16"
        style={{ backgroundImage: `url(${envelopePaper.url})`, backgroundSize: "420px" }}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,color-mix(in_oklab,var(--gold-deep)_25%,transparent)_100%)]" />
        <div className="relative mx-auto max-w-md rounded-[2rem] border border-gold/70 bg-ivory/70 px-3 py-12 text-center shadow-[0_30px_60px_-30px_var(--gold-deep)] backdrop-blur-[2px]">
          <CornerFlourish className="left-2 top-2" />
          <CornerFlourish className="right-2 top-2" rotate={90} />
          <CornerFlourish className="bottom-2 right-2" rotate={180} />
          <CornerFlourish className="bottom-2 left-2" rotate={270} />
          <Reveal>
            <p className="font-display text-[10px] tracking-[0.4em] text-gold-deep">{copy.groom}</p>
            <InkText
              text={copy.groomName}
              className="mt-1 font-royal text-7xl leading-tight text-sindoor text-ink-emboss"
            />
            <Lineage lines={wedding.groomFamily} />
            <Badge>{copy.groomPlace}</Badge>
          </Reveal>

          <Reveal className="my-8">
            <Kalava knot className="h-12" />
            <KalashEmblem />
            <p className="mt-2 font-display text-sm tracking-[0.4em] text-gold-deep">
              {copy.withWord}
            </p>
          </Reveal>

          <Reveal>
            <p className="font-display text-[10px] tracking-[0.4em] text-gold-deep">{copy.bride}</p>
            <InkText
              text={copy.brideName}
              className="mt-1 font-royal text-7xl leading-tight text-sindoor text-ink-emboss"
            />
            <Lineage lines={wedding.brideFamily} />
            <Badge>{copy.bridePlace}</Badge>
          </Reveal>

          <Reveal className="mt-10">
            <div className="relative overflow-hidden rounded-2xl bg-[linear-gradient(135deg,var(--sindoor),var(--velvet))] px-5 py-6 text-ivory shadow-glow">
              <div className="pointer-events-none absolute inset-y-0 w-1/3 bg-[linear-gradient(90deg,transparent,color-mix(in_oklab,var(--gold-bright)_35%,transparent),transparent)] animate-sheen" />
              <p className="font-hindi-display text-lg text-gold-bright">शुभ मुहूर्त</p>
              <p className="mt-1 font-deco text-xl font-bold tracking-[0.08em] text-foil-emboss">
                {copy.muhuratDate}
              </p>
              <p className="mt-1 font-serif text-base italic text-champagne">{copy.muhuratPlace}</p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

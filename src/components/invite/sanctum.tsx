import { motion, useAnimationControls } from "framer-motion";
import { CalendarPlus, Copy, Download, MapPin, Share2 } from "lucide-react";
import { useEffect, useState } from "react";
import type { JSX } from "react";

import mandap from "@/assets/mandap-agni.png.asset.json";
import { ringBell } from "@/lib/audio";
import { countdownTo, googleCalendarUrl, icsContent, mapsUrl, MUHURAT_MS } from "@/lib/wedding";
import type { Countdown } from "@/lib/wedding";

import { useEdition } from "./edition";
import { FloralRule } from "./ornaments";
import { useParticles } from "./particles";

const KARPURA = [
  "कर्पूरगौरं करुणावतारं",
  "संसारसारम् भुजगेन्द्रहारम्।",
  "सदावसन्तं हृदयारविन्दे",
  "भवं भवानीसहितं नमामि॥",
];

function Jyotirlinga(): JSX.Element {
  return (
    <svg viewBox="0 0 200 200" className="mx-auto h-52 w-52" aria-hidden="true">
      <defs>
        <radialGradient id="linga-aura">
          <stop offset="0%" stopColor="var(--gold-bright)" stopOpacity="0.7" />
          <stop offset="100%" stopColor="var(--gold)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <motion.circle
        cx="100"
        cy="100"
        r="90"
        fill="url(#linga-aura)"
        animate={{ opacity: [0.6, 1, 0.6], scale: [0.95, 1.05, 0.95] }}
        style={{ transformBox: "view-box", originX: "100px", originY: "100px" }}
        transition={{ duration: 5, repeat: Infinity }}
      />
      {/* trishul with damru */}
      <g opacity="0.75">
        <path d="M100 12 V120" stroke="var(--gold)" strokeWidth="3" />
        <path
          d="M78 30 Q80 54 100 56 Q120 54 122 30"
          stroke="var(--gold)"
          strokeWidth="3"
          fill="none"
        />
        <path
          d="M100 6 L95 18 H105 Z M78 24 L74 34 H82 Z M122 24 L118 34 H126 Z"
          fill="var(--gold)"
        />
        <path
          d="M90 66 L110 66 L100 74 Z M90 82 L110 82 L100 74 Z"
          fill="var(--sindoor)"
          stroke="var(--gold)"
        />
      </g>
      {/* incense wisps */}
      {[60, 140].map((x, i) => (
        <motion.path
          key={x}
          d={`M${String(x)} 190 C${String(x - 12)} 160 ${String(x + 12)} 140 ${String(x)} 110 C${String(x - 10)} 90 ${String(x + 8)} 70 ${String(x)} 50`}
          stroke="var(--champagne)"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: [0, 1, 1], opacity: [0, 0.5, 0] }}
          transition={{ duration: 6, delay: i * 2, repeat: Infinity }}
        />
      ))}
      {/* yoni base and lingam */}
      <path
        d="M48 160 H140 Q160 160 166 152 H174 Q170 172 140 172 H60 Q44 172 48 160 Z"
        fill="oklch(0.3 0.02 30)"
        stroke="var(--gold)"
      />
      <path
        d="M78 160 V118 Q78 92 100 92 Q122 92 122 118 V160 Z"
        fill="oklch(0.25 0.02 30)"
        stroke="var(--gold)"
      />
      <path
        d="M86 112 H114 M86 118 H114 M86 124 H114"
        stroke="var(--ivory)"
        strokeWidth="1.6"
        opacity="0.8"
      />
      <circle cx="100" cy="118" r="3" fill="var(--sindoor)" />
      <path
        d="M80 148 Q100 156 120 148"
        stroke="var(--saffron)"
        strokeWidth="3"
        strokeDasharray="3 2"
        fill="none"
      />
    </svg>
  );
}

function TempleBell({ swinging }: { readonly swinging: number }): JSX.Element {
  const controls = useAnimationControls();
  useEffect(() => {
    if (swinging > 0) {
      void controls.start({
        rotate: [0, 26, -22, 17, -12, 8, -4, 2, 0],
        transition: { duration: 3, ease: "easeOut" },
      });
    }
  }, [swinging, controls]);
  return (
    <div className="relative mx-auto h-28 w-24">
      {swinging > 0 &&
        [0, 1, 2].map((i) => (
          <motion.span
            key={`${String(swinging)}-${String(i)}`}
            className="absolute left-1/2 top-16 h-12 w-12 -translate-x-1/2 rounded-full border border-gold-bright"
            initial={{ scale: 0.5, opacity: 0.9 }}
            animate={{ scale: 4, opacity: 0 }}
            transition={{ duration: 1.8, delay: i * 0.35 }}
          />
        ))}
      <motion.svg
        viewBox="0 0 80 100"
        className="h-full w-full"
        animate={controls}
        style={{ originX: "50%", originY: "0%" }}
        aria-hidden="true"
      >
        <path d="M40 0 V14" stroke="var(--gold)" strokeWidth="2" />
        <circle cx="40" cy="16" r="4" fill="none" stroke="var(--gold)" strokeWidth="2" />
        <path
          d="M40 20 Q20 22 18 52 Q16 70 8 76 H72 Q64 70 62 52 Q60 22 40 20 Z"
          fill="var(--gold)"
          stroke="var(--gold-deep)"
          strokeWidth="1.2"
        />
        <path d="M14 70 H66" stroke="var(--gold-bright)" strokeWidth="1.5" />
        <path d="M22 40 Q40 46 58 40" stroke="var(--gold-deep)" strokeWidth="1" fill="none" />
        <text
          x="40"
          y="62"
          textAnchor="middle"
          fontSize="12"
          fill="var(--sindoor)"
          fontFamily="var(--font-deva)"
        >
          ॐ
        </text>
        <motion.g
          animate={{ rotate: [0, -10, 10, 0] }}
          style={{ transformBox: "view-box", originX: "40px", originY: "50px" }}
        >
          <path d="M40 50 V84" stroke="var(--gold-deep)" strokeWidth="1.5" />
          <circle cx="40" cy="86" r="5" fill="var(--gold-deep)" />
        </motion.g>
      </motion.svg>
    </div>
  );
}

function useCountdown(): Countdown | null {
  const [value, setValue] = useState<Countdown | null>(null);
  useEffect(() => {
    const update = (): void => {
      setValue(countdownTo(MUHURAT_MS, Date.now()));
    };
    update();
    const id = window.setInterval(update, 1000);
    return (): void => {
      window.clearInterval(id);
    };
  }, []);
  return value;
}

// A traditional mandap frames the sacred fire and the ceremony countdown.
function AgniCountdown(): JSX.Element {
  const time = useCountdown();
  const { copy } = useEdition();
  const [d, h, m, s] = copy.units;
  const units: ReadonlyArray<readonly [string, number]> = [
    [d, time?.days ?? 0],
    [h, time?.hours ?? 0],
    [m, time?.minutes ?? 0],
    [s, time?.seconds ?? 0],
  ];
  return (
    <div className="text-center">
      <div className="mandap-scene relative overflow-hidden">
        <img
          src={mandap.url}
          alt="Traditional floral Hindu wedding mandap with a burning agnikund"
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
        <div className="mandap-glow pointer-events-none absolute left-[30%] top-[55%] h-[25%] w-[40%]" />
        <div className="absolute inset-x-[18%] top-[38%] text-center">
          <p className="font-hindi-display text-xl text-gold-bright">सप्तपदी</p>
          <p className="mt-1 font-serif text-base italic text-champagne">{copy.saptapadiSub}</p>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-4 divide-x divide-gold/40 border-y border-gold/40 py-3">
        {units.map(([label, value]) => (
          <div key={label}>
            <p className="font-deco text-2xl text-gold-bright tabular-nums">
              {String(value).padStart(2, "0")}
            </p>
            <p className="mt-1 font-display text-[9px] text-champagne/80">{label.toUpperCase()}</p>
          </div>
        ))}
      </div>
      {time?.done === true && (
        <p className="mt-3 font-script text-3xl text-gold-bright">{copy.done}</p>
      )}
    </div>
  );
}

function VenueCard({
  name,
  occasion,
  address,
  mapQuery,
}: {
  readonly name: string;
  readonly occasion: string;
  readonly address: string;
  readonly mapQuery: string;
}): JSX.Element {
  const [copied, setCopied] = useState(false);
  const { copy: text } = useEdition();
  const copy = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(mapQuery);
      setCopied(true);
      window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setCopied(false);
    }
  };
  return (
    <motion.div
      className="rounded-2xl border border-gold/50 bg-velvet/70 p-5 text-left"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <p className="font-display text-[10px] tracking-[0.25em] text-gold">
        {occasion.toUpperCase()}
      </p>
      <h3 className="mt-1 font-display text-lg text-gold-bright">{name}</h3>
      <p className="mt-1 font-serif text-[15px] leading-snug text-champagne/85">{address}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <a
          href={mapsUrl(mapQuery)}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-foil px-4 py-2 font-display text-[10px] font-semibold tracking-[0.15em] text-velvet-deep"
        >
          <MapPin className="h-3.5 w-3.5" /> {text.maps}
        </a>
        <button
          type="button"
          onClick={() => {
            void copy();
          }}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-gold/60 px-4 py-2 font-display text-[10px] tracking-[0.15em] text-gold-bright"
        >
          <Copy className="h-3.5 w-3.5" /> {copied ? text.copied : text.copyAddress}
        </button>
      </div>
    </motion.div>
  );
}

function downloadIcs(): void {
  const blob = new Blob([icsContent()], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "prasoon-navya-shubh-vivah.ics";
  link.click();
  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
}

function shareOnWhatsApp(message: string): void {
  const text = `${message}\n${window.location.href}`;
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");
}

export function SanctumAct(): JSX.Element {
  const particles = useParticles();
  const [rings, setRings] = useState(0);
  const { copy, wedding } = useEdition();

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,oklch(0.3_0.1_25)_0%,var(--midnight)_18%,var(--velvet-deep)_100%)] px-5 pb-16 pt-16 text-center">
      <div className="mx-auto max-w-md">
        <p className="font-deva text-sm text-gold">॥ ॐ नमः शिवाय ॥</p>
        <h2 className="mt-1 font-display text-xl tracking-[0.2em] text-gold-bright">
          {copy.graceOf}
        </h2>
        <p className="font-script text-4xl text-champagne">{copy.deities}</p>
        <div className="mt-4">
          <Jyotirlinga />
        </div>
        <div className="mt-2 space-y-1">
          {KARPURA.map((line, i) => (
            <motion.p
              key={line}
              className="font-deva text-[17px] leading-relaxed text-gold-bright"
              initial={{ opacity: 0, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, filter: "blur(0px)" }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.5, duration: 1 }}
            >
              {line}
            </motion.p>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => {
              particles.shower({ count: 75, kinds: ["belpatra", "marigold", "jasmine", "rose"] });
            }}
            className="cursor-pointer rounded-2xl border border-gold/60 bg-velvet/60 px-3 py-4 font-display text-[10px] tracking-[0.18em] text-gold-bright transition-colors hover:bg-velvet"
          >
            <span className="block font-deva text-base">पुष्प वर्षा</span>
            {copy.shower}
          </button>
          <button
            type="button"
            onClick={() => {
              ringBell(432, 0.4);
              setRings((n) => n + 1);
            }}
            className="cursor-pointer rounded-2xl border border-gold/60 bg-velvet/60 px-3 py-4 font-display text-[10px] tracking-[0.18em] text-gold-bright transition-colors hover:bg-velvet"
          >
            <span className="block font-deva text-base">घंटा</span>
            {copy.bell}
          </button>
        </div>
        <div className="mt-4">
          <TempleBell swinging={rings} />
        </div>

        <div className="mt-16">
          <p className="font-deva text-sm text-gold">पधारिए</p>
          <h2 className="font-display text-xl tracking-[0.25em] text-gold-bright">
            {copy.destinations}
          </h2>
          <FloralRule className="mt-2" />
          <div className="mt-6 space-y-4">
            {wedding.venues.map((venue) => (
              <VenueCard key={venue.name} {...venue} />
            ))}
          </div>
        </div>

        <div className="mt-16">
          <p className="font-deva text-sm text-gold">सात फेरे</p>
          <h2 className="font-display text-xl tracking-[0.25em] text-gold-bright">
            {copy.untilTitle}
          </h2>
          <p className="mb-4 font-serif text-sm italic text-champagne/70">{copy.untilSub}</p>
          <AgniCountdown />
          <div className="mt-6 grid grid-cols-1 gap-2 min-[380px]:grid-cols-3">
            <a
              href={googleCalendarUrl()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-foil px-3 py-2.5 font-display text-[10px] font-semibold tracking-[0.12em] text-velvet-deep"
            >
              <CalendarPlus className="h-3.5 w-3.5" /> {copy.calendar}
            </a>
            <button
              type="button"
              onClick={downloadIcs}
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-gold/60 px-3 py-2.5 font-display text-[10px] tracking-[0.12em] text-gold-bright"
            >
              <Download className="h-3.5 w-3.5" /> {copy.ics}
            </button>
            <button
              type="button"
              onClick={() => {
                shareOnWhatsApp(copy.shareText);
              }}
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-gold/60 px-3 py-2.5 font-display text-[10px] tracking-[0.12em] text-gold-bright"
            >
              <Share2 className="h-3.5 w-3.5" /> {copy.whatsapp}
            </button>
          </div>
        </div>

        <footer className="mt-20 rounded-t-[8rem] border border-b-0 border-gold/50 bg-velvet/50 px-6 pb-12 pt-16">
          <p className="font-display text-[10px] tracking-[0.3em] text-gold">{copy.regardsTitle}</p>
          <FloralRule className="mt-3" />
          <ul className="mt-5 space-y-2.5 font-serif text-[16px] text-champagne">
            {wedding.regards.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <p className="mt-8 font-deva text-base text-gold-bright">
            ॥ मङ्गलं पुण्डरीकाक्षो मङ्गलाय तनो हरिः ॥
          </p>
          <p className="mt-6 font-script text-3xl text-gold">{copy.signature}</p>
        </footer>
      </div>
    </section>
  );
}

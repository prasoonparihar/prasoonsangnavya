import { motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import type { JSX, PointerEvent } from "react";

import type { WeddingEvent } from "@/lib/wedding";

import paper from "@/assets/envelope-paper.jpg.asset.json";
import baraatVideo from "@/assets/living-baraat.mp4.asset.json";
import haldiVideo from "@/assets/living-haldi.mp4.asset.json";
import receptionVideo from "@/assets/reception-breeze.mp4.asset.json";
import sangeetVideo from "@/assets/living-sangeet.mp4.asset.json";
import tilakVideo from "@/assets/living-tilak.mp4.asset.json";
import baraatPoster from "@/assets/scene-baraat.jpg.asset.json";
import haldiPoster from "@/assets/scene-haldi.jpg.asset.json";
import receptionPoster from "@/assets/scene-reception.jpg.asset.json";
import sangeetPoster from "@/assets/scene-sangeet.jpg.asset.json";
import tilakPoster from "@/assets/scene-tilak.jpg.asset.json";

import { useEdition } from "./edition";
import { FadeLine, InkText } from "./lettering";
import { LivingScene } from "./living-scene";
import { FloralRule } from "./ornaments";
import { useParticles } from "./particles";
import type { ParticleKind } from "./particles";

const REVEAL_AT = 0.35;

interface ScratchCardProps {
  readonly label: string;
  readonly value: string;
  readonly detail: string;
  readonly forceReveal: boolean;
}

function ScratchCard({ label, value, detail, forceReveal }: ScratchCardProps): JSX.Element {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const [revealed, setRevealed] = useState(false);
  const particles = useParticles();
  const { copy } = useEdition();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d") ?? null;
    if (canvas === null || ctx === null) {
      return;
    }
    const dpr = Math.min(window.devicePixelRatio, 2);
    canvas.width = canvas.clientWidth * dpr;
    canvas.height = canvas.clientHeight * dpr;
    ctx.scale(dpr, dpr);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    const styles = getComputedStyle(canvas);
    const gold = styles.getPropertyValue("--gold").trim();
    const bright = styles.getPropertyValue("--gold-bright").trim();
    const deep = styles.getPropertyValue("--gold-deep").trim();
    const gradient = ctx.createLinearGradient(0, 0, w, h);
    gradient.addColorStop(0, deep);
    gradient.addColorStop(0.35, bright);
    gradient.addColorStop(0.6, gold);
    gradient.addColorStop(1, deep);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 400; i += 1) {
      ctx.fillStyle = i % 2 === 0 ? bright : deep;
      ctx.globalAlpha = 0.25;
      ctx.fillRect(Math.random() * w, Math.random() * h, 1, 1);
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = deep;
    ctx.font = copy.canvasLabelFont;
    ctx.textAlign = "center";
    ctx.fillText(label, w / 2, h / 2 - 4);
    ctx.font = copy.canvasHintFont;
    ctx.fillText(copy.scratchHint, w / 2, h / 2 + 16);
  }, [label, copy]);

  const finish = useCallback((): void => {
    if (revealed) {
      return;
    }
    setRevealed(true);
    const canvas = canvasRef.current;
    if (canvas !== null) {
      const rect = canvas.getBoundingClientRect();
      particles.burstAt(rect.left + rect.width / 2, rect.top + rect.height / 2, {
        count: 30,
        kinds: ["marigold", "jasmine", "rose", "star"],
        speed: 4,
      });
    }
  }, [particles, revealed]);

  useEffect(() => {
    if (forceReveal) {
      finish();
    }
  }, [forceReveal, finish]);

  const scratch = (event: PointerEvent<HTMLCanvasElement>): void => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d") ?? null;
    if (!drawing.current || canvas === null || ctx === null) {
      return;
    }
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 18, 0, Math.PI * 2);
    ctx.fill();
    if (Math.random() < 0.25) {
      particles.burstAt(event.clientX, event.clientY, {
        count: 3,
        kinds: ["dust", "star"],
        speed: 2,
      });
    }
  };

  const measure = (): void => {
    drawing.current = false;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d") ?? null;
    if (canvas === null || ctx === null) {
      return;
    }
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let clear = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 64) {
      total += 1;
      if ((data[i] ?? 255) === 0) {
        clear += 1;
      }
    }
    if (total > 0 && clear / total > REVEAL_AT) {
      finish();
    }
  };

  return (
    <div className="relative h-32 overflow-hidden rounded-2xl border border-gold bg-ivory shadow-[0_10px_30px_-18px_var(--gold-deep)]">
      <div className="flex h-full flex-col items-center justify-center px-2 text-center">
        <p className="font-display text-[10px] tracking-[0.3em] text-gold-deep">{label}</p>
        <p className="mt-1 font-display text-base font-semibold leading-tight text-sindoor">
          {value}
        </p>
        <p className="mt-1 font-serif text-sm italic leading-tight text-sindoor/80">{detail}</p>
      </div>
      <motion.div
        className="absolute inset-0"
        animate={{ opacity: revealed ? 0 : 1 }}
        transition={{ duration: 0.8 }}
        style={{ pointerEvents: revealed ? "none" : "auto" }}
      >
        <canvas
          ref={canvasRef}
          aria-label={`Gold foil covering the ${label.toLowerCase()}. Rub to scratch it away.`}
          role="img"
          className="h-full w-full cursor-grab touch-none"
          onPointerDown={(event) => {
            drawing.current = true;
            event.currentTarget.setPointerCapture(event.pointerId);
            scratch(event);
          }}
          onPointerMove={scratch}
          onPointerUp={measure}
          onPointerCancel={measure}
        />
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute inset-y-0 w-1/3 bg-[linear-gradient(90deg,transparent,var(--ivory),transparent)] opacity-50 animate-sheen" />
        </div>
      </motion.div>
    </div>
  );
}

const SCENES: Record<
  WeddingEvent["medallion"],
  { poster: string; video: string; tone: "light" | "dark"; drift: ReadonlyArray<ParticleKind> }
> = {
  diya: {
    poster: tilakPoster.url,
    video: tilakVideo.url,
    tone: "dark",
    drift: ["marigold", "dust"],
  },
  urli: {
    poster: haldiPoster.url,
    video: haldiVideo.url,
    tone: "light",
    drift: ["marigold", "jasmine"],
  },
  dhol: {
    poster: sangeetPoster.url,
    video: sangeetVideo.url,
    tone: "dark",
    drift: ["note", "star"],
  },
  horse: {
    poster: baraatPoster.url,
    video: baraatVideo.url,
    tone: "light",
    drift: ["rose", "rose", "marigold"],
  },
  chandelier: {
    poster: receptionPoster.url,
    video: receptionVideo.url,
    tone: "dark",
    drift: ["star", "dust"],
  },
};

function EventScene({ event }: { readonly event: WeddingEvent }): JSX.Element {
  const scene = SCENES[event.medallion];
  const dark = scene.tone === "dark";
  const featured = event.featured === true;
  const { copy } = useEdition();
  return (
    <LivingScene
      poster={scene.poster}
      video={scene.video}
      alt={`${event.title} scene`}
      tone={scene.tone}
      particles={scene.drift}
    >
      {featured && (
        <p
          className={`font-display text-[10px] tracking-[0.45em] ${dark ? "text-champagne/80" : "text-gold-deep"}`}
        >
          {copy.mainCeremony}
        </p>
      )}
      <InkText
        as="p"
        text={event.hindi}
        className={`mt-2 font-hindi-display text-2xl ${dark ? "text-gold-bright" : "text-sindoor"}`}
      />
      <InkText
        text={event.title}
        delay={0.3}
        className={`mt-1 font-royal leading-tight ${dark ? "text-foil-emboss" : "text-foil-deep"} ${featured ? "text-6xl" : "text-5xl"}`}
      />
      <div
        className={`mt-4 rounded-2xl px-5 py-3 ${dark ? "bg-velvet-deep/45 text-champagne" : "bg-ivory/70 text-sindoor"} backdrop-blur-[3px]`}
      >
        <FadeLine
          delay={0.9}
          text={event.date.toUpperCase()}
          className="font-deco text-sm font-bold tracking-[0.18em]"
        />
        <FadeLine delay={1.1} text={event.time} className="font-serif text-[17px] italic" />
        <FadeLine
          delay={1.3}
          text={event.place}
          className="mt-1 font-serif text-[15px] opacity-90"
        />
      </div>
    </LivingScene>
  );
}

export function FestivitiesAct(): JSX.Element {
  const [revealAll, setRevealAll] = useState(false);
  const { copy, wedding } = useEdition();

  return (
    <div>
      <section
        className="relative px-5 pb-16 pt-12"
        style={{ backgroundImage: `url(${paper.url})`, backgroundSize: "420px" }}
      >
        <div className="mx-auto max-w-md">
          <div className="text-center">
            <p className="font-hindi-display text-lg text-sindoor">मंगल उत्सव</p>
            <InkText text={copy.detailsTitle} className="font-royal text-6xl text-foil-emboss" />
            <FloralRule className="mt-2" />
          </div>
          <div className="mt-6 grid grid-cols-1 gap-3 min-[400px]:grid-cols-3">
            {copy.cards.map((card) => (
              <ScratchCard key={card.label} {...card} forceReveal={revealAll} />
            ))}
          </div>
          {!revealAll && (
            <div className="mt-4 text-center">
              <button
                type="button"
                onClick={() => {
                  setRevealAll(true);
                }}
                className="cursor-pointer rounded-full border border-gold-deep bg-ivory/60 px-5 py-2 font-display text-[11px] tracking-[0.25em] text-sindoor transition-colors hover:bg-gold/20"
              >
                {copy.uncover}
              </button>
            </div>
          )}
          <div className="mt-14 text-center">
            <p className="font-hindi-display text-lg text-sindoor">शुभ कार्यक्रम</p>
            <InkText
              text={copy.celebrationsTitle}
              className="font-royal text-6xl text-foil-emboss"
            />
            <p className="font-serif text-base italic text-sindoor/80">{copy.scrollHint}</p>
          </div>
        </div>
      </section>
      {wedding.events.map((event) => (
        <EventScene key={event.title} event={event} />
      ))}
    </div>
  );
}

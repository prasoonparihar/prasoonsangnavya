import { createContext, useContext, useEffect, useImperativeHandle, useRef } from "react";
import type { JSX, Ref } from "react";

export type ParticleKind = "belpatra" | "marigold" | "jasmine" | "rose" | "star" | "dust" | "note";

export interface BurstOptions {
  readonly count?: number;
  readonly kinds?: ReadonlyArray<ParticleKind>;
  readonly speed?: number;
  readonly fromTop?: boolean;
}

export interface ParticleHandle {
  burstAt: (clientX: number, clientY: number, options?: BurstOptions) => void;
  shower: (options?: BurstOptions) => void;
}

export interface StreamConfig {
  readonly origin: () => { x: number; y: number } | null;
  readonly perSecond: number;
  readonly kinds: ReadonlyArray<ParticleKind>;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vr: number;
  size: number;
  life: number;
  max: number;
  kind: ParticleKind;
  phase: number;
}

const COLORS = {
  gold: "oklch(0.88 0.13 88)",
  goldDeep: "oklch(0.7 0.13 75)",
  leaf: "oklch(0.55 0.13 140)",
  leafLight: "oklch(0.7 0.14 135)",
  marigold: "oklch(0.75 0.18 60)",
  marigoldDeep: "oklch(0.65 0.19 45)",
  jasmine: "oklch(0.98 0.01 90)",
  jasmineCore: "oklch(0.85 0.12 90)",
  rose: "oklch(0.5 0.2 18)",
  roseLight: "oklch(0.62 0.2 15)",
} as const;

function pick<T>(items: ReadonlyArray<T>, fallback: T): T {
  return items[Math.floor(Math.random() * items.length)] ?? fallback;
}

function drawParticle(ctx: CanvasRenderingContext2D, p: Particle): void {
  const fade = Math.min(1, p.life / 0.4, (p.max - p.life) / 0.8);
  ctx.save();
  ctx.globalAlpha = Math.max(0, fade);
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  const s = p.size;
  switch (p.kind) {
    case "belpatra": {
      ctx.fillStyle = COLORS.leaf;
      for (const angle of [-0.9, 0, 0.9]) {
        ctx.save();
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.ellipse(0, -s * 0.9, s * 0.42, s * 0.9, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = COLORS.leafLight;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -s * 1.6);
        ctx.stroke();
        ctx.restore();
      }
      break;
    }
    case "marigold": {
      for (let ring = 0; ring < 2; ring += 1) {
        ctx.fillStyle = ring === 0 ? COLORS.marigoldDeep : COLORS.marigold;
        const r = s * (ring === 0 ? 1 : 0.7);
        for (let i = 0; i < 10; i += 1) {
          ctx.save();
          ctx.rotate((i / 10) * Math.PI * 2 + ring * 0.3);
          ctx.beginPath();
          ctx.ellipse(0, -r * 0.55, r * 0.28, r * 0.5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
      ctx.fillStyle = COLORS.marigoldDeep;
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.25, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case "jasmine": {
      ctx.fillStyle = COLORS.jasmine;
      for (let i = 0; i < 5; i += 1) {
        ctx.save();
        ctx.rotate((i / 5) * Math.PI * 2);
        ctx.beginPath();
        ctx.ellipse(0, -s * 0.55, s * 0.26, s * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = COLORS.jasmineCore;
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.16, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case "rose": {
      const gradient = ctx.createLinearGradient(0, -s, 0, s);
      gradient.addColorStop(0, COLORS.roseLight);
      gradient.addColorStop(1, COLORS.rose);
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.moveTo(0, s);
      ctx.bezierCurveTo(s * 1.1, s * 0.2, s * 0.7, -s, 0, -s * 0.8);
      ctx.bezierCurveTo(-s * 0.7, -s, -s * 1.1, s * 0.2, 0, s);
      ctx.fill();
      break;
    }
    case "star": {
      ctx.fillStyle = COLORS.gold;
      ctx.shadowColor = COLORS.gold;
      ctx.shadowBlur = 8;
      ctx.beginPath();
      for (let i = 0; i < 8; i += 1) {
        const r = i % 2 === 0 ? s : s * 0.22;
        const a = (i / 8) * Math.PI * 2;
        ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
      break;
    }
    case "dust": {
      ctx.fillStyle = COLORS.gold;
      ctx.shadowColor = COLORS.gold;
      ctx.shadowBlur = 6;
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.35, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case "note": {
      ctx.fillStyle = COLORS.goldDeep;
      ctx.font = `${String(s * 2.4)}px serif`;
      ctx.fillText(Math.random() > 0.5 ? "♪" : "♫", -s, s);
      break;
    }
  }
  ctx.restore();
}

function spawn(kind: ParticleKind, x: number, y: number, speed: number, upward: boolean): Particle {
  const angle = upward ? -Math.PI / 2 + (Math.random() - 0.5) * 2.4 : Math.random() * Math.PI * 2;
  const v = speed * (0.4 + Math.random() * 0.9);
  const small = kind === "dust" || kind === "star";
  return {
    x,
    y,
    vx: Math.cos(angle) * v,
    vy: Math.sin(angle) * v,
    rot: Math.random() * Math.PI * 2,
    vr: (Math.random() - 0.5) * 0.12,
    size: small ? 2 + Math.random() * 4 : 5 + Math.random() * 6,
    life: 0,
    max: kind === "note" ? 2.6 : 3.5 + Math.random() * 3,
    kind,
    phase: Math.random() * Math.PI * 2,
  };
}

interface ParticleCanvasProps {
  readonly ref?: Ref<ParticleHandle>;
  readonly className?: string;
  readonly ambientDust?: number;
  readonly stream?: StreamConfig | null;
  readonly drift?: ReadonlyArray<ParticleKind>;
}

const MAX_PARTICLES = 420;

const noop = (): void => {
  // Particle effects are optional decoration.
};

export function ParticleCanvas({
  ref,
  className = "",
  ambientDust = 0,
  stream = null,
  drift,
}: ParticleCanvasProps): JSX.Element {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<Array<Particle>>([]);
  const streamRef = useRef<StreamConfig | null>(stream);
  streamRef.current = stream;
  const driftRef = useRef(drift);
  driftRef.current = drift;

  useImperativeHandle(ref, () => ({
    burstAt: (clientX, clientY, options = {}) => {
      const canvas = canvasRef.current;
      if (canvas === null) {
        return;
      }
      const rect = canvas.getBoundingClientRect();
      const kinds = options.kinds ?? ["star", "jasmine", "marigold"];
      const count = options.count ?? 40;
      for (let i = 0; i < count; i += 1) {
        particles.current.push(
          spawn(
            pick(kinds, "star"),
            clientX - rect.left,
            clientY - rect.top,
            options.speed ?? 5,
            false,
          ),
        );
      }
    },
    shower: (options = {}) => {
      const canvas = canvasRef.current;
      if (canvas === null) {
        return;
      }
      const width = canvas.clientWidth;
      const kinds = options.kinds ?? ["belpatra", "marigold", "jasmine", "rose"];
      const count = options.count ?? 75;
      for (let i = 0; i < count; i += 1) {
        const p = spawn(
          pick(kinds, "rose"),
          Math.random() * width,
          -20 - Math.random() * 300,
          0.6,
          false,
        );
        p.vy = 1 + Math.random() * 1.5;
        p.max = 7;
        particles.current.push(p);
      }
    },
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d") ?? null;
    if (canvas === null || ctx === null) {
      return noop;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let last = performance.now();
    let streamDebt = 0;

    const resize = (): void => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const tick = (now: number): void => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const list = particles.current;

      const dustCount = list.filter((p) => p.kind === "dust").length;
      if (dustCount < ambientDust && Math.random() < 0.3) {
        const p = spawn(
          "dust",
          Math.random() * width,
          height * (0.2 + Math.random() * 0.9),
          0.25,
          true,
        );
        p.max = 6 + Math.random() * 5;
        list.push(p);
      }

      const driftKinds = driftRef.current;
      if (driftKinds !== undefined && !reduced && Math.random() < 0.06 && list.length < 60) {
        const p = spawn(pick(driftKinds, "rose"), Math.random() * width, -16, 0.4, false);
        p.vy = 0.6 + Math.random() * 0.8;
        p.max = 12;
        list.push(p);
      }

      const config = streamRef.current;
      if (config !== null && !reduced) {
        const origin = config.origin();
        if (origin !== null) {
          streamDebt += config.perSecond * dt;
          while (streamDebt >= 1) {
            streamDebt -= 1;
            const p = spawn(pick(config.kinds, "star"), origin.x, origin.y, 2.2, false);
            p.vy = Math.abs(p.vy) * 0.3 - 0.6;
            list.push(p);
          }
        }
      }

      if (list.length > MAX_PARTICLES) {
        list.splice(0, list.length - MAX_PARTICLES);
      }

      ctx.clearRect(0, 0, width, height);
      const step = dt * 60;
      particles.current = list.filter((p) => {
        p.life += dt;
        if (p.kind === "dust") {
          p.vy -= 0.004 * step;
          p.x += Math.sin(p.life * 0.8 + p.phase) * 0.25 * step;
        } else if (p.kind === "note") {
          p.vy -= 0.03 * step;
          p.vx *= 0.98;
        } else if (p.kind === "star") {
          p.vy += 0.03 * step;
          p.vx *= 0.97;
        } else {
          p.vy = Math.min(p.vy + 0.05 * step, 1.8);
          p.vx = p.vx * 0.97 + Math.sin(p.life * 2 + p.phase) * 0.06 * step;
        }
        p.x += p.vx * step;
        p.y += p.vy * step;
        p.rot += p.vr * step;
        drawParticle(ctx, p);
        return p.life < p.max && p.y < height + 40;
      });
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return (): void => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [ambientDust]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}

export const ParticleContext = createContext<ParticleHandle>({ burstAt: noop, shower: noop });

export function useParticles(): ParticleHandle {
  return useContext(ParticleContext);
}

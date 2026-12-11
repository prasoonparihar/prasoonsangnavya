import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import type { MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { JSX, ReactNode } from "react";

import { ParticleCanvas } from "./particles";
import type { ParticleKind } from "./particles";

interface Tilt {
  readonly x: MotionValue<number>;
  readonly y: MotionValue<number>;
}

// Pointer or phone tilt, smoothed, in the range -1..1.
export function useTilt(): Tilt {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 60, damping: 18 });
  const y = useSpring(rawY, { stiffness: 60, damping: 18 });
  useEffect(() => {
    const onPointer = (event: PointerEvent): void => {
      rawX.set((event.clientX / window.innerWidth) * 2 - 1);
      rawY.set((event.clientY / window.innerHeight) * 2 - 1);
    };
    const onOrient = (event: DeviceOrientationEvent): void => {
      const gamma = event.gamma ?? 0;
      const beta = event.beta ?? 45;
      rawX.set(Math.max(-1, Math.min(1, gamma / 25)));
      rawY.set(Math.max(-1, Math.min(1, (beta - 45) / 25)));
    };
    window.addEventListener("pointermove", onPointer);
    window.addEventListener("deviceorientation", onOrient);
    return (): void => {
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("deviceorientation", onOrient);
    };
  }, [rawX, rawY]);
  return { x, y };
}

const noop = (): void => {
  // Nothing to clean up.
};

function LivingVideo({
  src,
  poster,
  alt,
}: {
  readonly src: string | undefined;
  readonly poster: string;
  readonly alt: string;
}): JSX.Element {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion() === true;
  const [near, setNear] = useState(false);
  const visible = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (el === null || src === undefined || reduced) {
      return noop;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visible.current = entry.isIntersecting;
          if (entry.isIntersecting) {
            setNear(true);
            if (el.readyState >= 2) {
              void el.play().catch(noop);
            }
          } else {
            el.pause();
          }
        }
      },
      { rootMargin: "450px 0px" },
    );
    observer.observe(el);
    return (): void => {
      observer.disconnect();
    };
  }, [src, reduced]);

  if (src === undefined || reduced) {
    return <img src={poster} alt={alt} loading="lazy" className="h-full w-full object-cover" />;
  }
  return (
    <video
      ref={ref}
      src={near ? src : undefined}
      poster={poster}
      muted
      autoPlay
      loop
      playsInline
      preload={near ? "auto" : "none"}
      onCanPlay={(event) => {
        if (visible.current) {
          void event.currentTarget.play().catch(noop);
        }
      }}
      aria-label={alt}
      className="h-full w-full object-cover"
    />
  );
}

interface LivingSceneProps {
  readonly poster: string;
  readonly video?: string;
  readonly alt: string;
  readonly children?: ReactNode;
  readonly particles?: ReadonlyArray<ParticleKind>;
  readonly tone?: "light" | "dark";
  readonly className?: string;
  readonly onTap?: () => void;
}

// A full-screen living painting: looping video over its still, scroll parallax,
// pointer/phone tilt, drifting particles and a text area over the sky.
export function LivingScene({
  poster,
  video,
  alt,
  children,
  particles,
  tone = "light",
  className = "",
  onTap,
}: LivingSceneProps): JSX.Element {
  const ref = useRef<HTMLElement>(null);
  const tilt = useTilt();
  const reduced = useReducedMotion() === true;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const artY = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);
  const textY = useTransform(scrollYProgress, [0, 0.5, 1], ["40px", "0px", "-60px"]);
  const artX = useTransform(tilt.x, [-1, 1], ["2.5%", "-2.5%"]);
  const rotY = useTransform(tilt.x, [-1, 1], [-3, 3]);
  const rotX = useTransform(tilt.y, [-1, 1], [2, -2]);
  const fgX = useTransform(tilt.x, [-1, 1], ["-14px", "14px"]);

  const scrim =
    tone === "dark"
      ? "bg-[linear-gradient(180deg,color-mix(in_oklab,var(--velvet-deep)_70%,transparent)_0%,transparent_45%,transparent_70%,color-mix(in_oklab,var(--velvet-deep)_65%,transparent)_100%)]"
      : "bg-[radial-gradient(ellipse_75%_38%_at_50%_24%,color-mix(in_oklab,var(--ivory)_88%,transparent)_0%,color-mix(in_oklab,var(--ivory)_50%,transparent)_55%,transparent_80%),linear-gradient(180deg,transparent_75%,color-mix(in_oklab,var(--velvet-deep)_45%,transparent)_100%)]";

  return (
    <section
      ref={ref}
      className={`relative h-[100svh] min-h-[640px] overflow-hidden bg-velvet-deep ${className}`}
      style={{ perspective: "1100px" }}
    >
      <motion.div className="absolute inset-0" style={{ rotateX: rotX, rotateY: rotY }}>
        <motion.div className="absolute -inset-[3%]" style={reduced ? {} : { y: artY, x: artX }}>
          <div className="h-full w-full">
            <LivingVideo src={video} poster={poster} alt={alt} />
          </div>
        </motion.div>
      </motion.div>
      <div className={`pointer-events-none absolute inset-0 ${scrim}`} />
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_120px_20px_var(--velvet-deep)] opacity-60" />
      {particles !== undefined && (
        <motion.div className="pointer-events-none absolute inset-0" style={{ x: fgX }}>
          <ParticleCanvas ambientDust={14} drift={particles} />
        </motion.div>
      )}
      {onTap !== undefined && (
        <button
          type="button"
          onClick={onTap}
          aria-label={`${alt} — tap for a blessing`}
          className="absolute inset-0 z-[5] cursor-pointer outline-hidden"
        />
      )}
      <motion.div
        className="scene-copy pointer-events-none relative z-10 mx-auto flex h-full max-w-md flex-col items-center px-6 text-center"
        style={reduced ? {} : { y: textY }}
      >
        {children}
      </motion.div>
    </section>
  );
}

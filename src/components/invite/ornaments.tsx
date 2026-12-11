import { motion } from "framer-motion";
import type { JSX } from "react";

// Spinning gold mandala ring used behind deities and as the act-to-act portal.
export function MandalaHalo({ className = "" }: { readonly className?: string }): JSX.Element {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="halo-glow">
          <stop offset="0%" stopColor="var(--gold-bright)" stopOpacity="0.55" />
          <stop offset="70%" stopColor="var(--gold)" stopOpacity="0.12" />
          <stop offset="100%" stopColor="var(--gold)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="98" fill="url(#halo-glow)" />
      <motion.g
        style={{ transformBox: "view-box", originX: "100px", originY: "100px" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      >
        <circle
          cx="100"
          cy="100"
          r="92"
          fill="none"
          stroke="var(--gold-bright)"
          strokeWidth="0.6"
          strokeDasharray="2 4"
        />
        {Array.from({ length: 24 }, (_, i) => (
          <path
            key={i}
            d="M100 8 C104 16 104 22 100 28 C96 22 96 16 100 8 Z"
            fill="none"
            stroke="var(--gold-bright)"
            strokeWidth="0.7"
            transform={`rotate(${String(i * 15)} 100 100)`}
          />
        ))}
      </motion.g>
      <motion.g
        style={{ transformBox: "view-box", originX: "100px", originY: "100px" }}
        animate={{ rotate: -360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        <circle cx="100" cy="100" r="74" fill="none" stroke="var(--gold)" strokeWidth="0.8" />
        {Array.from({ length: 16 }, (_, i) => (
          <circle
            key={i}
            cx="100"
            cy="26"
            r="2.2"
            fill="var(--gold-bright)"
            transform={`rotate(${String(i * 22.5)} 100 100)`}
          />
        ))}
      </motion.g>
    </svg>
  );
}

// The red kalava thread that runs between sections, with an optional sacred knot.
export function Kalava({
  knot = false,
  className = "",
}: {
  readonly knot?: boolean;
  readonly className?: string;
}): JSX.Element {
  return (
    <svg viewBox="0 0 40 80" className={`mx-auto h-16 w-8 ${className}`} aria-hidden="true">
      <motion.path
        d="M20 0 C28 14 12 26 20 40 C28 54 12 66 20 80"
        fill="none"
        stroke="var(--sindoor)"
        strokeWidth="1.6"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4 }}
      />
      <path
        d="M21 0 C29 14 13 26 21 40 C29 54 13 66 21 80"
        fill="none"
        stroke="var(--saffron)"
        strokeWidth="0.6"
        opacity="0.7"
      />
      {knot && (
        <g>
          <circle cx="20" cy="40" r="5" fill="var(--sindoor)" />
          <path
            d="M15 40 Q20 34 25 40 Q20 46 15 40"
            fill="none"
            stroke="var(--saffron)"
            strokeWidth="0.8"
          />
        </g>
      )}
    </svg>
  );
}

// Small marigold-and-mango-leaf divider with a centred bloom.
export function FloralRule({ className = "" }: { readonly className?: string }): JSX.Element {
  return (
    <svg viewBox="0 0 240 20" className={`mx-auto h-5 w-60 ${className}`} aria-hidden="true">
      <path d="M0 10 H95 M145 10 H240" stroke="var(--gold)" strokeWidth="0.8" />
      {[100, 140].map((x) => (
        <path
          key={x}
          d={`M${String(x)} 10 q${x < 120 ? "6 -7 12 0" : "-6 -7 -12 0"} q${x < 120 ? "-6 7 -12 0" : "6 7 12 0"}`}
          fill="var(--leaf)"
        />
      ))}
      <circle cx="120" cy="10" r="7" fill="var(--saffron)" />
      <circle cx="120" cy="10" r="4" fill="var(--gold-bright)" />
    </svg>
  );
}

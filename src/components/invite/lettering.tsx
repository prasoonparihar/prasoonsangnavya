import { motion } from "framer-motion";
import type { JSX } from "react";

interface InkTextProps {
  readonly text: string;
  readonly className?: string;
  readonly delay?: number;
  readonly as?: "h1" | "h2" | "p";
}

// Animate the whole shaped text run: transparent gradient text on nested,
// transformed letters disappears in WebKit and also breaks cursive joins.
export function InkText({ text, className = "", delay = 0, as = "h2" }: InkTextProps): JSX.Element {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
    >
      {text}
    </Tag>
  );
}

// Soft reveal for supporting lines.
export function FadeLine({
  text,
  className = "",
  delay = 0,
}: Omit<InkTextProps, "as">): JSX.Element {
  return (
    <motion.p
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1, delay }}
    >
      {text}
    </motion.p>
  );
}

// Ornate gold corner flourish, rotated per corner.
export function CornerFlourish({
  className = "",
  rotate = 0,
}: {
  readonly className?: string;
  readonly rotate?: number;
}): JSX.Element {
  return (
    <svg
      viewBox="0 0 80 80"
      className={`pointer-events-none absolute h-16 w-16 ${className}`}
      style={{ transform: `rotate(${String(rotate)}deg)` }}
      aria-hidden="true"
    >
      <path d="M4 76 V30 Q4 4 30 4 H76" fill="none" stroke="var(--gold)" strokeWidth="1.6" />
      <path d="M12 76 V34 Q12 12 34 12 H76" fill="none" stroke="var(--gold)" strokeWidth="0.6" />
      <path
        d="M20 20 Q32 26 28 40 Q22 30 20 20 Z M20 20 Q26 32 40 28 Q30 22 20 20 Z"
        fill="var(--gold)"
      />
      <circle cx="20" cy="20" r="3" fill="var(--gold-bright)" />
      <path d="M44 4 q6 6 0 12 q-6 -6 0 -12 M4 44 q6 6 12 0 q-6 -6 -12 0" fill="var(--gold)" />
    </svg>
  );
}

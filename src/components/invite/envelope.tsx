import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import type { JSX } from "react";

import paper from "@/assets/envelope-paper.jpg.asset.json";
import { Button } from "@/components/ui/button";
import { startMusic } from "@/lib/audio";

import { useEdition } from "./edition";

interface EnvelopeProps {
  readonly onOpened: () => void;
}

export function EnvelopeAct({ onOpened }: EnvelopeProps): JSX.Element {
  const [opened, setOpened] = useState(false);
  const reduced = useReducedMotion() === true;
  const { copy } = useEdition();
  useEffect(() => {
    if (!opened) {
      return (): void => {};
    }
    const timer = window.setTimeout(onOpened, reduced ? 150 : 650);
    return (): void => {
      window.clearTimeout(timer);
    };
  }, [opened, onOpened, reduced]);

  return (
    <motion.section
      className="fixed inset-0 z-20 flex flex-col items-center justify-center overflow-y-auto bg-velvet-deep px-6 py-8"
      animate={{ opacity: opened ? 0 : 1, y: opened && !reduced ? -12 : 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0.15 : 0.65, ease: "easeInOut" }}
    >
      <div className="mb-8 max-w-sm text-center">
        <p className="font-deva text-sm text-gold">॥ श्री गणेशाय नमः ॥</p>
        <p className="mt-5 font-royal text-4xl leading-tight text-champagne">{copy.envelopeLead}</p>
        <p className="mt-1 font-royal text-3xl text-champagne">{copy.envelopeLead2}</p>
        <p className="mt-4 font-serif text-base italic text-champagne/80">{copy.envelopeWelcome}</p>
      </div>
      <Button
        variant="ghost"
        disabled={opened}
        onClick={() => {
          startMusic();
          setOpened(true);
        }}
        aria-label={copy.envelopeOpen}
        className="relative block h-[210px] w-full max-w-[310px] shrink-0 overflow-hidden rounded-md border border-gold/70 bg-ivory p-0 shadow-glow hover:bg-ivory disabled:opacity-100"
        style={{ backgroundImage: `url(${paper.url})`, backgroundSize: "360px" }}
      >
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 310 210"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 0 L155 112 L310 0 M0 210 L113 85 M310 210 L197 85"
            fill="none"
            stroke="var(--gold)"
            strokeWidth="1"
          />
        </svg>
        <span className="absolute left-1/2 top-[110px] flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-gold bg-sindoor font-deva text-3xl text-gold-bright shadow-glow">
          ॐ
        </span>
        <span className="absolute inset-x-0 bottom-4 text-center font-display text-xs text-sindoor">
          {copy.envelopeCard}
        </span>
      </Button>
      <p className="mt-8 font-display text-xs text-gold">{copy.envelopeHint}</p>
    </motion.section>
  );
}

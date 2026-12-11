import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw, Volume2, VolumeX } from "lucide-react";
import { useRef, useState } from "react";
import type { JSX } from "react";

import { EnvelopeAct } from "./envelope";
import { FestivitiesAct } from "./festivities";
import { GaneshaAct } from "./ganesha";
import { MusicPlayer } from "./music-player";
import { Button } from "@/components/ui/button";
import { Kalava, MandalaHalo } from "./ornaments";
import { ParticleCanvas, ParticleContext } from "./particles";
import type { ParticleHandle } from "./particles";
import { RoyalArchAct } from "./royal-arch";
import { SanctumAct } from "./sanctum";
import { setMuted, startMusic } from "@/lib/audio";
import type { Lang } from "@/lib/wedding";

import { EditionContext, editionFor } from "./edition";

type Stage = "envelope" | "ganesha" | "story";

export function Invitation({ lang }: { readonly lang: Lang }): JSX.Element {
  const edition = editionFor(lang);
  const { copy } = edition;
  const [stage, setStage] = useState<Stage>("envelope");
  const [muted, setMutedState] = useState(false);
  const particleRef = useRef<ParticleHandle>(null);

  const handle: ParticleHandle = {
    burstAt: (x, y, options) => {
      particleRef.current?.burstAt(x, y, options);
    },
    shower: (options) => {
      particleRef.current?.shower(options);
    },
  };

  const toggleSound = (): void => {
    const next = !muted;
    setMutedState(next);
    if (!next) {
      startMusic();
    }
    setMuted(next);
  };

  const replay = (): void => {
    window.scrollTo({ top: 0 });
    setStage("envelope");
  };

  const enterStory = (): void => {
    window.scrollTo({ top: 0 });
    setStage("story");
  };

  return (
    <EditionContext.Provider value={edition}>
      <ParticleContext.Provider value={handle}>
        <main
          lang={lang}
          className={`relative min-h-screen bg-velvet-deep ${lang === "hi" ? "lang-hi" : ""}`}
        >
          <MusicPlayer />
          <nav
            aria-label={lang === "en" ? "Invitation language" : "निमंत्रण की भाषा"}
            className="fixed left-3 top-3 z-[70] flex rounded-full border border-gold/60 bg-velvet-deep/90 p-1 shadow-glow backdrop-blur-sm"
          >
            <Link
              to="/"
              aria-label="English invitation"
              aria-current={lang === "en" ? "page" : undefined}
              className={`rounded-full px-3 py-1.5 font-display text-[11px] tracking-[0.12em] transition-colors ${
                lang === "en" ? "bg-gold text-velvet-deep" : "text-gold-bright"
              }`}
            >
              English
            </Link>
            <Link
              to="/hindi"
              aria-label="हिंदी निमंत्रण"
              aria-current={lang === "hi" ? "page" : undefined}
              className={`rounded-full px-3 py-1.5 font-display text-[11px] tracking-[0.12em] transition-colors ${
                lang === "hi" ? "bg-gold text-velvet-deep" : "text-gold-bright"
              }`}
            >
              हिंदी
            </Link>
          </nav>
          <AnimatePresence mode="wait">
            {stage === "envelope" && (
              <EnvelopeAct
                key="envelope"
                onOpened={() => {
                  setStage("ganesha");
                }}
              />
            )}
            {stage === "ganesha" && <GaneshaAct key="ganesha" onEnter={enterStory} />}
          </AnimatePresence>

          {stage === "story" && (
            <motion.div
              className="relative mx-auto max-w-[520px] overflow-hidden shadow-[0_0_80px_-20px_var(--gold-deep)]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.3 }}
            >
              {/* The halo's ring expands into the palace arch */}
              <motion.div
                className="pointer-events-none fixed left-1/2 top-1/2 z-30 h-64 w-64 -translate-x-1/2 -translate-y-1/2"
                initial={{ scale: 0.6, opacity: 1 }}
                animate={{ scale: 6, opacity: 0 }}
                transition={{ duration: 1.8, ease: "easeIn" }}
              >
                <MandalaHalo className="h-full w-full" />
              </motion.div>
              <RoyalArchAct />
              <div className="bg-cream">
                <Kalava />
              </div>
              <FestivitiesAct />
              <SanctumAct />
            </motion.div>
          )}

          {stage !== "envelope" && (
            <div className="fixed right-2 top-2 z-50 flex gap-2">
              <Button
                variant="ghost"
                size="icon"
                type="button"
                onClick={toggleSound}
                title={muted ? copy.musicOn : copy.musicOff}
                aria-label={muted ? copy.musicOn : copy.musicOff}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-gold/60 bg-velvet-deep/70 text-gold-bright backdrop-blur-sm"
              >
                {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                type="button"
                onClick={replay}
                title={copy.replay}
                aria-label={copy.replay}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-gold/60 bg-velvet-deep/70 text-gold-bright backdrop-blur-sm"
              >
                <RotateCcw className="h-4 w-4" />
              </Button>
            </div>
          )}

          <div className="pointer-events-none fixed inset-0 z-[60]">
            <ParticleCanvas ref={particleRef} />
          </div>
        </main>
      </ParticleContext.Provider>
    </EditionContext.Provider>
  );
}

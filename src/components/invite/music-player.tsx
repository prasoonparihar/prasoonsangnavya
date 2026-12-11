import { useEffect, useSyncExternalStore } from "react";
import type { JSX } from "react";

import { getMusicStatus, prepareMusic, startMusic, subscribeMusic } from "@/lib/audio";
import type { MusicStatus } from "@/lib/audio";

import { useEdition } from "./edition";

function serverStatus(): MusicStatus {
  return "loading";
}

export function MusicPlayer(): JSX.Element {
  const { copy } = useEdition();
  const status = useSyncExternalStore(subscribeMusic, getMusicStatus, serverStatus);
  useEffect(() => {
    prepareMusic();
  }, []);
  const needsTap = status === "blocked" || status === "unavailable";
  if (!needsTap) {
    return <></>;
  }
  return (
    <aside
      aria-label="Wedding song"
      className="fixed bottom-16 right-3 z-[70] rounded-full border border-gold bg-velvet-deep/90 px-4 py-2 shadow-glow"
    >
      <button
        type="button"
        onClick={startMusic}
        className="cursor-pointer font-display text-[11px] tracking-[0.22em] text-gold-bright"
      >
        {status === "unavailable" ? copy.songUnavailable : copy.playSong}
      </button>
    </aside>
  );
}

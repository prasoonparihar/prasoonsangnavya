/** Browser-only audio: one song file, plus a synthesized temple bell. */
import songAsset from "@/assets/mangal-rang.m4a.asset.json";

export type MusicStatus = "loading" | "playing" | "blocked" | "unavailable";

const SONG_URL = songAsset.url;

let song: HTMLAudioElement | null = null;
let requested = false;
let muted = false;
let status: MusicStatus = "loading";
const listeners = new Set<() => void>();
let context: AudioContext | null = null;
let master: GainNode | null = null;

function getAudio(): { ctx: AudioContext; out: GainNode } | null {
  try {
    if (context === null) {
      context = new AudioContext();
      master = context.createGain();
      master.gain.value = muted ? 0 : 0.9;
      master.connect(context.destination);
    }
    if (context.state === "suspended") {
      void context.resume().catch(() => {
        // A missing audio device must not interrupt the invitation.
      });
    }
    if (master === null) {
      return null;
    }
    return { ctx: context, out: master };
  } catch {
    return null;
  }
}

// A resonant bronze temple bell around 432 Hz.
export function ringBell(base = 432, volume = 0.32): void {
  const audio = getAudio();
  if (audio === null) {
    return;
  }
  const { ctx, out } = audio;
  const now = ctx.currentTime;
  const partials: ReadonlyArray<readonly [number, number, number]> = [
    [0.5, 0.5, 5.5],
    [1, 1, 4.5],
    [2.01, 0.55, 3],
    [2.76, 0.4, 2.4],
    [4.07, 0.25, 1.6],
    [5.43, 0.15, 1.1],
    [8.9, 0.06, 0.6],
  ];
  for (const [ratio, amp, decay] of partials) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = base * ratio;
    osc.detune.value = (ratio * 7) % 5;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume * amp, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + decay);
    osc.connect(gain).connect(out);
    osc.start(now);
    osc.stop(now + decay + 0.1);
  }
}

function updateStatus(next: MusicStatus): void {
  status = next;
  for (const listener of listeners) {
    listener();
  }
}

export function getMusicStatus(): MusicStatus {
  return status;
}

export function subscribeMusic(listener: () => void): () => void {
  listeners.add(listener);
  return (): void => {
    listeners.delete(listener);
  };
}

// One source only: the song file. Never a second, competing track.
async function attempt(): Promise<void> {
  const player = song;
  if (player === null || !requested || muted) {
    return;
  }
  try {
    await player.play();
    updateStatus("playing");
  } catch {
    updateStatus("blocked");
  }
}

// Prepared on mount so the very first tap can start playback inside the gesture.
export function prepareMusic(): void {
  if (song !== null) {
    return;
  }
  song = new Audio(SONG_URL);
  song.loop = true;
  song.preload = "auto";
  song.volume = 0.9;
  song.addEventListener("playing", () => {
    updateStatus("playing");
  });
  song.addEventListener("error", () => {
    updateStatus("unavailable");
  });
  if (requested) {
    void attempt();
  }
}

export function startMusic(): void {
  requested = true;
  void attempt();
}

export function setMuted(value: boolean): void {
  muted = value;
  if (context !== null && master !== null) {
    master.gain.setTargetAtTime(value ? 0 : 0.9, context.currentTime, 0.15);
  }
  if (song === null) {
    return;
  }
  if (value) {
    song.pause();
    return;
  }
  void attempt();
}

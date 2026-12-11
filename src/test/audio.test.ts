import { afterEach, describe, expect, it, vi } from "vitest";

class TestAudio {
  static instances: Array<TestAudio> = [];
  src: string;
  loop = false;
  preload = "";
  volume = 1;
  plays = 0;
  pauses = 0;
  rejectNext = false;
  private handlers: Record<string, Array<() => void>> = {};

  constructor(src: string) {
    this.src = src;
    TestAudio.instances.push(this);
  }

  addEventListener(name: string, handler: () => void): void {
    const list = this.handlers[name] ?? [];
    list.push(handler);
    this.handlers[name] = list;
  }

  emit(name: string): void {
    for (const handler of this.handlers[name] ?? []) {
      handler();
    }
  }

  play(): Promise<void> {
    this.plays += 1;
    if (this.rejectNext) {
      return Promise.reject(new Error("autoplay blocked"));
    }
    return Promise.resolve();
  }

  pause(): void {
    this.pauses += 1;
  }
}

const tick = async (): Promise<void> => {
  await new Promise<void>((resolve) => {
    window.setTimeout(resolve, 0);
  });
};

afterEach(() => {
  vi.unstubAllGlobals();
  TestAudio.instances = [];
});

describe("single song source", () => {
  it("prepares one looping song file and plays only after a guest taps", async () => {
    vi.resetModules();
    vi.stubGlobal("Audio", TestAudio);
    const audio = await import("@/lib/audio");
    audio.prepareMusic();
    audio.prepareMusic();
    expect(TestAudio.instances).toHaveLength(1);
    const song = TestAudio.instances[0];
    if (song === undefined) {
      throw new Error("Song not prepared");
    }
    expect(song.src).toContain("mangal-rang.m4a");
    expect(song.loop).toBe(true);
    expect(song.plays).toBe(0);
    audio.startMusic();
    expect(song.plays).toBe(1);
    audio.setMuted(true);
    expect(song.pauses).toBe(1);
    audio.setMuted(false);
    expect(song.plays).toBe(2);
  });

  it("reports blocked playback instead of starting a second track", async () => {
    vi.resetModules();
    vi.stubGlobal("Audio", TestAudio);
    const audio = await import("@/lib/audio");
    audio.prepareMusic();
    const song = TestAudio.instances[0];
    if (song === undefined) {
      throw new Error("Song not prepared");
    }
    song.rejectNext = true;
    audio.startMusic();
    await tick();
    expect(audio.getMusicStatus()).toBe("blocked");
    expect(song.plays).toBe(1);
    song.rejectNext = false;
    song.emit("playing");
    expect(audio.getMusicStatus()).toBe("playing");
  });

  it("plays a song requested before the file was prepared", async () => {
    vi.resetModules();
    vi.stubGlobal("Audio", TestAudio);
    const audio = await import("@/lib/audio");
    audio.startMusic();
    expect(TestAudio.instances).toHaveLength(0);
    audio.prepareMusic();
    const song = TestAudio.instances[0];
    if (song === undefined) {
      throw new Error("Song not prepared");
    }
    expect(song.plays).toBe(1);
  });
});

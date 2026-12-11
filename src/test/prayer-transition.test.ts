import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { usePrayerTransition } from "@/hooks/use-prayer-transition";

afterEach(() => {
  vi.useRealTimers();
});

describe("automatic Ganesha transition", () => {
  it("enters the elephant scene after prayers without a guest tap", () => {
    vi.useFakeTimers();
    let transitions = 0;
    renderHook(() => {
      usePrayerTransition(() => {
        transitions += 1;
      });
    });
    act(() => {
      vi.advanceTimersByTime(9999);
    });
    expect(transitions).toBe(0);
    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(transitions).toBe(1);
  });

  it("cancels a pending transition when the prayer screen leaves", () => {
    vi.useFakeTimers();
    let transitions = 0;
    const hook = renderHook(() => {
      usePrayerTransition(() => {
        transitions += 1;
      });
    });
    hook.unmount();
    act(() => {
      vi.advanceTimersByTime(10_000);
    });
    expect(transitions).toBe(0);
  });
});

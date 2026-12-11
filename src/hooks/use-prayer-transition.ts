import { useEffect } from "react";

/**
 * Leave enough time for both shloka lines and their translation to appear.
 * @param onComplete - Advances to the first celebration scene.
 */
export function usePrayerTransition(onComplete: () => void): void {
  useEffect(() => {
    const timer = window.setTimeout(onComplete, 10_000);
    return (): void => {
      window.clearTimeout(timer);
    };
  }, [onComplete]);
}

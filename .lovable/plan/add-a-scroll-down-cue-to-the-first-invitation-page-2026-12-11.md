# Add a "scroll down" cue to the first invitation page

## The problem
After Ganesha, the page with the names fills the whole screen. Nothing shows that more follows below, so guests may wait for it to move on by itself.

## What guests will see
- **A small animated cue at the bottom of the screen**, sitting above the fountain: a gold arrow that bobs gently, with a short line under it.
  - English: "Scroll down to continue"
  - Hindi: "आगे देखने के लिए नीचे स्क्रॉल करें"
- It fades in about 2 seconds after the page appears, once the names have finished drawing, so it doesn't crowd the opening.
- **Tapping the cue** scrolls smoothly to the next section, for guests who don't think to swipe.
- It **fades away once the guest starts scrolling**, and doesn't come back.
- The colours match the page's gold and maroon, with a soft dark glow so it reads over the painting. There are no hearts.

## Optional extra
- Peek: make the first page slightly shorter than the screen, so the top of the next section shows at the bottom. This is another hint that more follows. It's off by default, because it trims the painting.

## Technical details
- Add `copy.scrollCue` (en/hi) in `src/lib/copy.ts`.
- Add a `ScrollCue` element in `royal-arch.tsx` (the hero section): absolutely positioned near the bottom with safe-area padding. It's a `button` with an aria-label, and its Framer Motion bob loop is disabled under reduced motion.
- Hide it from a `scroll` listener (window.scrollY > 40) set up in an effect, with cleanup.
- On click, call `scrollIntoView({ behavior: "smooth" })` on the next section's element.
- Check it on both `/` and `/hindi` at 393px width. Confirm the cue shows up, that a tap scrolls the page, and that the cue hides after scrolling.

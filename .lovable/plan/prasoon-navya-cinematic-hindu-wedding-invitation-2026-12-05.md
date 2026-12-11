# Prasoon & Navya — Cinematic Hindu Wedding Invitation

A single, mobile-first (9:16) storybook invitation in five acts. It follows your brief closely, with the creative upgrades listed below. The family hierarchy, events, venues, dates and every cultural rule (no hearts, no "Royal Kshatriya", no photos, no RSVP, no repeated event lists) stay exactly as written.

## Creative upgrades on top of the brief

- **One continuous camera.** Instead of separate screens, each act hands off to the next through a shared object: the envelope's light portal becomes Ganesha's halo; the halo's ring becomes the Jharokha arch; the arch's diya flame becomes the first medallion on the timeline spine; the spine ends in the Jyotirlinga's glow. It feels like one unbroken shot.
- **Golden hour → night arc.** Palette moves with the story: candlelit velvet (Act I), sunrise gold (Ganesha), warm afternoon cream (palace), dusk saffron (festivities), starlit midnight crimson (Baba Baidyanath). The sky literally darkens as the guest scrolls toward the wedding night.
- **A personal opening line.** Before the seal, a small handwritten-style line: "A sacred thread is being tied… you are part of it." Below it, a general welcome for every guest: "Aapka Hardik Swagat — with love, the Singh & Parihar families". The same invite works for everyone.
- **Saat Phere as the countdown.** The countdown is drawn as a sacred fire (agni kund) with seven glowing rings; one ring completes for each passing stage (months, days, hours…), echoing the seven vows.
- **Sindoor-red thread motif.** A thin kalava (red sacred thread) runs through the whole page as a visual guide, knotting at the "— With —" union point between Prasoon and Navya.
- **Light Hindi touches.** Short Hindi headers above English ones ("Shubh Vivah", "Mangal Utsav", "Padhariye") for warmth, with English kept primary for readability.
- **Gentle pacing.** Ganesha darshan waits for the guest's tap (with a soft 14s cue, never a cut). A small music on/off and "replay story" control sits in a corner.
- **Respectful motion.** Guests with reduced-motion settings get the same content with calm fades.

## The five acts (as in your brief)

1. **Candlelit Threshold** — ivory envelope, gold ॐ wax seal with ripples; tap breaks the seal, flap hinges open in 3D, three doves fly out, golden portal blooms, temple bell rings and music begins.
2. **Vighnaharta's Darshan** — Lord Ganesha with spinning mandala halo, breathing lotus pedestal, blessing stream of gold dust and rose petals from the raised palm. The prayers begin with the Vakratunda Mahakaya shloka (वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ। निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥), appearing line by line in glowing Devanagari under ॥ श्री गणेशाय नमः ॥, with a soft bell at the end, then "Receive Blessings & Enter Celebrations".
3. **Raas, Rajwada & Royal Arch** — Jharokha arch with palace skyline, two bowing caparisoned elephants with swinging marigold garlands, peacocks, parakeets carrying a toran, swaying brass diyas; Pichwai-style Radha-Krishna by a Kadamba tree with jhoola, flute notes and butterflies (tap for jasmine burst + flute melody); full couple and lineage details in your exact order.
4. **Living Scroll of Festivities** — three gold-foil scratch cards (Date, Time, Venue) with sheen and flower burst at 35%, "Uncover All Details"; scroll-drawn golden spine timeline with five animated medallions (Tilak, Haldi & Mehendi, Sangeet, Baraat & Shubh Vivah featured, Grand Reception in navy & champagne gold).
5. **Baba Baidyanath Sanctum & Finale** — incense wisps, Trishul/Damru aura, Karpura Gauram shloka; "Shower Bel Patra & Flowers" and swinging "Mandir Ghanta" bell; three venue cards with Maps and Copy Address; live countdown, Google Calendar, .ics download, WhatsApp share; footer of regards in exact order with closing shloka.

## Imagery
- A museum-grade Lord Ganesha artwork will be generated (no image was supplied), blended into the scene with a soft radial vignette, not a boxed card.
- Elephants, peacocks, Radha-Krishna, diyas, bells and medallions are hand-built vector art so they can move.

## Points to confirm
- Bride's parents: confirmed. Both sides show Smt. Sunita Singh & Shri Sanjay Kumar Singh, as in the brief.
- Hosting: this project publishes on Lovable with one click; the GitHub Pages workflow from the brief is not needed here. You can still connect GitHub to keep a copy of the code.

## Technical details
- Stack is this project's TanStack Start + React + Tailwind v4 + TypeScript; add `framer-motion` and `lucide-react`. The `vite base` / GitHub Actions items are dropped (Lovable hosting).
- Single route `/` composed of `src/components/invite/` act components; shared `useAudio` (YouTube IFrame API `e8dLwwJ1dsE` start 15, fallback Web Audio Yaman shehnai + tanpura drone, 432 Hz bell synthesis), canvas particle engine (bel patra, marigold, jasmine, rose, star shapes — no heart paths) with `pointer-events-none`.
- Browser-only code (audio, canvas, YouTube) runs in effects/guarded for SSR.
- Fonts via `<link>` in root head: Cinzel, Cinzel Decorative, Cormorant Garamond, Great Vibes, Montserrat, plus Tiro Devanagari Hindi for Sanskrit.
- Design tokens (velvet, ivory, antique gold, sindoor, midnight, navy, champagne) in `src/styles.css` as oklch.
- Event/venue/family data in one typed `src/lib/wedding.ts`; small vitest for countdown target and .ics content.
- Page title/description/OG set for WhatsApp previews; tap handlers use pointer events for iOS reliability; no horizontal overflow.

# Invitation v2: Living Paintings

The goal is to take the invitation from "nice web page" to "a moving painting". Everything you liked stays: the Baba Baidyanath Shivling section, all the family details and the order of events. Everything flat gets rebuilt.

## Ideas taken from your video (inspiration, not a copy)
- **Full-screen painted scenes, one per moment.** Each section fills the phone screen with its own watercolour-miniature world, instead of cards on a flat colour.
- **Window framing.** A carved Mughal arch or jharokha window frames each scene, with palm fronds, bougainvillea and marigolds in the foreground for depth.
- **A distinct world for every ceremony.** The timeline becomes a sequence of painted scenes the guest swipes or scrolls through (layout below).
- **Text written onto the scene.** Coloured calligraphy appears letter by letter over the painting.
- **Gentle life everywhere.** Birds cross the sky, petals drift, umbrellas sway and water sparkles in the fountains.

```text
Tilak         -> temple courtyard at dusk, brass diyas, rangoli
Haldi/Mehendi -> sunny garden of yellow blossoms and lotus pond
Sangeet       -> twilight terrace, dhol players and folk dancers, crescent moon
Baraat/Vivah  -> rose-pink Rajasthani palace courtyard, decorated horse, mandap
Reception     -> midnight garden, glittering star curtain, lanterns (navy and champagne)
```
- People appear only as deities and as painted dhol players or dancers. The couple never appears, keeping your no-photos rule.

## What changes

### 1. Real, painted art that moves
- Radha-Krishna, the royal elephants, the peacocks, the parakeets carrying the toran and the palace will be new artworks painted in the same museum-quality style as the Ganesha (rich Pichwai and Rajasthani miniature, gold leaf).
- **Living paintings:** the key artworks also become short, seamless looping video clips made from those paintings:
  - Krishna playing the flute, His peacock feather swaying and the jhoola moving.
  - The elephants raising and bowing their trunks.
  - Peacocks shimmering and opening their tails.
  - Diya flames flickering.
  The clips play silently in a loop like moving miniatures. On slow connections the still painting shows instead.
- **Real 3D depth (parallax):** each scene is built in layers (sky, palace, elephants, foreground marigolds and diyas). The layers move at different speeds as the guest scrolls, and tilt slightly when the phone tilts or the mouse moves, so the scene feels like a diorama.

### 2. A cinematic envelope opening
- A photo-real envelope: textured handmade paper, real gold-leaf jasmine embossing and a glossy wax ॐ seal with highlights.
- The opening plays as one smooth, choreographed sequence (about 4 seconds), with no jumps:
  1. The seal cracks into pieces with a gold shockwave.
  2. The flap swings open with weight and a slight bounce.
  3. The letter rises out, and the camera pushes into it.
  4. Light pours from the card and dissolves into Ganesha's halo.
- The envelope tilts gently in 3D under the guest's finger or mouse before it is opened.

### 3. Rich, moving backgrounds instead of flat colour
- Each act gets its own living backdrop that blends into the next:
  - Envelope: deep velvet with drifting candlelight bokeh.
  - Ganesha: rays of sunrise light slowly turning behind Him.
  - Palace: a sunset sky over Udaipur-style havelis, with clouds and flying birds.
  - Festivities: dusk turning into twilight, with floating lanterns and diya glow.
  - Sanctum: unchanged.
- A subtle silk-and-gold-leaf texture runs under all text cards, so nothing looks flat.

### 4. Grand wedding lettering
- Names in a heavy ornate display face with real gold-foil lettering: a metallic gradient, an embossed edge and a light sweep that passes across it.
- Devanagari headings in a bold calligraphic Hindi face.
- Names and headings appear letter by letter, as if written in ink.
- Ornate gold frames and corner flourishes around the family and event cards.

### 5. Festivities as painted scenes
- The five events above each become a full-screen painted scene with its details written in grand calligraphy, replacing the plain timeline cards. The gold scratch cards stay as a playful reveal before them.

### 6. Content fix
- Tilak Ceremony venue: **Singh Nivas, Near Rampur Hanuman Mandir, Deoghar**.

## Kept as is
- The Baba Baidyanath sanctum: the Shivling, incense, flower shower, temple bell and shloka.
- The Ganesha artwork and the Vakratunda shloka.
- The family order, events, venues, countdown, calendar and WhatsApp buttons.
- No hearts, no "Royal Kshatriya", no photos, no RSVP.

## Cost note
Each looping video clip uses more credits than an image. About 5 to 6 short clips are planned (Radha-Krishna, elephants, peacocks, and the Sangeet and Baraat scenes), plus around 10 paintings.

## Technical details
- Artwork: generated with the image CLI in the Ganesha style, then turned into 5-second loops with an image-to-video model using the still as the start and end frame for seamless looping. Stored as Lovable assets (MP4 plus a poster JPG).
- Videos: `muted playsInline loop autoPlay`, poster first, lazy-loaded below the fold, paused off-screen with IntersectionObserver, and a static poster for reduced-motion guests (media-loading skill).
- Parallax: Framer Motion `useScroll`/`useTransform` per layer, plus pointer/deviceorientation tilt (with the iOS permission requested on the seal tap). Layers are cut-out PNGs with transparent edges, or masked with radial/linear gradients.
- Envelope: a single Framer Motion timeline (`useAnimate`) with spring physics. Transforms and opacity only, `will-change`, a textured paper image layer, seal shards as clip-path pieces, and a camera push via scale/translateZ on a perspective wrapper.
- Backgrounds: a lightweight canvas bokeh/lantern layer plus CSS conic light rays; the per-act gradient changes with scroll progress.
- Fonts: add Rozha One or Yatra One (Devanagari display) and Playfair Display SC / Cinzel Decorative 900 for names; a `text-foil-emboss` utility with layered gradients and text-shadow.
- Data: update the Tilak `place` in `src/lib/wedding.ts`.
- The flat SVG `palace-art.tsx` and `radha-krishna.tsx` are replaced. `sanctum.tsx` is untouched apart from shared background tokens.

# Hermogen page draft — "Open the file"

Second page of the family, built next to the Palamedes page (`../weg/`) so the
style guide can be derived from both. Facts: `FACTS.md`. Image prompts:
`IMAGE-PROMPTS.md`. `index.html` is generated: edit `build/template.html` and
the texts in `build/page.py`, then run `build/prep.py` (specimens) and
`build/page.py` (page). `prep.py` needs `HERMOGEN_SITE_APP` (the `site/app` folder of a Hermogen checkout); both scripts keep intermediate data in `build/.tmp` unless `HERMOGEN_BUILD_TMP` is set. The scripts were adapted for the repository after the page was generated and have not been re-run from here.

## The story

Reader: a designer or design engineer who was sent a logo as a PNG and has
been burnt by vectorizers. They judge by opening the file. One promise: *Get
the drawing back.* Primary action: try it on your own file (free preview).

1. Opening: a real bad input and the real SVG, with a cut you can move. →
   "At this size every vectorizer looks fine. The difference shows when you
   open the file."
2. Now open the file: the same input through a contour tracer and through
   Hermogen, as picture, as anchor points, as source. → "Fewer points are not
   the goal. Being able to change things is."
3. It is a stroke, so change the stroke: two sliders write two attributes of
   the real SVG; layers come back whole; soft pixels are information; no model
   guesses. → "One good example proves little."
4. Sixty-one logos, six ways to vectorize them: a score on a ruler, a size as
   bars to scale, a count of two kinds as a table; where the others are ahead;
   nine comparison pages. → "Good output has to be worth its price."
5. You pay for anchor points: the unit, what each example would cost, packs,
   plans, the rules in one line each, the enterprise licence.
6. When Hermogen is the wrong tool, with the better tool named.
7. The practical questions (file handling, input, output, how it works,
   automation, who is behind it), then the close.

Device chosen: **inspection**. One result is looked at ever more closely
(picture → points → source → edit → price), on a "drafting stone" that keeps
the chosen example through the page. Rejected: following one icon through the
engine's stages, which would repeat the Palamedes journey and explain the
machine before proving the result.

## Shared with Palamedes (candidates for the guide)

- Sizing: fluid root font size, `--step-*` type scale, rem against 18 px,
  em breakpoints at 60em and 73.75em, 77.78rem container, 1400 px reference.
- Type: Cinzel Hellenic only for h1, h2, the closing headline and the big
  measurement numerals (sentence case, left aligned, tracking 0.01–0.012em,
  line-height 1.04 / 1.16); system-ui for everything else; the italic voice
  is the system italic at weight 500; ui-monospace for code. No web font
  requests besides the one local woff2.
- Ground: limestone tile plus paper grain; paper slips with a soft shadow.
- Story mechanics: one belief per section, an italic hand-over sentence with a
  short bronze rule above it, proof at the spot with its scope note in small
  print, a form per kind of information, signpost links (arrow + plain name),
  an honest "wrong tool" section, questions as `<details>`.
- Interaction rules: term bubbles as buttons with a dotted underline and a
  filled "?" disc (native popover); nothing changes height in place (variants
  are stacked in one grid cell); no scroll listeners, reveals happen once via
  IntersectionObserver; complete without JS; reduced motion gets final states;
  links that leave the site carry a north-east arrow.
- Anatomy: slim header (lockup, four anchors, primary action), deep-coloured
  close, footer with family line.
- Photographs: off-grid, bleeding to the viewport edge, italic captions; one
  wide band before the close.

## Hermogen's own

- Device: inspection of one result instead of a journey; the continuity
  object is the example on the stone, not a thread.
- Colour roles: **slate blue** (the architect's tunic, the mark's navy) is the
  construction: actions, wireframes, the deep "blueprint" chapters with a
  faint grid. **Bronze** is the measure: numbers, dimension lines, the price.
  **Terracotta** is what you were given and what a tracer makes of it (input
  tag, tracer points, "where the others are ahead"). Green is not used.
- Forms: dimension lines for quantities; blueprint wireframes with anchor
  points; a ruler for a score; a construction arc with its centre mark as the
  recurring ornament in the hand-overs.
- Captions on the opening photo and the site band are paper slips laid over
  the picture edge (Palamedes sets captions beside the photo).
- Primary action colour is the product's lead colour (slate here, terracotta
  on Palamedes). The guide has to decide whether that is the rule.

Differences from the sibling's current CSS: external links on buttons carry
the arrow after the label (`.ext::after`); Palamedes marks external signposts
with the arrow in front. Price figures in the tables are system sans, not
Cinzel.

## What is real, what is not

- Real: the five inputs, Hermogen's five SVGs (unedited, from the product
  site's data), the tracer SVGs (VTracer 1.0.0 run locally on the same
  inputs), all counts and bytes, the benchmark figures, prices and limits.
- Computed by this page: anchor-point counts (billing rule applied by
  `build/prep.py`) and the example prices. The app's own count decides.
- Illustration: none. No Hermogen binary was run; a release build was not
  available without building.
- Left out on purpose: the brand-logo specimens the product site uses
  (Spotify, Figma, Coca-Cola, Olympic rings). They show the core use case best
  but raise a trademark question that is Sebastian's to decide.

## Checked

- 1400 px: three look-and-fix passes on slices; 390 px: two passes.
- No document overflow at 360, 390, 768, 960, 1180, 1400, 1920; no console
  errors or failed requests.
- Keyboard: example picker and view tabs (arrow keys), the cut and both
  sliders, reset, a term bubble (Enter opens, Escape closes), the layer
  toggle (Space), a question (Enter). Page height is identical for all five
  examples.
- Without JS: the two pictures stand side by side, picker, tabs, layer toggle,
  bubbles and questions still work; sliders are hidden with a note.
- Reduced motion: everything in its final state.
- Scroll with motion on (headless Chromium, 1400 × 900, 45 px per frame):
  median 10.5 ms per frame, p95 26 ms, one frame over 34 ms; no scroll
  listeners.
- Contrast computed for 21 pairs: lowest text pair 4.87:1 (terracotta on
  stone), everything else above 5:1.
- Not checked: Safari and Firefox, screen readers, touch devices, browsers
  without `:has()` (they fall back to the camera example in the points view)
  or without `popover`.

## Open questions

- Brand logos as examples, yes or no.
- Is the web app live at `app.hermogen.design`, and are these the prices?
- Upload retention and VAT wording (open in the legal drafts).
- Should the comparison name the tracer (VTracer) or stay generic?
- Launch offers ("+50 % nodes on your first pack") are in `pricing.md` as an
  example only and are not on the page.

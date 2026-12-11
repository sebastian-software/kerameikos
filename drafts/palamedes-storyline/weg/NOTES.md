# Draft 1, version 2 — "One sentence, followed" (`weg`)

Version 1 is kept in `../weg-v1/`. Version 2 keeps its story and adds draft 2's
number displays, links at the spot, a second half that answers the reader's own
questions, and interaction and motion layered on top.

**The story.** The sentence "Your trip starts tomorrow." is written (I),
collected (II), translated (III), compiled (IV), shipped (V) and read (VI).
Then the thread ends and the reader's questions begin, in the order someone
adopting a library asks them: elsewhere, in two years, on my machine, coming
from something else, the wrong choice, coding agents, the short questions.
Every part opens with an italic hand-over sentence from the part before.

**Continuity.** The terracotta thread and the sentence tag as in version 1; the
thread now runs light over two clay panels and into the green shore. After the
visitor's screen a thinner dotted path continues with a hollow "?" bead at each
question (numeral beads = stops, question beads = questions).

**A form for each kind of information (new)**
- Duration: very large number, to-scale bar race, React Intl set apart (stop II).
- Size: large number plus a kB ruler. Footprint: two squares to scale by area (V).
- A link: one signpost form (arrow, plain destination) where the question comes
  up; "↑" signposts point back up the page. The header is trimmed to anchors.
- Side answers in a stop: three short notes under a drawn stroke. CLI checks:
  command left, one line right, no invented output.
- Places, foundations, machine behaviour: label-and-text rows with a different
  kind of label each (place, number, state). Other libraries: a two-column list.
- Example apps: a matrix of live-demo links, six frameworks plus four in Preview.

**Interaction and motion** (all content is in the HTML; `draft.js` has no scroll handler)
- One-shot reveals: an IntersectionObserver adds `.is-reached` once per element.
  The curve between two stops fades in, beads fill, sentence tags arrive
  (opacity and transform only). The tall rails of the thread are simply drawn.
- Race at stop II runs once in real time when in view (72.55 ms is over at once,
  fbtee takes 7.26 s), with "Run it again". Ruler bars and squares grow in at V.
  All of them animate `transform`, not `clip-path`.
- Opening slip: four languages (en, de, es, fr) stacked in one grid cell, so the
  slip keeps the height of the tallest; only opacity changes.
- Stop VI: language switch (de, en, es, fr) and seats 1 / 3. All eight variants
  are in the card, one shows; a visually hidden live region announces the change.
- Seven term bubbles (macro, extraction, .po, ICU MessageFormat, compiled,
  hydration, locale): `<button popovertarget>` plus `popover`. The marker is a
  filled disc with "?" beside a dotted underline (clay on stone, light clay on
  green). Without popover support they render as a plain list before the close.
- Short questions are native `<details>`. URL rows highlight on hover (CSS only).
- Example matrix: every cell links to its live demo (↗, German variant where the
  address carries the language): 24 for the six first-party frameworks, 16 for
  the four Preview integrations, plus the Vite MDX demo and the Node backend
  source. URL shapes come from `docs/demo-deployments.md`; all 42 links
  answered 200 on 2026-12-11.
- `prefers-reduced-motion`: no reveals, no cycling, final state.
  Automated browsers get the still state too; add `?motion` to see motion there.

**Scroll performance (version 3).** Version 2 set a custom property on every
journey section in a scroll handler each frame; the property is inherited, so
every frame restyled and repainted whole sections behind a clip-path. Measured
in headless Chromium at 1400×900 with 4× CPU throttling over a 12 s scroll
(relative numbers): main-thread task time 3.2–3.4 s → 1.9–2.1 s, style recalc
850–1070 ms → about 190 ms, raster 10.0–10.2 s → 3.2–3.4 s. The still state
needs 0.5 s of tasks and 2.3 s of raster. Not measured on a real GPU.

**Type and colour.** Two faces, no network fonts: Cinzel Hellenic (local woff2, one
weight) for the h1, the stop and question headlines, the closing headline and the
big measurement numerals; `system-ui` for everything else, including the italic
voice (hand-overs, the travelling sentence, the quotation) at weight 500;
`ui-monospace` for code. Cinzel Hellenic has no lowercase: lowercase letters
render as small capitals, so sentence-case wording appears as capitals with
small capitals, left-aligned, tracking +0.01em, line-height 1.04–1.16. It has no
italic either, so the coloured second line of the h1 is upright terracotta.
Sizes: h1 step 6 (67 px at 1400), headlines up to step 5, at most three lines
at 1400 px. Colours unchanged: fired clay `#86361d` with SVG relief
(`assets/clay.svg`), cream `#f8f2e4`, clay wash `#f0d9c8`.

**Checked** (screenshots and scripts in `pal/shots/weg/v2/`)
- Looked at: 1400 (all slices, twice, plus a last pass), 390 (all slices), 1024
  and 768 (crops), thread mid-scroll, race at 0.6 s and 3.2 s, sizes growing,
  an open bubble at 1400 and 390, an open question. Version 3 checks are in
  `pal/shots/weg/perf/` (perf.mjs, check.mjs, lines.mjs).
- No horizontal overflow at nine widths from 360 to 1760; no console errors.
- Keyboard with Playwright: term opens with Enter and Space, focus moves into
  the bubble, Escape closes and returns focus, Close button works; language and
  seat buttons work with Enter and Space; `<details>` opens with Enter. Touch:
  bubble opens on tap and closes on an outside tap.
- Reduced motion and no-JS states verified by script (switch hidden without JS,
  all eight answers and seven bubbles in the DOM).
- Contrast of every new pair: lowest 5.35:1. All 72 links match the lists in
  `FACTS.md` / `FACTS-2.md`; heading levels are ordered, one h1.
- Not tested: screen readers, Safari and Firefox (Chromium only), hover
  highlights, the no-popover fallback in a real old browser.

**Open questions / weak spots**
- The page is long (about 18,600 px at 1400, 28,600 px at 390).
- The seat lines for es and fr in the switch are my illustration, not
  product facts; they need a native check. "Hydration" is a general definition.
- `/docs/backend-servers` serves as the target for Node command-line tools too.
- Matrix links point at the German variants; the route, subdomain and domain
  demos also exist in en, es and fr.
- The real-time race takes 7 s to finish; values are readable from the start.
- Textures are generated (clay) or cut from a photograph (limestone).
- Link targets come from the repository's route files, not from the live site.

**Sizing model (added after version 2)**
- Layout reference width is 1400 px: the page container is 77.78rem (1400 px at an
  18 px root), fluid below through container units, stacked below 960 px (60em),
  tightened between 960 and 1180 px. Grounds and bleeding photographs reach the
  viewport edge at any width.
- Root font size and type scale follow the Sebastian Software sites
  (sebastian-websites ADR-0016 and ADR-0018): root 16 px at 360 px, 17 px at 400 px,
  18 px from large phones to laptops, up to 20 px on large monitors that are also
  wide. Body text is the root. Font sizes are steps `--step--2` … `--step-9`
  (ratio 1.125 on phones, 1.2 from 960 px, growing 1.5 % per step). Display sizes
  keep a fluid middle term and are capped by a step.
- Lengths are in rem against the 18 px root, so a laptop renders the original
  design and a large monitor up to 11 % larger. Breakpoints are in em. Hairlines,
  shadows, the thread and texture tiles stay in px.
- Not taken over yet: the space scale and the twelve-column page grid of ADR-0017.

**Image wishes** (place · format · what the picture must show)
1. Stop IV, left of the text, replacing nothing · 3:2 landscape, 1100 px ·
   close view of hands smoothing or sealing a finished wax tablet: the flat end
   of the bronze stylus pressing the wax, or the diptych being tied shut with
   cord. Same scribe, same limestone bench, wetland soft behind. Reads as
   "made ready before it travels".
2. Stop VI, left half, replacing `schulterblick` · 16:9 or wider, 2000 px ·
   over-the-shoulder view of a reader holding the open written diptych, the
   reader at the far left, the tablet in the left third, the right half calm
   reeds and water (two cards overlap the lower right corner).
3. "Does it only live in the browser?", full-bleed band above the question ·
   panoramic 3:1 (crop of 21:9 works), 2400 px · a second writing place away
   from the terrace: the wax tablet in use on the deck of the small river boat
   or on a market table at the dock, terrace and olive tree small in the
   distance. Subject in the middle third, sky upper third.
4. "Can my coding agent set this up?", right column under the commands ·
   3:2 landscape, 1100 px · the young man from `austausch` writing alone at the
   table while the old scribe, soft in the background, looks on from the wall.
5. Clay ground of the two measurement panels · square, seamless tile, 1024 px ·
   fired terracotta slab photographed flat in raking light: fine sandy grain,
   faint tool marks, no cracks, no objects, even colour near `#8c3a20`.
6. Page ground · square, seamless tile, 1024 px · pale limestone surface flat
   from above: small fossil flecks, no seams, no shadows, colour near `#d0c8ba`.
7. Wax surface for the code tablets (optional) · square, seamless tile, 768 px ·
   dark brown writing wax, smoothed, with faint scraper strokes, no letters.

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
question (docked labels = stops, question beads = questions).

**A form for each kind of information (new)**
- Duration: large number, to-scale bar race. React Intl is a row like the
  others, with an asterisk button that opens a note (its command only extracts).
- Size: lead number 4.62 kB (React client) plus one stacked bar to scale on a
  0-6 kB axis. The core segment (3.97 kB) is itself divided into five
  numbered, tinted parts (25, 23, 18, 18, 16 %: formatting values, running
  compiled messages, the i18n instance, finding the active instance,
  formatter caches), then React binding +0.65 and the rest of the public API
  +1.21 (hatched, optional); the booking demo's catalog, 1.22 kB, sits on a
  second row. One bracket above marks the core, one below the React client.
  A numbered key ("Inside the core runtime") names each part with its share,
  "about x kB" and one line of explanation; a compact three-item key covers
  the rest. The drawn chart is `aria-hidden`, the keys and a hidden caption
  sentence are the text alternative. Shares are by bundled code before
  compression (coordinator's analysis of the same build as the report of
  8 December 2026), so the kB per part are approximate; the small print says
  so. The server memory comparison is gone; one sentence under the four
  moments remains.
- A link: one signpost form (arrow, plain destination) where the question comes
  up; "↑" signposts point back up the page. The header is trimmed to anchors.
- Side answers in a stop: three short notes under a drawn stroke. CLI checks:
  command left, one line right, no invented output.
- Places, foundations, machine behaviour: label-and-text rows with a different
  kind of label each (place, number, state). Other libraries: a two-column list.
- Example apps: a matrix of 40 live-demo links, ten frameworks in alphabetical
  order, each with its logo; no Preview tier for frameworks (Rust keeps it).
- Frameworks: logo grid in "Where it runs"; logos sit on small light plates so
  dark marks (Next.js, Remix) do not sink into the green.
- "And in two years?": two shelves. "What stays yours" (PO, OPEN) and "What you
  can check today" (2.0, 31, 40), each a row of keys standing on a wooden
  board, beside the shelf photograph. The legend of the name is a small note
  with the relief; the quotation with the author's portrait closes the part.
- Photographs have no visible captions any more; alt texts stay. File labels
  on code tablets and sheets stay.

**Interaction and motion** (all content is in the HTML; `draft.js` has no scroll handler)
- The thread draws with the scroll (round 5, CSS only, see below). One-shot
  reveals remain for stop labels and sentence tags: an IntersectionObserver
  adds `.is-reached` once per element when the drawing front reaches it.
- Race at stop II runs once in real time when in view (69.69 ms is over at once,
  i18next takes 5.55 s; values of round 12), with "Run it again". Ruler bars and squares grow in at V.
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
  address carries the language): 40 for ten frameworks, plus the Vite MDX demo
  and the Node backend source. URL shapes come from
  `docs/demo-deployments.md`; all 42 links answered 200 on 2026-12-11 (not
  re-requested in round 3; the URLs are unchanged).
- `prefers-reduced-motion`: no reveals, no cycling, final state.
  Automated browsers get the still state too; add `?motion` to see motion there.

**Scroll performance (version 3).** Version 2 set a custom property on every
journey section in a scroll handler each frame; the property is inherited, so
every frame restyled and repainted whole sections behind a clip-path. Measured
in headless Chromium at 1400×900 with 4× CPU throttling over a 12 s scroll
(relative numbers): main-thread task time 3.2–3.4 s → 1.9–2.1 s, style recalc
850–1070 ms → about 190 ms, raster 10.0–10.2 s → 3.2–3.4 s. The still state
needs 0.5 s of tasks and 2.3 s of raster. Not measured on a real GPU.

**Type (round 3, 11 December 2026).** Four roles and nothing else:
- *Inscription*: Cinzel Hellenic (local woff2, one weight), always capitals
  (`text-transform: uppercase`, tracking 0.045em on headlines, 0.09em on stop
  names). Only the h1, the closing headline, the six stop labels (numeral and
  name), the large measurement numerals and the five shelf keys.
- *Voice*: Elena regular and italic, loaded from
  `assets.sebastian-software.com/fonts/Elena/` (two files of 43 KB each for
  Latin text, `font-display: swap`, preconnect, metric-matched "Elena
  Fallback" on Georgia). Regular: stop headlines, reader questions, FAQ
  questions, lead sentences. Italic: hand-overs, conclusion lines, the
  travelling sentence on slip and tags, units beside numerals, the quotation.
  Weight 400 only, `font-synthesis: none`. No font binary is in the draft.
- *Information*: `system-ui` with `-webkit-font-smoothing: antialiased`.
  Body 400, emphasis 600, labels and signposts 500, nothing above 600.
- *Code*: `ui-monospace`. Code named in running text sits on a chip (tinted
  wax ground, fine border), with variants for clay and green.
Sizes: h1 50 px at 1400 (was 67), stop headlines and questions 36 px (Elena),
closing headline 50 px (was 88), measurement numerals 92 px (was 158), quote
32 px. Rule checked by `pal/shots/r3/headings.mjs`: no heading over three
lines anywhere, none over two from 960 px. Marginalia (small print under
measurements, the matrix aside, notes) are `--step--1` in a secondary colour.
Colours unchanged.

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
- The green cloth tile is strong; it sits under a 74 % overlay and barely shows.
- With `traeger` and `anderswo` the first question now has two pictures close together.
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

**Photographs and surfaces (Nano Banana series of 11 December 2026)**
Prepared copies are in `assets/`; originals and prompts are listed in
`pal/shared2/README.md` and `IMAGE-PROMPTS.md`.

| Picture | Where | Note |
| --- | --- | --- |
| `siegeln` | Stop IV, left, bleeding off the edge | the two tablets after the build now lie side by side below it |
| `uebergabe` | on the bridge between IV and V | the thread passes behind it; `einsatz` stays in stop V |
| `ueberfahrt` | full-bleed band between the clay panel and the green shore | the thread crosses it in clay; the shore wave overlaps the water |
| `ankunft` | Stop VI, replaces `schulterblick` | the reader is no longer the scribe; cards overlap the calm right side |
| `anderswo` | band above "Does it only live in the browser?" | replaces `standort` |
| `traeger` | in that question, cropped to the row of four carriers | caption names the carriers, no one-to-one mapping to the four places |
| `ablage` | "And in two years?", small, under the relief | doorway with the modern latch cropped away |
| `feierabend` | "What does it do on my machine?", right column | |
| `werkzeuge-anderer` | "We already use something else.", beside the headline | |
| `lehrling` | "Can my coding agent set this up?" | replaces `chapter` |

Left out: `schulterblick`, `standort`, `chapter` (replaced; files removed).

Surfaces, each a seamless tile under a colour overlay so the token colour and
the text contrast stay as they were: `kalkstein` (page ground and, tinted, the
sage and clay-wash sections), `ton` (measurement panels, tags, beads, buttons),
`wachs` (code tablets and command chips), `gruen` (arrival and close),
`papyrus` (slip, sheets, notes, bubbles). The two SVG-filter grain layers and
`clay.svg` are gone. Cranes: three engraved cutouts per group, blue on stone,
ivory on green; hidden on the green on phones.

Checked for this round (`pal/shots/weg/img/`): screenshots at 1400, 1024 and
390; no overflow from 360 to 1920; no console errors, no failed requests;
slip and card heights still constant; keyboard, reduced-motion and no-JS as
before. Text contrast measured on rendered pixels: lowest 5.1:1 (tag text on
clay), body text on stone 12.6:1, on green
8.6:1, on clay 5.8–6.0:1, on wax 11.5:1, on papyrus 6.3–11.7:1. A full scroll
at 1400 px transfers 28 images, about 2.4 MB (1.9 MB at 390 px). Scroll
measurement as in the previous round (headless, 4× throttle): main-thread
tasks 2.1–2.2 s, style recalc about 250 ms, raster 3.5 s, frame median
15.8 ms; within a few percent of the round before.

**Image wishes** (remaining)
1. Stop II or III could use `schulterblick`-like proofreading only if a
   picture is wanted there; none is needed now.
2. A wider reader picture is no longer needed (`ankunft` serves stop VI).
3. A photographed wooden frame for the tablets, if the CSS frame should go.

**Round 3, checked** (scripts and screenshots in `pal/shots/r3/`)
- No overflow at ten widths from 360 to 1920; no console errors; no failed
  requests; Elena loads (two requests). With the font host blocked the page
  reads in the fallback, no overflow, headlines keep their line counts.
- Slip and card heights constant over a full language cycle (1400, 1024, 390).
- Keyboard: the asterisk opens with Enter and Space, focus moves into the
  note, Escape returns it. Reduced motion and no-JS as before.
- Text contrast on rendered pixels: lowest real value 5.6:1 (note label on
  sage); the hatched segment got a solid ground under its label.
- Scroll measurement as before (headless, 4x throttle): tasks 2.1-2.2 s, style
  recalc 220-235 ms, raster 3.9-4.0 s; the backup measured in the same run
  gave the same numbers.
- Not verified: Safari and Firefox (`tan(atan2())`, popover, `:not()` with
  descendant selectors), screen readers, a real GPU, whether the Elena licence
  covers this domain, the portrait's usage rights, and that the product docs
  still call Vue, Svelte, Nuxt and SvelteKit Preview (`docs/stability.md`).

**Round 4 (size bar only).** Checked with `pal/shots/r4/size.mjs` and the round 3
scripts: no overflow 360-1920, no console errors, heading table unchanged,
labels inside the parts keep at least 11 px of slack at 390 px (numbers only
there; percent appears from 960 px). Contrast of the new labels is in the
report. Not verified: the five shares themselves (taken as given), other
browsers.

**Round 5 (header and first half), 11 December 2026**
- *Header.* A stone lintel across the window with two incised rules along its
  lower edge. The detailed emblem (`mark-on-dark.svg` with its paper disc,
  copied as `assets/mark-disc.svg`) hangs over that edge as a seal: 137 px at
  1400 (hanging 68 px into the opening), 112 px from 960 to 1180, 75–85 px on
  phones. Beside it the wordmark alone (`assets/wordmark.svg`, cut from the
  lockup), 23 px cap height. Navigation: three quiet anchors and GitHub with an
  external arrow; the header button is gone (the opening has the primary
  action). The opening text starts lower so the seal clears the eyebrow.
  Footer: the emblem again at 130–207 px beside the wordmark on dark.
- *First tablet.* Cause of the cut-off: the tablet was drawn without a right
  frame so it could bleed off the window, but it ends at the 1400 px container.
  Above 1400 px it stopped 20–130 px before the window edge with an open side.
  Separately, from 960 to 1100 px its longest code line was cut by 35–103 px,
  and the diff sheet at stop III by 10 px up to 1180 px. Now: whole frame,
  2 cqw inside the container; the `<Plural>` props stand on their own lines
  (longest line 56 characters); diff sheet 18.6rem wide in the tight range.
  `pal/shots/r5/tablets.mjs` reports every tablet and sheet clean at twelve
  widths from 960 to 1920.
- *Thread.* Every run follows a view timeline of its own section
  (`view-timeline: --thread`, inset 0% 42%, range `entry-crossing`), so the
  drawing front stays at 58 % of the window height. Straight runs are real
  elements now (`<span class="rail"><i></i></span>`, 15 of them): a clipping
  box whose line is pulled down into it (`translateY(-100% → 0)`). Curves: a
  clipping window slides down (`translateY(-100% → 0)`) while the SVG inside
  moves up by the same amount, so the curve stands still. Only `transform`
  animates. The first run below the slip is always drawn. Static thread: no
  scroll-timeline support, `prefers-reduced-motion`, print, and the still
  state (`html.is-still`, set by draft.js for automated browsers and `?still`).
  Without JavaScript the thread still draws; labels and tags are then static.
- *Stop labels.* Bead and loose word became one tag docked on the thread:
  numeral cell centred on the line, hairline, name, both in Cinzel capitals.
  Clay on stone, ivory with green type on the green ground; hollow until the
  front reaches it. No stop label sits on a clay panel.
- Also fixed: the hand-over sentence on phones was squeezed to 37 cqw since
  round 3 (`max-width` now reset below 960 px).
- Checked (`pal/shots/r5/`): no overflow 360–1920, no console errors, heading
  table without violations, slip and card heights constant, keyboard,
  reduced motion and no-JS as before; seal clear of eyebrow, h1, photo and
  navigation at eight widths (`states.mjs`).
- Measured: Chrome's trace reports all 21 thread animations with
  `compositeFailed = 0`. Wheel scrolling, no throttle, 4.8 s: no script, no
  layout and no extra paint from the thread (59 paints against 62 without
  it), but 181 style updates against 40 (10 ms against 4 ms in total), because
  Chrome re-evaluates scroll-linked animations whenever the main thread
  produces a frame. Standard measurement (4× throttle, 12 s scripted scroll,
  three runs each): tasks 2.18–2.42 s (before 1.95–2.17), style recalc
  194–235 ms (before 176–189), raster 3.0–3.2 s (before 3.5–3.9), no frame
  over 50 ms.
- Not verified: Safari and Firefox (Firefox should get the static thread), a
  real GPU, a classic 15 px scrollbar (headless Chromium did not render one;
  the tablet no longer depends on the window width), screen readers.

**Round 6: the second half as stops VII to XII (11 December 2026)**
The reader questions on a dotted path are gone. The same thread runs through six
more stops in the grammar of I to VI: docked label, Elena headline, hand-over
sentence, one thing shown, a photograph in the layout, links in place. It ends in
the primary action of the close.
- *Hinge* (after VI): "The hard part isn’t translating. It’s the wiring.", then
  the turn (one sentence is a thread, an app is a cloth; the *texere* remark)
  and the four moments of a visit as one thread crossing four posts, over and
  under, with the per-request sentence below.
- *VII Woven in*: a real `<table>` (rows = frameworks, columns = strategies,
  explicit ARIA roles) drawn as a weave. From 960 px CSS grid turns it
  (`grid-auto-flow: column`, rows and groups `display: contents`): ten warps
  hang from a wooden beam, four weft bands cross them, plain weave drawn by
  z-order, 40 knots link to the demos. Warp heads link to the framework
  guides. The fifth address strategy is a weft label without a band; four clay
  weights at the hem carry Server Components (full text behind a button),
  hardening, Vite with MDX and the Node backend. Below, the four cords gather
  into the thread again. On phones the table keeps its shape (frameworks as
  rows, the weave turned), with the address patterns as a legend below
  (`aria-hidden`; the header cells keep the same text for screen readers).
  Hovering or focusing a knot lights its warp and weft (`:has()`, CSS only).
- *VIII Carried further*: the four-carriers photograph large; four tags docked
  to the objects by leader lines (numbered pins and a numbered list on phones).
  The long Rust paragraph is behind a button. `anderswo` moved to XI.
- *IX Kept*: the two shelves side by side, the thread running between them;
  quote, portrait and name note kept.
- *X Guarded*: the three house rules as one stone plaque in carved Cinzel, the
  three telemetry commands on a tablet overlapping it, `feierabend` above.
- *XI Weighed*: the trader with scales as the entry; eight sample cards hanging
  from two wooden rails, four marked "timed at stop II"; the migration note;
  "When is Palamedes the wrong choice?" as a large clay tag "Does not fit when".
- *XII Handed on*: the apprentice photograph with both commands on one tablet.
- Short questions: the eight `details`, beside the thread. Close: the thread
  comes down the left and ends in "Find your starting point". Headline kept.
- Grounds: green cloth for hinge and weave (uneven lower edge), stone for the
  rest, clay only as objects (weights, tags).
- Header anchors: The journey, Where it runs (the weave), Short questions.
- Ledger (`pal/r6/`): all 86 link targets of the old second half are present,
  none added. Reworded: "Every knot opens …" (was cell), "Each card says …"
  (was line), the fifth-strategy sentence, the guide sentence, the two command
  captions merged. Dropped: "the thread ends here. From now on the questions
  are yours." and the visible demo slugs (accessible names remain). New copy
  without facts: the VII headline and lead, the turn, three hand-over or lead
  lines, weight labels. One new statement of fact from verified material:
  "the MDX example runs online".
- Checked (`pal/shots/r6/`): no overflow, console errors or failed requests at
  eight widths 360–1920; knots at least 45×45 px on phones; heading table
  without violations; keyboard order runs down each warp; the accessibility
  tree still reports table, 11 rows, 15 headers, 40 cells; reduced motion and
  no-JS read completely. Thread: 45 animations, 43 composited in Chrome's
  trace, two report flag 131072 (not identified). Scroll measurement in the
  same run: tasks 2.73–2.80 s against 1.69–1.70 s for phase A, style recalc
  247–254 ms against 145–155 ms, raster 3.5 s (same), frame median 10.7 ms and
  no frame over 33 ms in both. About half of the increase is the 24 additional
  thread animations, the rest is the new content.
- Not verified: Safari and Firefox (grid-turned table, `:has()`, popover,
  scroll timelines), screen readers in practice, a real GPU. Contrast of the
  new text measured on rendered pixels (`contrast.mjs`): lowest 5.1:1 (labels
  on the clay weights and the clay tag).
- Old rules of the former second half (`.behind`, `.matrix`, `.places`,
  `.urls`, `.ask*`, `.rows`, `.states`, `.others`, `.agent__*`) are still in
  the stylesheet and unused. Image prompts for a loom photograph:
  `pal/IMAGE-PROMPTS-R6.md`.

**Round 7 (experiment): the thread as a WebGL shader, 11 December 2026**
`faden-gl.js` plus a short block at the end of `draft.css`. `?faden=garn|tusche|strom`
switches it on; without the parameter nothing changes. A dashed yellow draft tool at
the bottom left (SVG · Garn · Tusche · Strom) switches live, keeps the scroll
position and writes the parameter with `history.replaceState`.
- One canvas, one context, hand-written GLSL, no library, no request. The canvas
  is absolutely positioned in the document, two windows high, scrolls natively
  and is moved (a transform) and redrawn when the window comes within 12 % of
  its edge. DPR capped at 1.5 (2 up to 800 px width).
- Geometry from the DOM at run time: curve paths via `getPointAtLength` and
  `getScreenCTM` (sub-paths separately), rails and the opening drop as wavy
  verticals, the hinge's crossing thread as a horizontal run. Each becomes a
  triangle strip 48–52 px wide carrying arc length (continuous along the whole
  thread), a cross coordinate and a reveal coordinate. Rebuilt on resize, font
  load, image load, `details` toggle and any height change of `main`.
- Layer: one canvas cannot sit inside the page's stacking contexts, so it lies
  above the content (below the header) and the ribbons are cut on the CPU where
  the thread passes behind labels, tags, photographs, tablets, sheets, cards,
  the plaque, the clay panels and the two green sections. Clickable things stay
  DOM. The ten warps, four wefts and the knots of the weave stay CSS. The
  crossing thread at the hinge is drawn by the shader and therefore lies over
  all four posts (the over-under is lost there in shader mode).
- Front: one value for the whole page, eased toward 58 % of the window height;
  the first run below the slip is always drawn. rAF runs only while the tab is
  visible; every frame while the front moves, otherwise throttled (Garn 11 fps,
  Tusche 9 fps, Strom 30 fps).
- Fallback to the SVG thread: reduced motion, print, no WebGL, software
  rendering (SwiftShader, llvmpipe; override `?faden-soft`), the still state of
  automated browsers, context loss (restored when the context returns).
- In shader mode the SVG strokes are hidden and their 45 scroll animations are
  off.
- Checked in headless Chromium on SwiftShader (`pal/shots/r7/`): no console
  errors, no overflow at 390–1920, switching in both directions, resize,
  simulated context loss and restore, reduced motion, WebGL off. Scroll
  measurement in the same run: SVG frame median 10.8 ms, tasks 2.83 s; each
  shader variant frame median 29–30 ms, about 150 of 390 frames over 33 ms,
  10.2 s "Commit" and 7.5 s of GPU task. All three variants cost the same, so
  this is the price of presenting a 1400×1800 canvas in software, not of the
  shaders; it says nothing about a real GPU and is the reason for the software
  fallback. Main-thread style and script work is lower than with the SVG
  thread (recalc 135 ms against 259 ms).
- Not verified: any real GPU, Safari, Firefox, retina at desktop width, very
  fast flings (the canvas edge could show for a frame), battery cost of Strom.

**Round 8, 11 December 2026** (scripts and screenshots in `pal/shots/r8/`)
- *Yarn is the thread.* `faden-gl.js` now holds only the yarn shader and runs by
  default where WebGL has a GPU; `?faden=svg` forces the SVG thread, which also
  stays the fallback (reduced motion, print, no WebGL, software rendering,
  still state, lost context). Tusche, Strom and the switcher are gone.
  Continuity: ribbons are cut only by labels, tags, photographs, tablets,
  sheets, notes, cards, the plaque, the clay panels and the two green sections;
  threads inside the green end where the green ends. `__faden.audit()` lists
  loose ends and what cut the thread. Occluder boxes are measured without the
  arrival shift of cards.
- *Header:* a plain stone bar, 100 px at 1400, soft warm shadow instead of a
  rule, the photograph 16 px below it. Emblem and wordmark on one axis; links to
  Frameworks, Architecture, Guides, Docs on palamedes.dev, GitHub with its mark,
  a language menu (English current; Deutsch, Français, Español planned,
  translations pending, marked not available). Below 1024 px the links move
  into a menu. Both menus are native `<details>`.
- *II:* the command tablet is gone; "The CLI in brief" lists four commands with
  one line beneath each. The race has six rows built alike ("i18next"); "How
  this was measured" opens one bubble with commands, measured versions, the
  React Intl and fbtee notes and the remark that newer versions exist.
- *V:* a ring for the core (3.97 kB in the middle) in five parts, rounded on
  purpose (two of about a quarter, three of about a sixth), each tied to its
  words by a line; on phones a list with a dash in the segment's tint. The
  demo catalog, the hatched rest and the per-part kB are gone.
- *Hinge:* four numbered moments, no thread of their own.
- *VII:* the yarn opens into ten strands above a slim rod, each warp looped
  round it, and closes into one below the cloth. Knots are two crossed
  stitches with a tip on hover and focus ("Next.js · Cookie ↗"), no lighting
  of warp or weft. The fifth strategy is a note beside the loose warp ends.
  The four hem weights are gone: Server Components and "Before it goes live"
  are two notes beside the gathering; the Vite guide and the Node backend
  source link sit on the MDX and backend carriers in VIII.
- *IX:* no boards; two columns (group, then its text or the quote); values and
  labels are one statement ("31 written decisions"). Portrait larger, linked
  with the name to the profile. The name note left; *Why Palamedes?* stands
  above the footer with the relief, from `marks/palamedes/README.md` only; a
  "?" at the engraved cranes leads there.
- *XI:* eight paper slips in two rows; the wrong-choice part reads title first,
  the tag is tied to the thread by a stub.
- *Questions:* a list in Elena; answers open as bubbles.
- *Sender band* before the name story and the footer.
- *Arriving:* photographs (from their side), tablets, sheets, notes, the
  plaque, the clay tag, cards, carrier tags, the quote and the sender blocks
  shift in by 18 px with a fade (0.5 s), once, staggered by 50 ms in rows;
  nothing in the first window moves; without JS, with reduced motion and in
  print everything stands.
- *Pseudo-localisation* (+30 %, vowels doubled, `pseudo.mjs`): no overflow and
  nothing clipped at 1400, 1180, 1024, 390; the header links still fit at
  1024. Not held, left as is: the h1 takes three lines from 1024 to 1180, the
  closing headline four lines at 390, the TMS question two lines, "React
  Router" and "TanStack Start" two lines (product names, not translated).
- Checked: no overflow, console errors or failed requests at six widths
  360–1920, CLS 0, heading table without violations, keyboard through bubbles
  and weave, table semantics intact, reduced motion and no-JS complete.
- Measured (same run, 4x throttle): SVG thread tasks 3.97 s against 3.92 s for
  round 7; the yarn only in software (frame median 34 ms), which says nothing
  about a GPU.
- Not verified: the yarn on a real GPU, Safari, Firefox, screen readers,
  contrast of the newest elements by measurement (ring labels, header menu,
  sender band reuse measured pairs).

### Versions in the measurement dialog (corrected after the build)

The dialog first listed the versions pinned today in the Palamedes repo's
`benchmarks/e2e-workflow/package.json`. The published timings come from the
report of 14 August 2026 (`results/latest.json`), which records what was
actually measured: pmds 1.17.3, `@lingui/cli` 6.6.0, `@formatjs/cli` 6.16.16,
fbtee 3.0.1, `i18next-cli` 1.69.0, `gtx-cli` 2.16.4. The dialog now shows
these. The benchmark needs a fresh run with current versions (Palamedes 2,
fbtee 6) before the page ships. That run exists since round 12, see below.

**Round 9, 11 December 2026** (scripts and screenshots in `pal/shots/r9/`)
- *End of the page:* close (green) → "Why Palamedes?" on stone with the relief
  alone → sender band → footer. No second large emblem. The story stands on
  stone so that the footer reads as a surface of its own.
- *Footer in two zones:* dark green with a small lockup, one line on what
  Palamedes is, the family line, and two link columns (Product, Project);
  below it a closing line on wax brown with copyright, Imprint, Privacy and the
  build stamp. The stamp reads "Built on December 11, 2026" without a commit:
  the real build inserts date and commit.
- *VIII:* each place is an object label, a paper slip (logos, title, text,
  links; "Preview" as a mark in the slip). From 1180 px they lie around a
  smaller photograph, slightly turned, each tied to its carrier by a short
  loose line; below that a staggered pair of rows with numbers on carrier and
  slip; on phones a stack. The slips cover the thread like other paper.
- *Bubbles as tooltips:* with the script they open at their trigger on hover
  (after 120 ms, only where the device hovers), on keyboard focus and on tap;
  a click pins one; leaving closes after 200 ms, and the way into the bubble
  does not count as leaving. One at a time, Escape always closes, scrolling
  more than 24 px closes. Answers of the short questions open beside their
  question where there is room. Triggers carry `aria-expanded` and
  `aria-controls`; Tab moves into the bubble and back. Without the script they
  stay native click popovers. (The one scroll listener only closes an open
  bubble.)
- Checked: no overflow at 1400, 1024, 390 (also pseudo-localised), no console
  errors, footer contrasts 8.5:1 or more on both zones, the yarn ends at the
  primary button, mouse into a bubble and its link, keyboard, touch emulation.
  Not confirmed: closing the measurement bubble by a tap outside on the phone
  (it fills the window there; its Close button and Escape work).


### Connectors of the lower object labels in VIII (after round 9)

The MDX and command-line labels sit in the flow and move down when the side
labels grow, so their fixed connector lines ended in the air (about 4 cqw
short at 1400 px). `draft.js` now extends both lines to the top edge of their
label and follows it on resize. Without JavaScript the lines keep their fixed
length.

### Header set free, photo level with the headline, yarn waits for the scroll (round 10)

- The header has no bar and no shadow any more and more air above (Sebastian's
  own trial in the inspector). The hero photograph hangs level with the top of
  the capitals in the headline's first line. The stylesheet computes that for
  a one-line eyebrow; `draft.js` follows the headline when the eyebrow wraps
  (it does at 1024 px) or a translation runs longer.
- The yarn no longer hangs under the note when the page loads. Its drawing
  front starts at the note and catches up with the usual line (58 % of the
  window) once scrolling begins. The SVG fallback still shows its first piece
  at load.

### XI ends after the cards; the "no" cases are short questions (round 11)

- The block "Does not fit when" has left stop XI, with its lead-in, its
  heading "When is Palamedes the wrong choice?", the sentence below it, the
  clay label and the photograph of the four writing kits. The photograph is
  not used elsewhere; `assets/werkzeuge-anderer-1100.jpg` stays in the folder.
- XI now ends with one row under the cards: the note on what was measured on
  the left of the thread, "Moving over" on the right, both starting on the
  same line (from 960 px; stacked below). The sentence on the bridge to XII
  no longer refers to the removed cases: "If you do move, the next question
  is who does the setup."
- The cases are questions 9 to 12, a second list under the first eight with
  the line "And where the answer is no." (an `h3` in the voice face, the
  list is labelled by it). Each answer starts with "No." and keeps the wording
  of the old label. The fifth case, the hosted translation service, went into
  the existing answer on translation management systems instead of a row of
  its own.
- New jump target `#weight` on the panel with the 3.97 kB in stop V. The id
  `fit` is gone; nothing linked to it.
- Checks: no overflow at 360 to 1920 px, no console errors, heading table
  without violations, no link target removed, no dangling fragment or id
  reference. Answers of the new group open beside their question at 1400 px
  and stay inside the window with the question at the lower edge. At
  1024 px there is no room beside the list, so they open under or above the
  question and cover neighbouring questions, as the first eight do.
  With text 30 % longer the four new questions stay on one line from 1024 px.

### New measurements in the race, and a sign-up form that says it is a placeholder (round 12)

- *Race at stop II:* the values come from the benchmark report of 11 December
  2026 in Palamedes PR 1588 (`benchmarks/e2e-workflow/results/latest.md`).
  **The PR is open and not merged.** Lingui and i18next may still shift a
  little, because a minimum-age rule for packages can change which release
  gets installed. Realistic profile, cold run, median of 7 runs after 3
  warm-up runs, darwin/arm64, Node v24.24.0:
  Palamedes 69.69 ms (`pmds` 2.4.0), React Intl 192.73 ms (`@formatjs/cli`
  6.23.3), fbtee 287.29 ms (`fbtee` 6.0.1, CLI from `@nkzw/fbtee-compiler`
  6.0.1), Lingui 2,116.63 ms (`@lingui/cli` 6.13.0), General Translation
  3,485.59 ms (`gtx-cli` 2.29.0), i18next 5,553.26 ms (`i18next-cli` 1.98.0).
- Rows are in ascending order; the longest bar is i18next, and the axis now
  shows whole seconds up to 5 s. Bar widths and durations are derived from the
  medians (width = median / 5,553.26 ms, duration = median).
- The sentence beside the number reads: "The four other tools that do the same
  job on the same project took 0.29 to 5.55 seconds." The four are fbtee,
  Lingui, General Translation and i18next; React Intl only extracts. No
  factor is stated.
- The dialog lists the new versions, says that Palamedes was measured in a
  fresh state without usage telemetry, and no longer mentions newer releases.
- The 3.97 kB and 4.62 kB at stop V stay: the size report was regenerated and
  is identical.
- *Sign-up form in the footer:* a placeholder. There is no provider yet. The
  form sends nothing and stores nothing (no request, no `localStorage`, no
  cookie); submitting a valid address empties the field and shows "Thanks for
  your interest. The list is not open yet, so nothing was saved." in a
  `role="status"` line. Without JavaScript the form stays hidden and the line
  "The list is not open yet." stands in its place. **Before it goes live it
  needs: a provider, the consent text, a link to the privacy policy at the
  form, and double opt-in.**

### Italian and Greek in the menu and in the running examples (round 13)

- *Language menu:* English (current), then Deutsch, Français, Español,
  Italiano and Ελληνικά, the five marked "not available yet", each with its
  own `lang`. The page itself is English only; the two new languages are show
  pieces for now, not supported page languages.
- *Slip in the opening:* the sentence now walks through six languages (en, de,
  es, fr, it, el). The list below it keeps three rows and moves along with the
  current language (a `transform` on the rows, one step at a time, a soft dim
  at the edge where more rows wait), so the slip is as tall as it was with
  three languages at phone and desktop widths (27 px taller around 768 px,
  where two entries used to share a row). With reduced motion, without
  JavaScript and in print all five rows show and nothing moves; the slip is
  then 52 px taller and still ends inside the opening.
- *Visitor's card at stop VI:* Italian and Greek joined the switch, with their
  seat lines.
- **Draft translations.** The Italian and Greek lines, like the Spanish and
  French ones, are draft translations and must be checked by a speaker before
  the page goes live: "Il tuo viaggio inizia domani.", "1 posto libero",
  "3 posti liberi"; "Το ταξίδι σου ξεκινά αύριο.", "1 ελεύθερη θέση",
  "3 ελεύθερες θέσεις". Greek has the two plural forms one and other, like
  German; the card shows exactly those two counts (1 and 3), and no further
  forms were made up.
- *Greek in the voice face:* Elena has no Greek (its webfont files cover
  Latin only). Measured in Chromium on macOS before the change: the Greek
  letters of the italic sentence fell back to upright Georgia through "Elena
  Fallback", which has no italic. Now a face "Elena Greek" sits behind Elena
  in `--voice`: local Georgia and Georgia Italic (then Noto Serif, Times New
  Roman), limited to the Greek ranges and scaled like the Elena stand-in
  (83.5 %). Measured after: 22 glyphs Georgia Italic, the spaces and the full
  stop from Elena Italic. Greek in the information face (list, card, menu) is
  set in the system font, which has Greek. Not checked: Windows, Android, iOS
  (where the local names decide which serif is found).
- The close stays German ("Watch it speak German", "Deine Reise beginnt
  morgen.").

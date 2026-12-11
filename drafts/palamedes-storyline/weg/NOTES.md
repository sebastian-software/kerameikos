# Draft 1 — "One sentence, followed" (`weg`)

**The story.** The page has one protagonist: the sentence "Your trip starts
tomorrow." It is written (I), collected by `pmds extract` (II), translated in a
`.po` file (III), compiled into an ID and a function (IV), shipped with its
screen (V) and read by a German visitor (VI). Then the page asks what happens in
two years, says when Palamedes is the wrong choice, and hands the pen back.
Between the stops a short italic sentence states what is still missing, so each
stop answers the question the previous one left open.

**What carries the continuity**
- The thread: one terracotta stylus line starts under the sentence on the
  opening slip, swings from side to side between the stops and ends in a ring at
  the visitor's screen. Below 960 px it becomes the left margin.
- The sentence tag: a clay luggage tag tied to the thread shows the sentence in
  the form it has at that stop (`<Trans>…` → `msgid` → `msgstr` → `rPAYxZI1G3I`).
  At stop VI the tag is replaced by the rendered component.
- Colour: limestone and terracotta while the sentence is in work (what you do);
  from stop VI the ground is green (what the reader gets). Actions stay terracotta.

**A form for each kind of information**
- The sentence: italic serif, always; highlighted the same way inside every artifact.
- Code you or the build write: wax tablets (dark wax, wooden frame, light text).
- Files people read and review (`.po`, the diff): paper sheets, slightly turned.
- A duration: lines whose length is the time. 72.55 ms is a dot.
- A size: one large number plus a four-row table. Memory: two squares drawn to scale.
- A comparison with the usual way: a pinned margin note, once (stop I).
- A sequence: numbered moments on a thin line. Places: a running sentence, not logos.
- URLs: address pills with the language part marked. A caveat: a plain struck list.
- The one quotation: large italic, attributed and linked.

**Type and colour actually used**
- Fraunces (headlines, hand-overs, numbers), Source Sans 3 (body), JetBrains Mono
  (code), all from Google Fonts — self-host later. Cinzel Hellenic (local) only in
  the lockup and the stop numerals.
- Limestone `#f3eee3` + the limestone tile, paper `#faf6ee`, ink `#16242f`,
  terracotta `#a94b29` (text-safe; line `#b5522e`), deep clay `#8a3d22`,
  green `#5f6d3a`, deep green `#2c3a25`, sage `#dde2cc`, wax `#2f2620`,
  crane blue `#3d5a7a`.

**Checked**
- Screenshots looked at: 1400, 1760, 1024, 768, 390 (in `pal/shots/weg/`).
- No horizontal overflow at 360–1760; no console errors or failed requests.
- Contrast: lowest text pair 4.80:1 (tag label on clay); large headline em 4.87:1.
- Reads without JS (English sentence plus the five translations listed).
  Reduced motion: no language cycling. The cycling has a Pause/Play button.

**Open questions / weak spots**
- Facts come from `FACTS.md` only. "Open the trip overview / booking form" is an
  illustration of per-screen loading, not a measured trace.
- The limestone tile is assembled from one small crop of the tools photograph;
  a purpose-shot seamless texture would be better.
- Stop II and stop V leave white space beside the thread next to the proof blocks.
- The wax-tablet frame is close to skeuomorphic; it needs a decision either way.
- The cranes are hand-drawn SVG glyphs; long code lines scroll inside the tablets on phones.

**Image wishes**
- A seamless limestone and a clay surface photographed for tiling.
- A wide (16:9 or wider) reader picture for stop VI with quiet space on the right.
- A photograph for stop IV (compiling): e.g. a tablet being smoothed or sealed.

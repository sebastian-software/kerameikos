# Draft 2 — "The second codebase" (slug `kapitel`)

**Story in one paragraph.** The page argues a case. It opens on the contrast
(five struck slips a key-based setup makes you keep, against one sentence),
names the problem ("a second codebase") and corrects it chore by chore, then
turns on the hinge line "Clear. Complete. Fast. Pick three." Each of the three
words becomes a full-width colour chapter that ends in a receipt and in a
sentence that hands over to the next: Clear → "not yet correct on your
visitor's" → Complete → "worth little if you had to wait" → Fast → "you
shouldn't have to trust them" → receipts → the cases where the answer is no →
who built it → where you start.

## Form per kind of information

| Information | Form |
| --- | --- |
| The promise | Serif h1, second line italic in terracotta |
| Things you no longer keep | Rotated paper slips, struck through in clay |
| Before → after | An editor's correction: old line struck in clay, new line set larger below with a green tick (linear reading order, labels for screen readers) |
| The three goals | Monumental Cinzel Hellenic words, staggered, already in chapter colours, each a link |
| Code and catalog | Two overlapping paper sheets; the same sentence highlighted in both (clay = written, sage = translated), `pmds extract` as the hand-drawn step between |
| Who reads the sentence | Running definition list with italic margin names, no cards |
| A sequence (request → action) | Descending timeline, one line, four nodes |
| Places it runs | One large serif sentence; Preview named as Preview in prose |
| URL strategies | Real URLs in mono, the varying part marked |
| 24 example apps | The actual 6×4 matrix with the repository folder names |
| A duration | Bars to scale against a seconds axis; the narrower-scope tool set apart, dashed |
| A size | Table rows with bars on a 0–6 kB ruler |
| A memory footprint | Two squares to scale by area |
| Scope and dates | Small print directly under each number |
| Receipts | A file listing: repository path, then the link |
| Caveats | Plain list with × marks, same weight as the rest |
| Quotation | Large italic serif in clay, with source link |

## Colours and type actually used

- Paper `#faf6ee`, limestone `#f1ebdf` (+ photo tile under a 58 % wash), ink `#16242f`, secondary ink `#44525c`.
- Terracotta `#b5522e` (display only), deep clay `#8a3d22` (text, buttons), chapter ground `#8c391f` + `clay.svg` relief (renders ≈ `#8d3f25`).
- Green `#556332` (display, ticks), chapter ground `#2a3823` + `loam.svg` (renders ≈ `#3d4b35`), sage `#dde2cc` / `#cfd6b9`.
- Cream `#f7f0e1` on both dark chapters; marker `#e6ab88` on green.
- Meaning: limestone = writing surface, green = the terrain it runs on, terracotta = heat and speed.
- Newsreader (headlines, ledes, pull numbers), Source Sans 3 (body), JetBrains Mono (code, numbers) from Google Fonts — to self-host. Cinzel Hellenic (local) for the lockup, the hinge and the chapter words only.
- Measured contrast (rendered pixels, average): cream on clay 6.4, small print on clay 5.8, cream on green 8.2, sage on green 6.2, secondary ink on paper 7.0, deep clay on paper 6.6.

## Open questions

- Hero photograph is `lead`; `detail` is used in chapter I. Swap if the hand should open the page.
- Chapter index (I · II · III, right edge, ≥ 1320 px) appears only while a chapter is on screen. Keep or drop?
- Dark mode is not designed.
- "MDX documentation" and "command-line tool" link to the nearest verified pages (frameworks, backend guide); exact targets to confirm.
- `loadMessages.ts` and `<I18nProvider>` on the slips are generic stand-ins, not a named library's API.
- Limestone tile is assembled from one small crop of the tools photograph; a purpose-shot texture would be better.

## Image wishes

- A real fired-clay surface and a limestone surface shot as seamless textures (instead of SVG relief and the assembled crop).
- For chapter III a photograph with motion or heat (kiln, runner, boat leaving) — `einsatz` reads as "delivery" more than "fast".
- A wide landscape for chapter II with calm sky in the lower third, so the chapter word can sit on it without a scrim.

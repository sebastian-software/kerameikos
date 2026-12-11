# Draft 3 — "Through whose hands?"

## The story in one paragraph

A sentence in an app passes through six pairs of hands: yours, your reviewer's,
your translator's, your build's, your visitor's, and one day your successor's.
Each chapter names the person, states the worry they really have, shows what
Palamedes puts into their hands, and gives the receipt on the spot. Each
chapter ends with a paper tag that hands the sentence to the next person and
sits across the border into their chapter. The reader is a developer or tech
lead; the argument is that everyone they answer to is looked after.

## The unit: a diptych

The family photograph shows a hinged wax tablet, so every chapter is a pair of
leaves tied with cord: one leaf a photograph of a hand at work, the other the
artifact the same hand-over produces today. Photographs bleed to the page
edge, the artifact overlaps a corner, the side alternates, and the chapter
head sits in the gap the offset leaves open. On phones the order is head,
photograph, hinged leaf, caption.

## Form per kind of information

| Kind | Form |
| --- | --- |
| Person | Cinzel label with Roman numeral, terracotta |
| Worry | Large italic serif question, terracotta, in quotation marks |
| What they get | Green tick label + one roman serif sentence |
| Source code, .po file, compiled output | Wax leaf: warm dark brown, wood-toned frame, marked words in pale gold |
| Pull-request diff | Paper slip, added lines on sage |
| Parts of a .po entry | Margin notes with drawn connectors (≥ 1344 px), a legend below otherwise |
| Command | Narrow wax strip |
| Duration | One huge serif figure, then hairline strokes to scale; the 1 % tick is left tiny on purpose |
| Sizes | Serif figures under a green rule, scope note directly below |
| Rendered result | Six paper cards, incl. Japanese and right-to-left Arabic |
| Sequence in time (wiring) | Numbered line of four moments |
| Addresses | Plain rows, locale part marked |
| Inventory for the successor | Ledger: `.po`, 31, 24, 1, MIT |
| Caveats | Clay-wash note "What a successor would want to have been told" |
| Quotation | The one real quote, large green italic, with source link |
| Hand-over | Tilted paper tag with a closed-tablet icon, straddling two chapters |

## Colours and type actually used

- Limestone ground: `tex/limestone.jpg` under a 78 % wash of `#f5f0e6`; paper `#fbf8f1`; ink `#16242f` / `#3c4a55`.
- Terracotta = person and worry: `#b5522e` (lines, arrows), `#a94a27` (large questions, 4.2–4.9:1, large text only), `#96421f` (labels, ≥ 5:1), `#8a3d22` (buttons, h1 accent, closing chapter), wash `#f0d9c8`.
- Green = what lands in their hands: `#5f6d3a`, text `#46552a`, deep `#2c3a25` (visitor chapter, the high point), sage `#dde2cc` (build chapter).
- Wax `#2f2620`, wood frame `#7b5b3b`, cord `#a47c4f`, marked words `#f7d9a0`.
- Type: EB Garamond (headlines, italic captions, figures), Source Sans 3 (body), JetBrains Mono (code) — all three from Google Fonts for the draft, to be self-hosted. Cinzel Hellenic (local woff2) for the wordmark, chapter labels and small labels only.
- No JavaScript.

## Checked

- 390, 768, 1100, 1400 px: no horizontal overflow of the document (code blocks scroll inside their leaf on phones); all images load; no console errors.
- Contrast computed for every text/ground pair: body ≥ 5:1, lowest 4.21:1 for the large italic questions (large text).
- Facts taken from `pal/shared/FACTS.md` only; every figure has its scope note beside it.

## Open questions

- Phones use `display: contents` on the photo figure to put the caption after the hinged leaf. Fine in current browsers; a real build should restructure instead.
- Long code lines scroll sideways on phones; the marked sentence is partly cut until scrolled.
- The reviewer chapter leaves a quiet empty area on the left at desktop width. Intended as a pause, but it is the weakest composition.
- The diff slip is an illustration assembled from the real artifacts, not a screenshot.
- Is "the one pair of hands made of Rust" the right amount of wink?

## Image wishes

- A reviewer picture with two people (one reading what the other wrote) would fit chapter II better than the single reader.
- A true close-up of hands passing a tablet from one to another: the hand-over itself is never shown.
- A reader on the far side (someone receiving the tablet at the dock) for the visitor chapter.
- Clay and wax surface photographs as real textures; the wax is CSS for now.

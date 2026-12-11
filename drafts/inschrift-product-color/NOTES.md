# Inschrift, one color per product

A design draft for the Kerameikos family style guide. Pages: `index.html` (cover and specimen),
`palamedes.html` (the full home page), `hermogen.html` (upper half), `kerameikos.html` (top of the
family page). One stylesheet, `draft.css`; its first block holds every token.

## Design read

- **Surface:** product home pages of a family of developer and small-business tools, plus the
  family's own page that doubles as the entry to the style guide.
- **Audience:** developers and owners evaluating a paid or open-source product; they scan the
  hero, then read evidence (code, measurements, tables).
- **Direction:** Inschrift kept whole (warm paper, the real mark over a pale photogravure, Cinzel
  Hellenic capitals, an italic serif voice, bronze hairlines and sprigs, tables set with hairlines)
  plus one controlled variable: a product-owned chapter color.
- **Expression:** quiet and printed for most of the page, one saturated moment. The chapter is
  entered through the product's wide photograph and a Greek-key seam, so photograph and color come
  from the same world.
- **Density:** normal on paper bands, data-dense only in tables; generous band spacing
  (`--space-band`) and a 78rem frame.
- **Motion:** only where it explains: the Palamedes network log plays its three visits in order
  once (fully static under `prefers-reduced-motion`, and in automated captures); the live preview
  cross-fades when the language changes; the Hermogen comparator moves only under the user's hand.
- **Depth:** flat paper with a seamless noise grain; shadows only on the code editor, the
  comparator, and the family plates.
- **Signature:** photograph → Greek key → one deep product color with light text.
- **Avoids:** flat pigment-field pages (the color appears once, as a chapter that carries content,
  never as decoration); construction lines and geometry grids; clay grounds with black-figure
  friezes; dark mode; a second saturated chapter on any page.

## The color system

The family owns paper, ink, and bronze. Each product owns one deep chapter color and one pale
tint, taken from its own photographs and measured at one depth (OKLCH lightness 0.34–0.36,
chroma 0.03–0.085; the family's own fired clay is a little lighter and warmer at 0.40 / 0.095, so
the family page reads as the workshop rather than a twelfth product). Hues are spread so that grid
neighbours never sit close; the set stays earthy because every color is at the same low depth and
low chroma, so it never reads as a rainbow. Tints are the hue at OKLCH 0.925 mixed 45 % into paper.

The rule (also on `kerameikos.html`):

1. Paper, ink, and bronze belong to the family and never change between products.
2. Each product owns one deep color taken from its own photographs, at the family's depth.
3. One chapter per page, entered through the wide chapter photograph and the Greek key. No other
   saturated band.
4. The tint is for at most two quiet bands, never adjacent. Elsewhere the deep color only marks
   the product's own row or column in a table, a bar, or a highlight in code examples.
5. Contrast is measured: light text on every chapter color 8.5:1 or more, ink on every tint 13:1 or
   more, bronze on a chapter in its light form only.

Hermogen's color: the slate blue of the architect's tunic in `chapter.jpg`/`action.jpg`, the shadow
side of the colonnade in `hero.jpg`, deepened to the family depth. Kerameikos: fired clay from the
potters' quarter and the painted amphora in the vase-painter photograph.

## Palette and contrast

### Family colors (WCAG 2 ratios)

| Text | Ground | Ratio |
| --- | --- | --- |
| Ink #15212c | Paper #f7f2e7 | 14.63:1 |
| Ink | Paper deep #efe7d6 | 13.28:1 |
| Ink | Hero ground, lightest veil #efe8da | 13.40:1 |
| Ink soft #3a4653 | Paper | 8.62:1 |
| Ink soft | Paper deep | 7.83:1 |
| Ink quiet #59626c | Paper | 5.55:1 |
| Ink quiet | Paper deep | 5.04:1 |
| Bronze text #7a5430 | Paper | 5.99:1 |
| Bronze text | Paper deep | 5.44:1 |
| Bronze text | Hero ground #efe8da | 5.49:1 |
| On bronze #fbf6ea | Bronze text (buttons, badge) | 6.20:1 |
| On bronze | Bronze ink (hover) | 8.68:1 |
| Code text #e9e3d4 | Code ground #18232e | 12.44:1 |
| Code quiet #8f9aa6 | Code ground | 5.57:1 |
| Code keyword #e6a77d | Code ground | 7.73:1 |
| Code string #c7d89b | Code ground | 10.41:1 |
| Code tag #9fcbe0 | Code ground | 9.17:1 |
| Code text | Code bar #212e3b | 10.80:1 |
| Ink | Slider tag ground #fbf9f3 | 15.51:1 |

`--color-bronze-ornament` (#b08048), `--color-hair` and the sprig art are never used for text.

### Product colors

Columns: light text `#f7f1e3` on deep · soft light text `#ddd5c3` on deep · bronze light
`#e2c08a` on deep · ink on tint · ink soft on tint · bronze text on tint · deep color as text on
tint · deep color as text on paper.

| Product | Name | Deep | Tint | OKLCH L / C / h | Light | Soft | Bronze light | Ink/tint | Ink soft/tint | Bronze/tint | Deep/tint | Deep/paper |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Palamedes | Marsh olive | `#2b3e21` | `#e9eddd` | 0.34 / 0.055 / 135 | 10.28 | 7.93 | 6.69 | 13.71 | 8.08 | 5.62 | 9.72 | 10.37 |
| Tereon | Dusk sea | `#163c50` | `#e4eded` | 0.34 / 0.055 / 234 | 10.38 | 8.01 | 6.76 | 13.72 | 8.09 | 5.62 | 9.82 | 10.47 |
| Stentaro | Herald blue | `#2c3657` | `#e9ebf0` | 0.34 / 0.060 / 270 | 10.52 | 8.11 | 6.85 | 13.69 | 8.07 | 5.61 | 9.93 | 10.61 |
| Terminaro | Vine purple | `#422f4c` | `#f1e8ec` | 0.34 / 0.055 / 314 | 10.70 | 8.25 | 6.97 | 13.61 | 8.02 | 5.57 | 10.04 | 10.79 |
| Gramano | Archive walnut | `#49371f` | `#f3e9dc` | 0.35 / 0.045 / 72 | 10.08 | 7.77 | 6.56 | 13.61 | 8.02 | 5.58 | 9.46 | 10.17 |
| Curano | Wheelwright rust | `#5f2621` | `#f8e7df` | 0.35 / 0.085 / 27 | 10.44 | 8.05 | 6.80 | 13.60 | 8.02 | 5.57 | 9.79 | 10.53 |
| Agoros | Olive press | `#413f1a` | `#eeecda` | 0.36 / 0.055 / 105 | 9.56 | 7.37 | 6.22 | 13.72 | 8.09 | 5.62 | 9.05 | 9.64 |
| Naos | Cypress | `#273d38` | `#e8ede5` | 0.34 / 0.030 / 178 | 10.30 | 7.94 | 6.70 | 13.75 | 8.11 | 5.63 | 9.76 | 10.39 |
| Hermogen | Drafting slate | `#293c50` | `#e8ecec` | 0.35 / 0.042 / 250 | 10.04 | 7.75 | 6.54 | 13.72 | 8.09 | 5.62 | 9.50 | 10.13 |
| Talros | Verdigris | `#144340` | `#e3eee7` | 0.35 / 0.050 / 190 | 9.78 | 7.54 | 6.37 | 13.73 | 8.09 | 5.62 | 9.26 | 9.87 |
| Cassia | Amphora wine | `#572533` | `#f8e6e4` | 0.34 / 0.075 / 4 | 10.86 | 8.37 | 7.07 | 13.56 | 7.99 | 5.55 | 10.15 | 10.95 |
| Kerameikos | Fired clay | `#6f3512` | `#f7e8db` | 0.40 / 0.095 / 48 | 8.50 | 6.55 | 5.53 | 13.63 | 8.03 | 5.58 | 7.99 | 8.57 |

Every pair used for text passes AA (4.5:1); the lowest is bronze light on fired clay, 5.53:1,
used only for labels and links at 13 px and above.

## Type roles

| Role | Face | Size | Notes |
| --- | --- | --- | --- |
| Name | Cinzel Hellenic | `--text-name` 48–128 px | +0.045em tracking, optically re-centered |
| Headline / display | Cinzel Hellenic | `--text-headline` 32–56 px, `--text-display` 40–80 px | +0.018em, balanced wrap; Inschrift's very tight tracking is opened up |
| Voice | EB Garamond italic | `--text-voice` 22–30 px | hero sentence, claims, FAQ questions, table row heads, the close |
| Label | Cinzel Hellenic | 13 px, +0.16em | bronze; column heads, eyebrows, the mast navigation |
| Text | system sans | 17 px / 1.6, ledes 19 px | as in Inschrift: the UI and explanation voice |
| Code | system mono | 14 px | dark editor beside its rendered result |

EB Garamond (SIL OFL, Google Fonts) is loaded for the voice because system serifs differ wildly
between platforms (Georgia's italic is too wide and too dark beside Cinzel). Garamond's italic is
narrow and calligraphic, close to the concept images, and it carries tabular lining numerals for
the heap figures. Body text stays on the system sans so code-adjacent explanation reads as UI.

## What changed against Inschrift, and why

- **Forest chapter rebuilt.** The two small boxes and the "network log" became a three-step
  sequence across the whole stage (First visit, Open Billing, Back to Overview), each with the two
  pages drawn as hairline screens, the open one lit in bronze, and what it loads beneath. The
  10,000+ sentence moved up beside the heading as the chapter's claim. Copy is unchanged.
- **Chapter color is now per product** and the chapter is entered through the product's chapter
  photograph with the Greek key on the seam. The Inschrift green texture with the olive sprig is
  replaced by Palamedes' own marsh photograph.
- **The terracotta comparison chapter became a tint band** (the product's pale tint) with the
  heading beside the table; the Palamedes column is marked in the product color. A second
  saturated chapter would compete with the first and break rule 3.
- **Display tracking** opened from very tight to +0.018em (headlines) and +0.045em (the name).
- **Mast navigation**: letter-spaced Cinzel labels with a bronze hairline that draws in on hover,
  instead of underlined serif links; a pill action in bronze.
- **Rhythm**: one band spacing token for every section, one group spacing token inside sections;
  measurement section set as two balanced rows (delivery paths + heap, extraction + runtime size).
- **Evidence**: extraction speed gets hairline bars; the product's own row/column uses the product
  color instead of a fixed green.
- **Background art** (measure, routing) is masked into the paper instead of showing its own paper
  tone as a rectangle; the paper texture tile, which seamed, is replaced by a seamless noise grain.
- **Hero**: the product's own `marks/<product>/hero.jpg` photogravure with a soft paper veil in
  the middle; the family badge is kept.

## Open problems

- Herald blue (Stentaro) and Drafting slate (Hermogen) are the closest pair in the set; they are
  never grid neighbours, but side by side the difference is mainly chroma. Moving Stentaro toward
  the bronze of its salpinx is not possible (bronze is the family's), so the alternative would be a
  violet-indigo, which then nears Vine purple.
- Vine purple (Terminaro) and Amphora wine (Cassia) are both red-violet at low chroma; they differ
  by hue (314 vs 4) but should be checked on real chapters.
- The derivation of some colors is thinner than others: Cassia's wine is an interpretation of the
  painted vessels, Naos's cypress of the grove, since Naos has no `chapter.jpg` (the plate uses
  `lead.jpg`).
- The family page shows twelve small chapters at once in the palette plates. That is a specimen,
  not a page pattern, but it is the one place where many saturated blocks meet.
- The Hermogen comparator uses the mark's own drawing and SVG as an illustration, not Hermogen
  output; the raster is aligned to the traced mark's 97 % scaling by hand and is off by a few
  units around the dividers.
- Links for benchmark sources point to `https://palamedes.dev/benchmarks` (the baseline pointed at
  local JSON exports); the Hermogen "Open Web App" points at hermogen.com.
- EB Garamond is loaded from Google Fonts; a shipped version should self-host it.

## Images I would want generated

- A wide `chapter.jpg` for Naos (the builder setting a block, daylight, 16:9 with room at the top).
- For each product, a chapter photograph whose dominant tone already sits near its chapter color
  (Cassia especially: a wine-dark slip vessel in the workshop), so the photograph-to-color seam is
  even more convincing.
- A pale photogravure hero for Kerameikos with all eleven figures' attributes laid out on a
  workshop bench (salpinx, dividers, spoke, scroll), quiet in the middle.
- Per product, a small olive-sprig-like ornament in bronze drawn from its world (reed for
  Palamedes, acanthus for Hermogen) to replace the single shared sprig in headings.
- A Hermogen relief: the pseudodipteros plan carved in limestone at 3:1, quiet on one side, for a
  later comparison band.

## Assets

Photographs converted to WebP with `sharp` (≤ 2000 px): product heroes and chapter photographs,
Hermogen `history`/`finished`, the Kerameikos homepage hero and vase painter, Inschrift's
measurement, routing, close and sprig art, eleven 640 × 240 chapter crops for the plates, the
eleven `mark.svg` files, two lockups, Cinzel Hellenic, and the framework icons from the baseline.

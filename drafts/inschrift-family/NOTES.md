# Inschrift, carried through

One of three drafts for the Kerameikos family style guide. This one is the faithful completion:
it stays closest to the Inschrift page the owner already liked, raises the finish toward the
concept images, fixes the known rough spots, and shows that the system carries to Hermogen and
to the family's own page.

Pages: `index.html` (cover and specimen), `palamedes.html` (full home page), `hermogen.html`
(upper half of a second product), `kerameikos.html` (top of the family page). One stylesheet,
`draft.css`, with every color, face, size step and spacing step as a role token at the top.

## Design read

- **Surface:** marketing home pages for developer and design tools that people pay for, plus the
  family's own index. Long, explanatory pages with code, tables and measurements.
- **Audience:** engineers and technical leads deciding whether to adopt; they read the evidence.
  Secondary: designers and the owner, who need the family to feel like one house.
- **Direction:** an inscription above a well-set ledger. Warm paper, navy ink, bronze hairlines,
  the product's mark over its own pale photogravure, the name in Cinzel Hellenic capitals and one
  italic sentence in a book face.
- **Expression:** calm and classical on paper; two deep, saturated chapters per page give the
  "not monotone" lift. The color chapters change the page's character rather than decorating it.
- **Density:** generous at the top (hero, first section), tighter and tabular in the evidence
  chapters. Section spacing is one token (`--space-section`); group spacing another.
- **Motion:** two places only, both explanatory: the forest chapter's network log plays
  first visit, open Billing, back to Overview, once, when it scrolls into view; the live preview
  cross-fades when the language changes. Both are instant under `prefers-reduced-motion`, and
  without JavaScript the whole log is visible.
- **Depth:** flat paper; depth only where something is an object: the code listing (a dark
  printed sheet with a soft shadow), the plates (photographs mounted on a paper card), the mark
  (a light drop shadow, like a medal).
- **Signature:** the hero composition (mark, capitals, sprig, italic sentence, letter-spaced
  tagline, bronze plaque between two hairlines), the Greek-key edge that opens a chapter, the
  engraved corner art in each chapter, and the bronze swash under a voice line.
- **What it avoids:** flat pigment color fields (the chapters are textured grounds with engraved
  corner art, never plain fills); construction lines and geometry grids; clay grounds with a
  black-figure frieze; dark mode; inverted dark bands as decoration (the two chapters are the
  only colored grounds, and they carry content).

## Palette

| Token | Hex | Role and reason |
| --- | --- | --- |
| `--color-paper` | `#f5f0e5` | The ground of every page. Matched to the photogravure paper of the hero images (sampled `#f2efe4`), so heroes sit on the page without a seam. |
| `--color-paper-light` | `#faf7f0` | The lifted ground of a worked example and the card under a plate. |
| `--color-parchment` | `#ede5d3` | Alternate bands (Follow one sentence, integrations). A step warmer, not a new color. |
| `--color-mist` | `#e8ebe9` | The cool closing band, matched to the blue landscape engraving at the close. |
| `--color-ink` | `#13223a` | Text and headlines: the mark navy pushed slightly darker for reading. |
| `--color-ink-soft` | `#3d4a5e` | Ledes, secondary text. |
| `--color-ink-muted` | `#565e6b` | Captions, notes, metadata. |
| `--color-bronze` | `#7a531c` | Text-safe bronze: links, labels, column heads, the primary button. |
| `--color-bronze-deep` | `#5f3f12` | Hover and pressed. |
| `--color-bronze-ornament` | `#b48743` | Rules, swashes, sprig tone. Never text. |
| `--color-hair` / `--color-hair-soft` | `#d4c6a8` / `#e4d9c4` | Rules that divide; row rules inside tables. |
| `--color-highlight` | `#f0e3c6` | The product's own column, a code span. |
| `--color-forest` | `#172a19` | Chapter ground, matched to the forest engraving (sampled `#192c1a`). |
| `--color-on-forest` / `-soft` | `#f3ecda` / `#ccd2bf` | Text on forest. |
| `--color-forest-gold` | `#e2c088` | Labels, the active page outline, figures on forest. |
| `--color-forest-line` | `#2f5c3a` | The forest used for diagram strokes on paper (message-split rule, the Palamedes bar). |
| `--color-terracotta` | `#8c2d10` | Chapter ground, matched to the terracotta relief (sampled `#912e0e`). |
| `--color-on-terracotta` / `-soft` | `#fff3e4` / `#f6d9bf` | Text on terracotta. |
| `--color-listing` | `#17212e` | Code listings: a dark printed sheet, as in the concept images. |

Why two chapter colors for the whole family, the same for every product: the marks already
differ by figure; the pages should not also differ by hue. Forest and terracotta are the two
colors the owner responded to in Inschrift, they belong to the Attic world the marks come from
(olive and fired clay), and the same pair now works for a translation tool (Palamedes), a vector
engine (Hermogen) and the family page (Kerameikos). Each page uses at most two chapters.

## Type roles

| Role | Face | Set | Reason |
| --- | --- | --- | --- |
| Name | Cinzel Hellenic | `--size-name` up to 128 px, tracked `0.055em`, trailing track cancelled optically | The inscription. |
| Display | Cinzel Hellenic capitals | `--size-display` up to 60 px, tracked `0.03em`, line height 1.08, balanced wrap | Inschrift's tracking was too tight; capitals need air to read as cut letters. |
| Voice | EB Garamond italic | Hero sentence, live result, row heads, questions, closing line, figures | The concept images use a Garamond-like italic. EB Garamond is open licensed (OFL), has a true italic with lining figures, and sits well beside Cinzel's classical proportions. Loaded from Google Fonts for the draft; system serifs are the fallback. |
| Lede and body | System sans | 17 px body, 1.6 leading; lede 17 to 20 px | Read text stays on the system face, as in the family's current guide; it is fast and neutral next to two classical faces. |
| Label | Cinzel Hellenic | 12.5 px, tracked `0.2em`, uppercase, bronze | Column heads and small titles, as in the concept tables. |
| Figure | EB Garamond italic, lining | `--size-figure` up to 51 px | Measured numbers read as set figures, not dashboard numerals. |
| Code | System mono | 14 px in listings | |

## What changed against Inschrift, and why

- **Forest chapter composed for its stage.** The two small boxes and the separate "network log"
  became one three-act diagram across the full width: I First visit, II Open Billing, III Back to
  Overview. Each act draws the browser in gold hairlines with the active page outlined, and
  under it the requests that act makes. The claim in the foot ("Even with 10,000+ strings…") is
  set large in the italic voice with the figure in gold, beside a gold outline button. The olive
  sprig keeps its corner; the Greek-key edge opens the chapter. The log plays once on scroll.
- **Display tracking opened** from negative to `0.03em` for capitals and `0.055em` for the name.
- **Section rhythm** is now two tokens: `--space-section` between subjects and `--space-xl` /
  `--space-2xl` between groups. Every band uses them.
- **Mast navigation** is quiet sans links with a bronze hairline that draws in on hover, plus one
  bronze pill action. No underlined serif links.
- **The hero** uses the product's own `marks/<product>/hero.jpg` rather than the Inschrift Athena
  art (see below), with a soft radial wash behind the name and a 3.5% zoom to crop the
  photogravure's own paper margin.
- **Engraved art blends into the band.** The measurement instrument, the Acropolis at the
  integrations and the landscape at the close are multiplied into the ground and feathered with
  masks, so no rectangle shows.
- **Evidence:** extraction speed gets proportional bars (Palamedes' bar is almost invisible next to
  i18next-cli's, which is the point); the runtime-size table shades Palamedes' column; the heap
  figures are set as large italic figures with letter-spaced labels.
- **Follow one sentence:** the four stages are numbered I to IV in a bronze ring with a connecting
  hairline; the catalog listing sits beside the "Why keep a catalog in Git?" note with one plate.
- **Two plates** on the Palamedes page (the wax tablet beside the catalog note; the stone relief
  under "Before you adopt it"), framed like plates in a book. The relief also fills the FAQ's
  empty left column.
- All copy and numbers are the baseline's. Measurements are unchanged (2.97 MiB / 190.90 MiB,
  71.96 ms … 6,171.59 ms, 3.87 kB …).

**Palamedes hero:** I looked at both. The Inschrift hero (Athena relief, Parthenon) is
beautiful but generic Attic; nothing in it is Palamedes, and it cannot be repeated for ten other
products. `marks/palamedes/hero.jpg` (reeds, a wax tablet on stone, cranes over a marsh) tells
Palamedes' own story, every product has one in the same style, and the quiet middle holds the
mark and name better. The system argument decides it.

**Hermogen:** hero on `marks/hermogen/hero.jpg`; the product at work as a drag comparator of the
mark's source drawing reduced to 160 px against the finished `mark.svg`, labeled as an
illustration and not a benchmark; four measured figures and a small X-ray table, all from
hermogen.com; a forest chapter with the olive sprig mirrored to the right corner; the lead
photograph as a plate beside the name story from the repo; and the scope lists from hermogen.com.

**Kerameikos:** left-set hero over the potters' quarter (the art fills the right), the eleven marks
as a ledger of four columns with what each product does and its motif, closed by a note cell; a
terracotta chapter (texture only, without the relief figure) with the style guide's north star,
an index of six chapters and a plate of the vessel with one ochre band.

## Contrast (WCAG 2.x, measured)

| Text | Ground | Ratio |
| --- | --- | --- |
| Ink `#13223a` | Paper `#f5f0e5` | 14.02 |
| Ink | Parchment `#ede5d3` | 12.71 |
| Ink | Mist `#e8ebe9` | 13.28 |
| Ink | Paper light `#faf7f0` | 14.90 |
| Ink soft `#3d4a5e` | Paper / parchment | 7.90 / 7.16 |
| Ink muted `#565e6b` | Paper / parchment / mist | 5.76 / 5.22 / 5.45 |
| Bronze `#7a531c` | Paper / parchment / mist / highlight `#f0e3c6` | 6.00 / 5.44 / 5.68 / 5.36 |
| Strategy letters `#8a4b12` | Parchment | 5.41 |
| Forest `#172a19` (Palamedes column) | Highlight | 11.95 |
| On bronze `#fffaf0` | Bronze (buttons, plaque) | 6.55 |
| On forest `#f3ecda` | Forest `#172a19` / lightest texture `#1c321d` | 12.90 / ≥10.6 |
| On forest soft `#ccd2bf` | Forest / lightest texture | 9.80 / 8.89 |
| Forest gold `#e2c088` | Forest / lightest texture | 8.78 / 7.96 |
| On terracotta `#fff3e4` | Terracotta `#8c2d10` / lightest texture `#993515` | 7.68 / 6.68 |
| On terracotta soft `#f6d9bf` | Terracotta / lightest texture | 6.24 / 5.43 |
| Terracotta deep `#74240c` | Cream button `#fff3e4` | 9.60 |
| Listing text `#e8e4d9` | Listing `#17212e` / bar `#1f2b3a` | 12.78 / 11.28 |
| Listing muted `#8e9aab`, keyword, string, tag | Listing | 5.69, 8.40, 9.91, 9.47 |
| Ink / ink soft | Hero center (sampled `#f2efe4`) | 13.85 / 7.80 |

Text near art: the hero text sits on the quiet middle of each photogravure under a paper wash;
the Kerameikos hero text sits on the clear left side under a paper gradient, and below 860 px the
art drops to 28% opacity under a wash. On the Palamedes comparison the table sits on solid
terracotta (the relief is masked off behind a gradient); below 1080 px the relief is dimmed
further. The lightest texture values above were sampled from the chapter art itself.

Focus: a 2 px bronze outline at 3 px offset on paper, the gold or cream text color on the
chapters. Headings run h1, h2, h3 in order. Images carry `width`, `height` and `alt` (decorative
art has empty alt). Tables and listings that can overflow scroll inside a focusable region.
No horizontal page scroll from 390 to 1600 px (checked at 390 and 1400).

## Open problems

- The forest chapter is now a real diagram, but it is still drawn UI; a product photograph or an
  engraved illustration of "a messenger carrying only one tablet" would give it the weight of the
  concept image.
- The demo matrix is honest but monotone: forty "Open demo" links. A later round could mark the
  route, subdomain and domain cells with the address form instead of repeating the label.
- The olive sprig is the only chapter corner art; it fits Palamedes and stands in for Hermogen.
  Hermogen needs its own (see the wishlist).
- EB Garamond is loaded from Google Fonts for the draft. If chosen, self-host it next to Cinzel
  Hellenic.
- The `hero.jpg` photogravures carry a faint paper margin; the draft crops it with a 3.5% zoom.
  A clean-edged export would be better.
- The Kerameikos family grid uses each product's `what` line; lengths vary from one line to
  four, which makes the rows uneven.

## Image wishlist

1. **Hermogen chapter corner:** a bronze-relief corner on deep forest, in the style of the olive
   sprig: a pair of bronze dividers and a straightedge resting on an acanthus leaf, top corner,
   2:1 at 1774 x 887.
2. **Terracotta relief for Hermogen and Kerameikos:** a seated figure in the terracotta relief
   style of the Palamedes comparison art: for Hermogen the young architect at the lectern; for
   Kerameikos a potter at the wheel. 3:1, figure in the right third.
3. **Forest chapter illustration for Palamedes:** a messenger handing over a single wax tablet
   from a basket of many, engraved in pale gold line on forest, to sit behind the three-act log.
4. **Close engravings per product:** each product's own closing landscape in the pale blue style
   (Hermogen: an Ionic colonnade at Priene; Kerameikos: the Dipylon gate and the potters'
   quarter at dusk).
5. **Clean-edged hero exports** of every `marks/<product>/hero.jpg` without the paper margin.

# Inschrift with photographs: design notes

One of the Kerameikos family style guide drafts. Static HTML and one stylesheet
(`draft.css`); open `index.html`.

## Design read

- **Surface:** marketing home pages for paid and open-source developer products, plus the
  family's own home page. Long pages with real technical evidence (code, tables, numbers).
- **Audience:** engineers and technical leads who decide on a tool, read tables, and distrust
  decoration that does not carry information.
- **Direction:** Inschrift (paper, Cinzel Hellenic capitals, italic serif voice, bronze
  hairlines) with the family's photography as the main actor. Photographs are set like plates
  in a printed book.
- **Expression:** calm and warm, with drama from scale: edge-to-edge chapter photographs,
  very large numerals (`10,000+`, `2.97` vs `190.90`), display type with room around it.
- **Density:** generous section rhythm (one `--space-section` step everywhere), dense where
  the content is a table.
- **Motion:** two pieces only, both explanatory: the network log's requests arrive in order
  when the log scrolls into view, and the live preview settles when the language changes.
  Both are off under `prefers-reduced-motion`; no content is ever hidden waiting for motion.
- **Depth:** flat. One soft shadow under raised sheets (code listings, the browser
  miniatures); photographs have none.
- **Signature:** the numbered plate (`Pl. I` … with an italic caption on a bronze hairline),
  the wide chapter band followed by a Greek-key edge in forest ink, and roman chapter numerals.
- **Avoids:** dark sections with light text (none in this draft), flat pigment fields,
  construction-line or geometry-grid decoration, clay grounds with black-figure friezes,
  rounded cards, gradients over photographs, text set on top of busy photographs.

## Palette

All values are custom properties at the top of `draft.css`, named by role.

| Role | Token | Hex | Why |
| --- | --- | --- | --- |
| Page | `--ground-paper` | `#f7f2e8` | Warm paper; the photographs' limestone and linen sit on it without a seam |
| Alternate band | `--ground-parchment` | `#efe7d8` | A quiet step for neighbouring sections without changing character |
| Chapter wash | `--ground-sage` | `#e1e4cf` | Olive and reed, picks up the Palamedes marsh; replaces the forest-green chapter |
| Chapter wash | `--ground-clay` | `#f0dccb` | Fired clay; replaces the terracotta chapter |
| Chapter wash | `--ground-stone` | `#dce4e8` | Pale stone blue from the photogravure heroes; also the close, where it meets the sky |
| Raised sheet | `--ground-sheet` | `#fcfaf5` | Code listings and previews: printed, not a dark editor |
| Text | `--ink` | `#15212c` | Inschrift's ink, a little warmer than the mark navy |
| Secondary | `--ink-soft` | `#3a4550` | Ledes and body on tinted grounds |
| Captions | `--ink-muted` | `#545a5e` | Smallest text; still 5.27:1 on the darkest wash |
| Accent ink | `--ink-forest` | `#2b4832` | Numerals, the product's own table row, actions, heavy edges |
| Accent ink | `--ink-terracotta` | `#8f3f22` | The comparison chapter, highlighted domain parts, the cost side of a measurement |
| Labels, links | `--ink-bronze` | `#7a5430` | Letter-spaced labels and column heads; the readable bronze |
| Hairlines | `--line-bronze` | `#b59c76` | Rules only, never text |
| Mark ring | `--mark-bronze` | `#bc8a45` | Only inside the marks |

Forest and terracotta also carry meaning in the measurements: forest is "what Palamedes
ships", terracotta is "what the other approach costs".

## Type roles

| Role | Family | Use |
| --- | --- | --- |
| Name | Cinzel Hellenic, tracked `.045em` | Product name in the hero, only once per page |
| Chapter / heading | Cinzel Hellenic, tracked `.025em` | Section headings in capitals |
| Label, figure | Cinzel Hellenic | Letter-spaced labels, table heads, plate numbers, big numerals |
| Voice | EB Garamond italic (Google Fonts) | The one sentence, subheads, row heads, questions, captions |
| Text | System sans | Everything that is read at length, and table data |
| Code | System monospace | Listings and URLs |

EB Garamond: open license (OFL), a true italic with old-style warmth that sits next to Cinzel's
Roman capitals the way a book's italic sits next to its inscriptional titling. Georgia's italic,
used in the baseline, is a screen face and looked heavy beside Cinzel; EB Garamond is lighter
and closer to the concept images. It is used only at 1rem and above. Fallback: Iowan Old
Style, Georgia.

## What changed against Inschrift, and why

- **No dark chapters.** The forest and terracotta grounds became sage and clay washes with dark
  ink. Forest and terracotta survive as inks: a 6 px edge, a Greek-key edge, numerals, table
  heads, bars.
- **Photographs carry the drama.** Eight per Palamedes page, in three crops only (3:2 beside
  text, 4:5 in a narrow column, the wide band edge to edge). The wide `chapter` photograph opens
  "What the browser receives"; `lead`, `action` and `detail` sit beside text; `tools` closes the
  comparison; `history` (the relief) fills the empty left column of the integrations; the
  wide `standort` alternative closes the page under the final sentence.
- **Engraved corner art dropped.** Next to photoreal pictures the engraved Acropolis, bust and
  relief art looked like a second visual language. What stays from that world: the photogravure
  hero (it is a photograph in the same series), the bronze sprig once, the Greek-key edge as a
  thin line in forest ink. The relief photograph does the work the engraved relief did.
- **Forest chapter recomposed.** The two small boxes and the network log became a three-step
  journey across the full width (first visit, open Billing, back to Overview), each with a
  browser miniature and its requests, then a statement row with `10,000+` as a large figure.
  Same copy, same facts.
- **Display tracking opened** from tight to `.025em` (headings) and `.045em` (name).
- **One section rhythm**: every section uses `--space-section`; chapter heads share one
  component with a roman numeral.
- **Mast navigation**: medium-weight sans without underlines, a bronze underline that draws in
  on hover, and a real button.
- **Code listings** are printed sheets with a bronze top rule instead of dark editor windows,
  in keeping with "no dark grounds".
- **Measurements are drawn**: bars for whole-catalog vs split loading, a proportional bar for
  the retained heap (2.97 vs 190.90 MiB), relative bars in the extraction table.
- **Close** is a stone-blue band with the sentence at full size, running straight into the sky
  of a landscape photograph.

Copy and numbers are the baseline's. Additions are limited to plate captions, roman numerals,
and the "Results and methodology" / "Package versions and results" links, which pointed to
localhost JSON files in the static export and now point to `palamedes.dev/benchmarks` as a
placeholder. The Hermogen copy comes from `marks/hermogen/README.md`,
`site/app/family-content.json` and hermogen.com (headings verbatim, body paraphrased from the
site's own claims; no numbers are used). The Kerameikos copy comes from `site/app/pages/home.tsx`
and `family-content.json`.

## Measured contrast (WCAG 2.x)

Text on flat grounds:

| Text \ ground | paper | parchment | sage | clay | stone | sheet |
| --- | --- | --- | --- | --- | --- | --- |
| ink `#15212c` | 14.64 | 13.29 | 12.60 | 12.29 | 12.68 | 15.66 |
| ink-soft `#3a4550` | 8.77 | 7.96 | 7.55 | 7.36 | 7.59 | 9.38 |
| ink-muted `#545a5e` | 6.27 | 5.70 | 5.40 | 5.27 | 5.43 | 6.71 |
| forest `#2b4832` | 9.07 | 8.23 | 7.80 | 7.61 | 7.86 | 9.70 |
| terracotta `#8f3f22` | 6.49 | 5.89 | 5.58 | 5.45 | 5.62 | 6.94 |
| bronze `#7a5430` | 6.00 | 5.45 | 5.16 | 5.04 | 5.20 | 6.41 |

Every pair passes AA for normal text (4.5:1).

Actions: paper `#f7f2e8` on forest `#2b4832` 9.07, on forest hover `#1f3726` 11.53, on
terracotta `#8f3f22` 6.49.

Text near photographs: no text sits on a photograph except in the heroes. Measured against the
1st-percentile (darkest) pixel of the central 46 % × 70 % of each hero image:

| Hero | ink | ink-soft | bronze |
| --- | --- | --- | --- |
| Palamedes | 13.93 | 8.35 | 5.71 |
| Hermogen | 13.52 | 8.09 | 5.54 |
| Kerameikos | 8.37 | 5.01 | 3.43 |

The Kerameikos hero's engraving reaches further in, so its eyebrow is set in ink-soft instead of
bronze. Plate captions and the band caption sit on paper (caption chip on the band: bronze
6.00, ink-soft 8.77).

## Open problems

- Integrations: the left column (heading, frameworks, relief plate) runs longer than the
  language strategies on the right; at 1400 px there is a quiet area under the strategies.
- The `finished` photograph of Palamedes is not used: the wide `standort` alternative made the
  stronger close. A page with a "finished work" moment would use it.
- The photogravure heroes are very pale. Next to the full-color photographs that follow, the
  first screen is the quietest of the page; it holds the Inschrift composition but is not the
  most dramatic screen.
- Three photographs of people in a row (lead, action, chapter) at the top of the Palamedes page
  is close to too many; a material or landscape photograph between them would vary the rhythm.
- The raster/vector pair on the Hermogen page uses the mark drawing and the vector mark, which
  are not identical drawings; it is labeled as an illustration, but a real Hermogen input and
  output pair would be better.
- EB Garamond loads from Google Fonts; a production build should self-host it.

## Images I would want generated

1. **Palamedes, wide chapter band without a person** (2:1): the marsh with cranes from the
   terrace, foreground wall and jars only, for a second chapter opener (e.g. the comparison).
2. **Hermogen, real before/after**: a 160 px raster logo and Hermogen's SVG of it, rendered as a
   pair, to replace the illustration.
3. **Per product, a pale photogravure close band** (3:1) with the motif at the far right and a
   quiet left two-thirds for the closing sentence, so the close can echo the hero without
   reusing it.
4. **Palamedes, a material macro without hands** (4:3): wax surface with fresh letters, to break
   the run of people at the top of the page.
5. **Kerameikos, a wide chapter photograph** (2:1) of the potters' quarter workshop row, to open
   the style-guide chapter edge to edge the way product pages open theirs.

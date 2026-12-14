# Hermogen — facts behind the three drafts

Every statement on the pages traces to this sheet. Checked on 11 and 12 December 2026 against the
Hermogen repository at `3db24df` (read only; the same revision the earlier fact sheet in
`../palamedes-storyline/hermogen/FACTS.md` used) and the Kerameikos repository (`main` at
`c824e23`). No invented customers, quotes, numbers, comparisons or outputs. No third-party
vectorizer is named or shown.

## Decisions by Sebastian (11 December 2026) that override the repository

- Everything goes on the `.com` domain. The repository still mentions `hermogen.app` (ADR 0009),
  `app.hermogen.design` (site code) and `hermogen.dev`; none of these is on the pages. The pages
  link to no Hermogen address at all, only to in-page anchors.
- VTracer is not named. The pages compare Hermogen with nothing but its own input.
- No third-party brand logos. All examples are the family's own emblems.
- The web app is not live; the home page comes first. The main action is a sign-up for an email
  list. No provider exists, so the form stores nothing and says so.

## What it is

| Statement on the pages | Source |
| --- | --- |
| Pixel-to-vector for flat-colour logos, brand marks, icons and simple sketches | `README.md`, `GLOSSARY.md`, `docs/ARCHITECTURE.md` (scope) |
| Gives back real circles, ellipses, rectangles, lines; true strokes with a width; paths with as few points as will do | `GLOSSARY.md` (Primitive, Stroke, Composite Path); visible in the real output |
| No generative model; the same file gives the same drawing every time | `docs/marketing/conceptual-differences.mdx`; checked: two runs of the CLI on the same input were byte-identical (`cmp` in `build/make-data.sh`) |
| Runs on an ordinary processor (no GPU) | `docs/marketing/conceptual-differences.mdx`, ADR 0001 |
| Reads soft edge pixels as a measurement of where the edge runs, finer than a pixel | `GLOSSARY.md` (Coverage Map), `docs/ARCHITECTURE.md` stages 1 and 2 (coverage unmixing, subpixel contours) |
| Aligns widths, radii and angles that were clearly meant to match | `GLOSSARY.md` (Regularization); seen in the output: two strokes at 1.59 |
| Input: PNG or JPEG, from 16 × 16 pixels | `docs/ARCHITECTURE.md` (the CLI also reads WebP; not stated on the pages) |
| Not for photographs, textures, gradients, shadows; lettering comes back as shapes, not text | `docs/ARCHITECTURE.md` (v1 non-goals) |
| Name: Hermogenes of Priene, c. 200 BC, admired by Vitruvius; the pseudodipteros left out an inner row of columns | Kerameikos `marks/hermogen/README.md` |

Not on the pages although documented: keeping covered shapes whole (amodal completion, ADR 0004).
The example emblem does not show it (its straightedge came back in two parts), so no page claims it.

## The real results (11 December 2026)

Produced by `build/make-data.sh`: each emblem's `mark-small.svg` from Kerameikos `main`, rendered
with `rsvg-convert` to a 128 × 128 px PNG on white, then `hermogen vectorize <png> -o <svg>` with
default settings (release build of `hermogen-cli` 0.1.0, built into a scratch folder). Nothing was
edited afterwards. Table: `shared/data/RESULTS.md`.

- The Hermogen emblem: 16,384 pixels in; 11 elements out (2 circles, 1 ellipse, 3 lines,
  1 polyline, 1 polygon, 3 paths); 5,580 bytes; **209 anchor points**.
- The input PNG holds 699 distinct colours; 13,186 pixels are exactly white, navy `#0e2a4d` or
  bronze `#bc8a45`, 3,198 are something else ("about 3,200"). The engine's palette for this file is
  background plus two layers (`shared/data/hermogen-128.palette.json`): "three were meant".
- The ring is `<circle … r="59.71" stroke-width="5.33">`; the right part of the straightedge is a
  `<line>` with `stroke-width="7.83"`; a line and a polyline of the board both have
  `stroke-width="1.59"`; the shoulder clasp is `<circle cx="31.35" cy="61.36" r="3.69">` (7.4 px across).
- The clasp's upper anchor point is at y = 57.67, inside pixel (31, 57), whose colour in the PNG is
  `rgb(74,83,95)`: neither navy nor bronze. Hermogen's edge lies a third of the way into that
  square (58 − 57.67). The page says no more than that; the pixel's colour is not an exact blend of
  the two palette colours, so "one third bronze" would be a claim about the input that does not hold.
- Ten emblems: 6 to 16 elements, 85 to 209 anchor points each.

### Two counts of "nodes"

The CLI's `--json-stats` reports `total_nodes` (198 for the Hermogen emblem). That is the scene's
internal count, where a circle or ellipse counts 1. The billing module (`billing.rs`, ADR 0009)
counts what a vector editor shows, a circle as 4: **209**. The pages use the billing count
throughout. It was read with `build/billing-probe`, a ten-line program that runs the same engine
with the same settings (its SVG is byte-identical to the CLI's) and prints
`count_billing_nodes` per element. See the open questions in `NOTES.md`.

The anchor squares drawn on the stages come from the SVG's own coordinates. The exporter writes
some arcs as several sub-arcs; `shared/parts.js` merges those again, which reproduces the billing
count for the Hermogen emblem exactly (209 squares).

## How it is sold

| Statement on the pages | Source | Status |
| --- | --- | --- |
| Converting and previewing are free; an export costs nodes; the preview shows the count first; downloading again is free | ADR 0009 (accepted), `docs/pricing.md` | decided |
| One node per anchor point: circle, ellipse, rectangle 4; line 2; path one per segment; at least 25 per export | ADR 0009, `docs/pricing.md`, `billing.rs` | decided |
| A typical logo has about 63 nodes (median of 61 brand logos at 512 px) | ADR 0009 | measured; which of the two counts above it is has not been checked |
| Packs: 1,000 for €9, 5,000 for €29, 25,000 for €119, valid twelve months; "about 15 / 80 / 400 typical logos" | `docs/pricing.md` ("launch prices, December 2026") | launch list; ADR 0009 still names packs of 1,000 / 10,000 / 100,000 |
| Plans per month: 2,500 for €9, 7,500 for €19, 25,000 for €49; at least three months | `docs/pricing.md` | launch list |
| "From a Starter pack that is about €1.90" (209 × €9 ÷ 1,000 = €1.88) | computed for the page | worked example, not the app's figure |
| Enterprise: local command-line tool and library, per year, with updates and support, internal use, price on request; contact address | ADR 0009; address from the product site's sources | decided; licence text is a legal draft |

How much of the price list each direction shows differs on purpose: direction 1 the three packs,
direction 2 only the unit and "from €9 for 1,000", direction 3 packs and plans.

Not on the pages: annual plans, promotions, VAT, upload retention, server locations, "not used for
training" (all in drafts awaiting legal review, `docs/legal/README.md`), operating systems of the
enterprise engine (not found in the repository), run time per image.

## Round 2 (14 December 2026): the sample marks in Tesserae

Engine unchanged (`3db24df` in the local checkout). Inputs: `samples/src/*.svg`, drawn for the page,
rasterised with `rsvg-convert` at 128 px (the amphora at 256 px). Table: `shared/data/SAMPLES.md`.

- The signet on the stage: 128 × 128 = 16,384 pixels; 348 distinct colours; the result uses three
  colours plus the white ground ("four were meant"); 14,787 pixels have exactly one of those four,
  1,597 do not ("about 1,600"); 9 elements, 35 anchor points (billing count, equal to the squares
  drawn), 1,620 bytes; 35 × €9 ÷ 1,000 = 31.5 cents ("about 32 cents").
- In its file: the ring is `<circle … r="54.97" stroke-width="6">`, the sun `<circle … r="14.97">`,
  each wave one `<path>` with `stroke-width="6"` and round caps, the five rays closed paths
  (capsules). Ring and both waves have the same width, 6, as drawn.
- "A dashed line comes back as single dashes": `docs/ARCHITECTURE.md`, non-goals.
- Tried and not shown: see the table "What the page waits for" in `NOTES.md`. The JPEG and blur
  results contradict nothing on the page, because the page makes no claim about bad files; the
  repository's own scope line ("robust against light JPEG noise") was not reproduced with a
  multi-colour signet at quality 30.

## Not verified

- Whether these prices are the ones the app will charge, and which node count its preview shows.
- Link targets on `sebastian-software.com` (imprint, privacy) and `kerameikos.design/marks/hermogen`
  (taken over from the Palamedes draft's pattern, not opened).
- That the Elena licence covers the Hermogen domain.

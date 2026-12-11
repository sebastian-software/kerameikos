# Hermogen — facts and sources for the page draft

Everything on the page traces to this sheet. Checked on 2026-12-11 against the
Hermogen repository (`the Hermogen repository`, HEAD `3db24df`) and
the Kerameikos repository. The live sites were not opened. No invented quotes,
customers, numbers or outputs.

## What it is

- A pixel-to-vector reconstruction engine (native Rust) for flat-colour logos,
  brand marks, icons and simple sketches. It emits real SVG primitives
  (`<circle>`, `<rect>`, `<ellipse>`, `<line>`), true strokes with a width, and
  minimal paths instead of dense traced outlines. Source: `README.md`,
  `GLOSSARY.md`, `docs/ARCHITECTURE.md`.
- Deterministic, no generative model, CPU only (no GPU). Source:
  `docs/marketing/conceptual-differences.mdx`, ADR 0001.
- A commercial, closed-source product of Sebastian Software GmbH
  (`license = "LicenseRef-Proprietary"`). Source: ADR 0009.
- Name: Hermogenes of Priene (c. 200 BC), whose pseudodipteros omitted a
  redundant inner row of columns. Source: Kerameikos `marks/hermogen/README.md`.

## How it is sold (ADR 0009, `docs/pricing.md`, status "launch prices, December 2026")

- Web app, URL in the site sources: `https://app.hermogen.design` (ADR 0009
  says `hermogen.app`; the page follows the site code). Converting and previewing are
  free; an export costs nodes. The preview shows the node price first;
  downloading an export again is free.
- Nodes = anchor points as a vector editor counts them: circle, ellipse,
  rectangle 4; rounded rectangle 8; line 2; path one per segment. Minimum 25
  nodes per export.
- Corpus figures (61 logos, 512 px): median 63 nodes per logo, 90th percentile
  130, maximum 186.
- Packs (valid 12 months): Starter 1,000 nodes €9 (~15 typical logos); Studio
  5,000 €29 (~80, recommended); Agency 25,000 €119 (~400).
- Plans (nodes per month, expire at month end; minimum term 3 months, then
  monthly with one month's notice; annual = 2 months free): Basic 2,500 €9
  (~40 logos); Pro 7,500 €19 (~120, recommended); Studio 25,000 €49 (~400).
  When a month's nodes run out, exports pause or the customer buys a pack.
- Enterprise: local CLI and library as signed binaries, annual licence with
  updates and support, internal use only, price on request, contact
  `info@sebastian-software.de`. Runs offline on Linux, macOS, Windows.
- No public developer API at launch ("announced instead and built on demand").
- Web app on EU servers; uploads are not used for training and not passed on
  (`docs/legal/README.md`, drafts for legal review; the retention period there
  is still a bracketed placeholder and is not stated on the page).

## Inputs, outputs, limits (`docs/ARCHITECTURE.md`)

- Input: PNG or JPEG, 8-bit sRGBA, from 16 × 16 px; robust against
  anti-aliasing, scaling blur, light JPEG noise; a working-dimension cap with
  coordinates mapped back to the original viewBox.
- Output: SVG in pixel coordinates, 2 decimals by default, explicit
  `stroke-linecap` / `stroke-linejoin`.
- Not for: photos, textures, gradients, shadows; dashed strokes as one object;
  variable-width calligraphic strokes; OCR or `<text>`; semi-transparent
  overlapping fills. Site copy adds: ornate brushwork and sub-5-px marks are
  followed more closely by dense tracers; prompt-based generation is a job for
  Recraft.ai or QuiverAI; tracers are much faster.

## Measurements (site data `site/app/components/marketing/BenchmarkLeaderboard.tsx`, `comparisons.json`, measured 2026-12-03)

61 flat-colour brand logos from Wikimedia Commons, 512 px PNG input, evaluated
at 1024 px:

| Tool (mode) | Mean SSIMULACRA2 | Avg. bytes | Native shapes | Strokes |
| --- | ---: | ---: | ---: | ---: |
| Hermogen | 87.91 (96.7 % ≥ 80) | 2,152 | 112 | 62 |
| Vectorizer.AI (EasyEditingMode) | 86.96 | 3,550 | 36 | 0 |
| Adobe Illustrator 2027 (Exact Color Count) | 81.50 | 3,591 | 17 | 0 |
| Affinity Studio 3.3.3 (High-Detail) | 71.21 | 6,319 | 0 | 0 |
| Inkscape 1.4.4 (default 8 scans / exact) | 69.40 | 12,714 | 0 | 0 |
| VTracer 1.0.0 (poster, simplify 1.5) | 60.27 | 2,232 | 0 | 0 |

- At 256 px input: Vectorizer.AI 77.52, Hermogen 76.93.
- Runtime: Hermogen 1.07 s per logo at 512 px on a CPU; VTracer 8–13 ms,
  Potrace 25–47 ms (site copy).
- Not used on the page: the 9-logo spotlight, FG-IoU, speed-up factors.

## The five examples (real material)

Inputs: PNG files from `site/app/assets/specimens/`. Hermogen SVGs: the
`svgMarkup` strings of `site/app/data/specimens.ts`, which that file describes
as auto-generated from real engine output; written out unchanged to
`assets/specimens/<id>.hermogen.svg`.

Tracer SVGs: produced for this page on 2026-12-11 with the locally installed
VTracer 1.0.0, `vtracer --preset poster <input> <output>`, unmodified.

Counts on the page (elements from the site data; anchor points counted by
`build/prep.py` with the billing rule above, for both tools; a full-canvas
background rectangle is not counted for Hermogen):

| Example | Input | Hermogen: elements / points / bytes | VTracer: paths / points / bytes | Credit |
| --- | --- | --- | --- | --- |
| Camera | 512 px PNG, blurred | 6 / 29 / 689 | 13 / 327 / 9,443 | Hermogen test specimen |
| Crossing bars | 512 px, JPEG quality 80 | 2 / 8 / 375 | 124 / 981 / 27,300 | Hermogen test specimen |
| Rocket | 512 px PNG | 6 / 53 / 1,927 | 7 / 251 / 7,661 | Microsoft Fluent UI Emoji (Flat), MIT |
| Cityscape | 512 px PNG | 28 / 305 / 6,823 | 29 / 690 / 19,568 | Microsoft Fluent UI Emoji (Flat), MIT |
| Astronaut | 512 px PNG | 24 / 155 / 4,056 | 23 / 349 / 10,052 | Streamline, CC BY 4.0 |

Example prices on the page = max(points, 25) × pack price ÷ pack nodes,
computed by the page, not by the app.

The product site also uses brand logos (Spotify, Figma, Coca-Cola, Olympic
rings) as specimens. This draft leaves them out on purpose; see NOTES.md.

## Link targets

- Web app: `https://app.hermogen.design`
- Product site routes that exist in `site/app/routes/` (base `https://hermogen.com`,
  the host most often named in the repository): `/comparisons`,
  `/comparisons/hermogen-vs-{vectorizer-ai,adobe-illustrator,affinity-studio,inkscape,vtracer,potrace,recraft,quiver-ai,vector-magic}`,
  `/how-hermogen-works`, `/demo`
- Enterprise: `mailto:info@sebastian-software.de?subject=Hermogen%20Enterprise%20License%20Inquiry`

## Not verified

- Whether the web app is live and whether these prices are the ones it charges.
- The live URLs (taken from the repository, not opened).
- How the app counts nodes in edge cases (strokes on fills, backgrounds).
- VAT treatment and upload retention (open in the legal drafts).

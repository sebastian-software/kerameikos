# Kerameikos

The shared identity of Sebastian Software's products with ancient-Greek names: Palamedes,
Tereon, Stentaro, Terminaro, Gramano, Curano, Agoros, Naos, Hermogen, Talros, Cassia, and Apello. Each has a mark that shows a
figure from the Greek world at work, drawn like the painting on a Greek vase, in navy and bronze
on paper inside one shared ring. This repository is the single source for those marks, their
small versions and lockups, the typeface, the palette, and the style guide; the products take
what they need from here.

The Kerameikos was the potters' quarter of ancient Athens, where the painted vases were made
whose style these marks follow.

- **Overview with downloads:** https://kerameikos.design/, an [Ardo](https://ardo-docs.dev) site
  in [`site/`](site), published from `main` by `.github/workflows/pages.yml`. It also holds the
  style guide, the frame rule, and each mark's idea and history as pages.
- **Style guide:** [`DESIGN.md`](DESIGN.md): lockups, typography, colors, layout, and voice.
- **Brand package per product:** a zip with every file of the product (marks, lockups, favicon,
  app icons, PNG files, and the typeface) on the overview page.
- **Theme for websites:** `theme/theme.css` (the tokens as custom properties, light and dark,
  the typeface, and the page style as classes), `react/` (the same building blocks as React
  components), and `theme/ardo.js` (the Ardo theme). The repository is an npm package; see
  [Using the theme](#using-the-theme).
- **Components:** the page frame and building blocks of the product sites as React components
  with Vanilla Extract styles, in [`src/`](src), shown in a Storybook at
  https://kerameikos.design/storybook/; see [Components](#components).
- **Making a new mark:** the skill in [`.claude/skills/family-mark/`](.claude/skills/family-mark/SKILL.md).

The marks, lockups, style guide, and tools are the brand of Sebastian Software and are not
licensed for use outside its products. The typeface Cinzel Hellenic is free software under the
[SIL Open Font License](OFL.txt).

## Contents

| Path                                                                                                 | What it is                                                                              |
| ---------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| [`DESIGN.md`](DESIGN.md)                                                                             | The style guide: lockups, type, colors, layout, voice                                   |
| [`CinzelHellenic-Regular.ttf`](CinzelHellenic-Regular.ttf), [`.woff2`](CinzelHellenic-Regular.woff2) | The typeface for product names, under the [SIL OFL](OFL.txt)                            |
| [`frame/ring-template.svg`](frame/ring-template.svg)                                                 | The frame with its guides                                                               |
| [`frame/ring-blank.svg`](frame/ring-blank.svg)                                                       | The empty frame to draw a motif into                                                    |
| [`marks/<product>/mark.svg`](marks)                                                                  | A mark on paper, transparent background                                                 |
| [`marks/<product>/mark-on-dark.svg`](marks)                                                          | The same with a paper disc under it, for dark surfaces                                  |
| [`marks/<product>/mark-mono.svg`](marks)                                                             | The same in one color                                                                   |
| [`marks/<product>/mark-small.svg`](marks)                                                            | The small version, below 192 pixels; also `-on-dark` and `-mono`                        |
| [`marks/<product>/lockup.svg`](marks)                                                                | Mark and name, on light surfaces; `lockup-on-dark.svg` for dark                         |
| [`marks/<product>/icons/`](marks)                                                                    | `favicon.ico`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`                   |
| [`marks/<product>/png/`](marks)                                                                      | The mark and lockups as PNG, for tools that do not take SVG                             |
| [`marks/<product>/README.md`](marks)                                                                 | The idea behind the mark and its history                                                |
| [`tools/trace-mark.py`](tools/trace-mark.py)                                                         | Turns a drawn emblem into a clean mark in the frame                                     |
| [`tools/preview-marks.mjs`](tools/preview-marks.mjs)                                                 | Shows marks side by side, to judge a new one                                            |
| [`tools/build-lockups.py`](tools/build-lockups.py)                                                   | Builds the lockups from the marks and the font                                          |
| [`products.json`](products.json)                                                                     | Each product's homepage, repository, open source or commercial, and its oss-metrics key |
| [`brands/`](brands)                                                                                  | The Sebastian Software and Sebastian Consulting logos for the page's foot               |
| [`src/`](src)                                                                                        | The components and their tokens in TypeScript and Vanilla Extract, with their stories   |
| [`dist/`](dist)                                                                                      | The components built for product sites; generated by `npm run build:ui`, committed      |
| [`.storybook/`](.storybook)                                                                          | The Storybook's configuration; the stories sit beside the components in `src/`          |
| [`fixtures/consumer/`](fixtures/consumer)                                                            | A minimal Ardo site that installs the package and builds a page from its components     |
| [`storybook/`](storybook)                                                                            | Photography briefs, generation records, and art; older than the Storybook, not stories  |
| [`theme/`](theme)                                                                                    | Tokens, typeface, classes, Tailwind and Ardo themes, generated from `DESIGN.md`         |
| [`tools/components.css`](tools/components.css)                                                       | The page style as classes (`.kr-*`), the source of `theme/components.css`               |
| [`react/`](react)                                                                                    | The building blocks as React components, with their types                               |
| [`tools/build-theme.py`](tools/build-theme.py)                                                       | Regenerates `theme/` after an edit to the design tokens or components       |
| [`tools/build-og.mjs`](tools/build-og.mjs)                                                           | Renders `site/og-image.png`, the picture a shared link to the overview page shows       |
| [`tools/build-icons.mjs`](tools/build-icons.mjs)                                                     | Renders `icons/` and `png/` of every mark                                               |
| [`site/`](site)                                                                                      | The overview page: an Ardo site built from the package's own building blocks            |
| [`site/build-assets.mjs`](site/build-assets.mjs) | Prepares the WebP photos, icons, and brand ZIP downloads |
| [`tools/tests/`](tools/tests)                                                                        | Tests of the build tools, run in CI with `node --test tools/tests/*.test.mjs`           |
| [`tools/sheet.mjs`](tools/sheet.mjs), [`tools/split-sheet.py`](tools/split-sheet.py)                 | Put all marks on one sheet for an image model, and cut its answer apart                 |
| [`frame/style-reference.png`](frame/style-reference.png)                                             | Three finished marks, to attach to an image prompt                                      |
| [`frame/sheet.png`](frame/sheet.png)                                                                 | All marks on one sheet, to send to an image model; rebuilt by `tools/sheet.mjs`         |
| [`.claude/skills/family-mark/`](.claude/skills/family-mark/SKILL.md)                                 | How a new mark is found, prompted, judged, and placed                                   |

## Using the theme

The repository is the npm package `kerameikos`, installed from GitHub until it is published:

```sh
pnpm add github:sebastian-software/kerameikos
```

```ts
import "kerameikos/theme.css"; // tokens, Cinzel Hellenic, and the .kr-* classes in one file
import { KERAMEIKOS_ARDO_THEME } from "kerameikos/ardo"; // <ArdoRoot theme={KERAMEIKOS_ARDO_THEME}>
import "kerameikos/ardo.css"; // with the Ardo theme: headings at regular weight
import { Band, BandHeader, Action, Lockup } from "kerameikos/react";
import mark from "kerameikos/marks/tereon/mark-small.svg";
```

`theme.css` also comes apart, for a site that needs only a part or loads the font itself:

| Import                      | What it holds                                                               |
| --------------------------- | --------------------------------------------------------------------------- |
| `kerameikos/tokens.css`     | The `--kr-*` custom properties: colors light and dark, type scale, measures |
| `kerameikos/font.css`       | The `@font-face` of Cinzel Hellenic                                         |
| `kerameikos/components.css` | The page style as classes                                                   |
| `kerameikos/tailwind.css`   | The tokens as a Tailwind CSS 4 theme; on its way out, see below             |
| `kerameikos/ardo.css`       | With the Ardo theme: headings at regular weight, without tighter spacing    |
| `kerameikos/brands/*`       | The Sebastian Software and Sebastian Consulting logos for a page's foot     |

The tokens follow the system's dark mode unless the page sets `class="light"` or
`data-theme="light"`, and `class="dark"` (as Ardo sets it) or `data-theme="dark"` forces dark.
Inside a page, `class="kr-light"` or `class="kr-dark"` sets one part in that scheme whatever
the page is in, and `kr-only-light` and `kr-only-dark` show an element in one scheme only.

### Building blocks

Each block of the page style in [`DESIGN.md`](DESIGN.md) is one class, colored and sized by the
tokens only. The [overview page](https://kerameikos.design/) is built from them, and the
[Components](https://kerameikos.design/guide/components/) chapter shows each one live, with when to use
it, its states, and its HTML.

| Class                                  | React                        | What it is                                                     |
| -------------------------------------- | ---------------------------- | -------------------------------------------------------------- |
| `kr-page`                              |                              | The page ground: paper, ink, bronze links, focus ring          |
| `kr-lockup`, `kr-wordmark`             | `Lockup`, `Wordmark`         | The small mark beside the name, and the name alone             |
| `kr-display`, `kr-headline`, `kr-lede` | `Headline`, `Lede`           | Headlines in Cinzel Hellenic and the paragraph below           |
| `kr-eyebrow`, `kr-kicker`              | `Eyebrow`                    | The monospaced line above a headline, quiet or bronze          |
| `kr-label`, `kr-nums`                  |                              | Small capitals for labels; tabular figures                     |
| `kr-band`, `kr-wrap`, `kr-band-header` | `Band`, `BandHeader`         | Full-width bands, the page measure, a band's opening           |
| `kr-hero`, `kr-hero-header`            | `Hero`, `HeroHeader`         | A page's opening, text beside the photogravure                 |
| `kr-hero-center`, `kr-hero-doc`        | `HeroHeader`                 | The mark, name, and one line centered over the photogravure    |
| `kr-split`, `kr-split-media`           | `Split`                      | Media beside text                                              |
| `kr-photo`, `kr-gallery`               | `Photo`, `Gallery`           | A photograph with size, caption, and full-size link; a gallery |
| `kr-ledger`                            | `Ledger`                     | Numbered points between rules                                  |
| `kr-grid`, `kr-rail`                   | `Grid`, `Rail`               | A framed grid with hairline gaps; an aside on one rule         |
| `kr-action`, `kr-badge`, `kr-listing`  | `Action`, `Badge`, `Listing` | Square bronze actions, framed labels, code like print          |
| `kr-workshop`                          | `Workshop`                   | The two company logos at a page's foot                         |
| `kr-light`, `kr-dark`                  | `Scheme`                     | One part of a page in one scheme                               |

The lockup as live text, with the mark that follows the page into dark mode:

```html
<a class="kr-lockup" href="/">
  <img class="kr-lockup-mark kr-only-light" src="mark-small.svg" alt="" />
  <img class="kr-lockup-mark kr-only-dark" src="mark-small-on-dark.svg" alt="" />
  <span class="kr-lockup-name">Tereon</span>
</a>
```

The same in React, where `as` takes a router's own link:

```tsx
import mark from "kerameikos/marks/tereon/mark-small.svg";
import markOnDark from "kerameikos/marks/tereon/mark-small-on-dark.svg";

<Lockup as={Link} to="/" name="Tereon" mark={mark} markOnDark={markOnDark} />
<Band tone="parchment" aria-labelledby="proof">
  <BandHeader id="proof" kicker="Proof" title="Measured, not claimed" lede="Every number comes from a checked-in run." />
  <Action href="/proof">See the runs</Action>
</Band>
```

The components render the classes and nothing else, so they need the stylesheet. They are plain
JavaScript and run on the server as they are. The classes are unlayered; a site with cascade
layers places them with `@import "kerameikos/components.css" layer(components)`.

The tokens live in the front matter of [`DESIGN.md`](DESIGN.md) and the classes in
[`tools/components.css`](tools/components.css). After changing either, run
`python3 tools/build-theme.py`. The Node tests check the committed theme against those sources. After changing a mark,
run `NODE_PATH=$(npm root -g) node tools/build-icons.mjs <product>` to render its icons again;
a name it does not know stops it before anything is written.

## Components

The product sites' page frame and building blocks are React components in [`src/`](src), styled with
[Vanilla Extract](https://vanilla-extract.style) and ported from the approved Palamedes draft
(branch `drafts/palamedes-storyline`, folder `drafts/palamedes-storyline/weg/`). The Storybook at
https://kerameikos.design/storybook/ shows each one with its states, on a phone and a wide window,
with long text, and in the still state of reduced motion. They take their content as props or
children; nothing in them belongs to one product.

| Component                     | What it is                                                                        |
| ----------------------------- | --------------------------------------------------------------------------------- |
| `Surface`                     | A part of the page on its own ground: stone, clay, forest, and the footer's two   |
| `Lockup`                      | Emblem and name as one unit, sized for the header or the footer                   |
| `Header`                      | Lockup, pages, GitHub, a language menu; floats as a paper island with `island`    |
| `Sender`                      | Who makes the product: Sebastian Software and Sebastian Consulting with logos     |
| `Footer`, `SignUpForm`        | Two zones: lockup, line, link columns, and a form slot; then copyright and stamp  |
| `Sign`, `Signs`, `GitHubMark` | An arrow link at the spot where the question comes up; GitHub's mark              |
| `StationLabel`                | Numeral and name in one tag, docked on a line; hollow until the reader gets there |
| `Card`, `Cards`               | Paper slips on the stone, tilted a little, four across                            |
| `Term`, `Bubble`              | A word with a "?" that opens its explanation beside it, like a tooltip            |

### Using them on a product site

A product site installs the package from GitHub, pinned to a commit or tag:

```json
"dependencies": {
  "kerameikos": "github:sebastian-software/kerameikos#<commit or tag>"
}
```

```tsx
// app/root.tsx
import "kerameikos/ui.css"; // tokens, the faces, and every component's styles, in one file
import "kerameikos/ui/page.css"; // optional: stone ground, fluid root size, focus ring on html and body

// anywhere
import { Surface } from "kerameikos/ui";
```

```html
<!-- in the page head, so Elena starts loading early -->
<link rel="preconnect" href="https://assets.sebastian-software.com" crossorigin />
```

- **No build step on install.** The components are built into [`dist/`](dist) as plain ES modules
  with their types and one stylesheet, and `dist/` is committed. npm, pnpm, and Yarn install the
  package from the Git URL as it is; there is no `prepare` script, which pnpm would not run for a
  Git dependency without being allowed to.
- **Styles arrive as one stylesheet.** `kerameikos/ui.css` holds the tokens as custom properties, the
  `@font-face` rules, and the classes of every component; the textures and Cinzel Hellenic sit beside it
  in `dist/assets/`, and the site's bundler copies them. The components import no CSS, so they render on
  the server as they are. A site needs no Vanilla Extract plugin to use them.
- **Images go through the site's bundler.** The company logos in `Sender` stay imports of
  `kerameikos/brands/…`, which the site's bundler turns into URLs of its own, as it does for an emblem
  the site imports. So `kerameikos/ui` is for a bundler (Vite, under Ardo), not for plain Node.
- **Tokens for the site's own styles.** `vars` from `kerameikos/ui` names every token for a site's own
  `.css.ts` files (`vars.surface.ink`, `vars.step["3"]`); plain CSS reads the same custom properties
  (`var(--kr-surface-ink)`, `var(--kr-step-3)`). They do not overlap with the older `--kr-*` tokens of
  `theme/`, so both stylesheets can be loaded during the move.
- **Ardo.** The check below builds with Ardo 6.9.1; because the package is precompiled, any Ardo 6
  works, and Ardo's own Vanilla Extract plugin serves the site's `.css.ts` files. React 19: `Term` and
  `Bubble` use its popover attributes.
- **Fonts.** Cinzel Hellenic ships with the package. Elena is licensed and is never part of this
  repository: the stylesheet loads it from `assets.sebastian-software.com`, Latin only, with "Elena
  Fallback", Georgia scaled to Elena's metrics, while it loads or where it cannot. Greek in the voice
  face is set in Georgia.
- **Reduced motion.** Every component follows `prefers-reduced-motion`; `data-kr-motion="still"` on
  any ancestor does the same, for tests and screenshots.

[`tools/check-consumer.mjs`](tools/check-consumer.mjs) proves this path in CI: it copies the Ardo site
in [`fixtures/consumer/`](fixtures/consumer) to a directory outside the repository, installs
`github:sebastian-software/kerameikos#<commit under test>` into it, builds it with Ardo, and checks that
the page carries the component, its classes, the tokens, both faces, and the textures. Run locally
without `KERAMEIKOS_SPEC`, it installs `npm pack` of the checkout instead, the same set of files.

### Working on them

```sh
npm run storybook   # the Storybook at http://localhost:6006
npm run build:ui    # rebuild dist/ after changing src/, and commit it; CI fails while it is stale
```

The tokens are in [`src/tokens/`](src/tokens); [`NOTES.md`](src/tokens/NOTES.md) there records where
the draft was not consistent and which value was taken. Each component has its folder in
[`src/components/`](src/components) with its `.tsx`, its `.css.ts`, and its stories. The Storybook is
built into `site/build/client/storybook/` and published with the overview page.

New styles are written with Vanilla Extract. Tailwind has no future here: `kerameikos/tailwind.css`
stays for the sites that still use it and is replaced as they move to the components; nothing new
uses it.

## Products and live numbers

[`products.json`](products.json) lists for every member its homepage, its public repository,
whether it is open source (with its license) or commercial, and the repository name under which
[oss-metrics](https://github.com/sebastian-software/oss-metrics) reports it. The overview page
shows a badge and the links from it, and for open-source products it fetches the latest
release, stars, and downloads from `metrics.sebastian-software.com` in the browser. If that
fails, only the numbers are missing. oss-metrics lists public repositories with the
`oss-project` topic; a commercial product has `"metrics": null`. The file is also exported as
`kerameikos/products.json`. A new member needs an entry here, or the page build fails.

## The overview page

The page at https://kerameikos.design/ is an [Ardo](https://ardo-docs.dev) site.
Edit the [mark portraits](site/app/pages/marks) and [guides](site/app/pages/guide)
directly in Markdown and MDX. The homepage uses the same theme and React components
as the published package. Edit its product descriptions and palette notes in
[`family-content.json`](site/app/family-content.json).

The build uses [`site/build-assets.mjs`](site/build-assets.mjs) to derive WebPs from
the checked-in originals and assemble the brand ZIP downloads. The photography
[captions](marks/photography.json), [alternate captions](marks/alternative-photography.json)
and [generation records](storybook/design/PHOTOGRAPHY.md) are kept with the assets.

Run these commands from the repository root with Node.js 22.22 or newer.

```sh
npm ci
npm run dev
npm run build    # writes the static website to site/build/client and checks its links
npm test
```

## The idea

Each product is named after a figure or a word from the ancient Greek world, and its mark shows
that figure or a scene from its story: something that stands for what the product does, in a
picture older than software. The marks are drawn like figures on Greek coins and vases, in navy
on paper with one bronze accent, and they share one ring.

What the marks so far have taught:

- **A figure or a scene carries a mark; a bare object does not.** A trumpet, a bowl, a scroll on
  its own stayed a prop. The herald sounding the trumpet worked at once.
- **A mark need not explain itself, but it must not point the wrong way.** Nobody reads
  "translation" from a youth writing on a tablet, and that is fine. A winged runner for a booking
  tool reads as delivery, and that is not.
- **Bronze marks the one thing the picture is about:** the flame, the trumpet, the new spoke. Where
  there is no such thing, it sits in a few small fittings.
- **Marks are made for large uses.** Website, marketing, and documents show them large, and
  their details count there. At favicon size the figure only has to remain recognizable.
- **A person doing something carries the family.** All marks show a figure in action, and the
  figures differ in age, gender, hair, and headgear so that the marks can be told apart at a glance.

## Members

| Product                                | Motif                                              | Stands for                                         |
| -------------------------------------- | -------------------------------------------------- | -------------------------------------------------- |
| [Palamedes](marks/palamedes/README.md) | A youth writing the first letters, watching cranes | The inventor of letters                            |
| [Tereon](marks/tereon/README.md)       | A watchman on a roof who sees a beacon fire        | The one who keeps watch for a signal               |
| [Stentaro](marks/stentaro/README.md)   | A herald sounding a salpinx                        | The voice that carries what others say             |
| [Terminaro](marks/terminaro/README.md) | Two people shaking hands                           | An appointment as an agreement between two         |
| [Gramano](marks/gramano/README.md)     | Clio reading a scroll                              | The keeper of records who reads what is written    |
| [Curano](marks/curano/README.md)       | A wheelwright fitting a new spoke                  | Replacing one part so that the whole keeps running |
| [Agoros](marks/agoros/README.md)       | A woman at her market stall, with a shop sign      | The place where customers find a small business    |
| [Naos](marks/naos/README.md)           | A master builder setting a block into a wall       | Uniform building blocks that fit together          |
| [Hermogen](marks/hermogen/README.md)   | A young architect drafting a plan with dividers    | Reducing complexity to clean geometric primitives  |
| [Talros](marks/talros/README.md)       | Talos holding a boulder above the approaching Argo  | A guardian at the entrance to the harbor           |
| [Cassia](marks/cassia/README.md)       | A vase painter applying a bronze band to an amphora | Styling and refining structure into finished form  |
| [Apello](marks/apello/README.md)       | An artisan polishing a bronze portrait with linen | Bringing a familiar face back into view |

Each product's page records the idea behind its mark, what the colors mean, and what was tried
and dropped.

## Palette

The marks use three colors. The full palette for pages, including the darker interface bronze
for text and the dark variant, is in [`DESIGN.md`](DESIGN.md#colors).

| Name   | Value     | Use in the marks                              |
| ------ | --------- | --------------------------------------------- |
| Navy   | `#0E2A4D` | The mass of every motif                       |
| Bronze | `#BC8A45` | The ring and the accents inside a motif       |
| Paper  | `#FAF9F4` | The ground, skin, and lines cut into the navy |

## The frame

Everything is measured on a 240-unit square with its center at 120/120. One number sets the
rest: the ring width **W = 10**.

| Part       | Measure                                       | Rule                                                      |
| ---------- | --------------------------------------------- | --------------------------------------------------------- |
| Gold ring  | center line radius 112, width W               | bronze `#BC8A45`; drawn last, on top of everything        |
| Paper ring | radius 97 to 107, width W                     | stays empty; navy never touches gold                      |
| Window     | radius 97                                     | the motif lives inside it                                 |
| Top limit  | about y = 38, which is 1.5 W below the window | where the motif's mass ends at the top; see below         |
| Side limit | radius 92, which is W/2 inside                | parts of the motif that are not its base stay inside this |
| Base zone  | below y = 170                                 | here the motif may run to the window's edge and is cut    |

### The small version

Below 192 pixels a mark is shown in its small version, `mark-small.svg`: the same figure, pose,
and colors, redrawn with less detail. Hair is a few large shapes, garments lose their fold lines,
outlines are bolder, and the bronze parts are a little larger. The frame changes in one point:
**there is no paper ring.** The window reaches the gold ring (radius 107), and the motif fills it,
with its mass ending at about y = 28. At small sizes the empty ring would only make the motif
smaller.

## Placing a motif

1. **Stand it on its base.** A bust, a ground, a coastline: the base runs past the window's
   lower edge and is cut on it, as a figure stands on the ground line of an ancient coin.
2. **Size it from the base upward** until its mass reaches the top limit or its widest free
   part reaches the side limit, whichever comes first.
3. **Keep the rest free.** Head, flame, hand, or whatever the motif is about touches nothing
   and stays inside the side limit.
4. **Cut or clear, never almost.** A part either runs past the window and is cut, or keeps
   its distance. A part that nearly touches the window's edge is moved or redrawn.
5. **A cut stays open.** Where the window cuts a part, the part simply ends there, also when
   it is paper-colored like an arm. No contour is drawn along the window to close it.

### The top limit is judged by eye

The marks should end at the same height to the eye, not to the unit. What counts is where the
mass of a motif ends: a head, a crown of hair, a broad shape. That edge sits at about y = 38 and
does not rise above it as an area. A single narrow element, such as the tip of a flame, a curl,
or a trumpet, may rise above the limit, as long as it stays clear of the window's edge. A wide
motif that reaches the side limit first ends lower; Stentaro does, at y = 48.

## Drawing

- Navy `#0E2A4D` carries the mass. Paper `#FAF9F4` appears as lines cut out of it, never as
  an outline drawn around it.
- Bronze marks the one element the motif is about, such as a laurel, a flame, or a trumpet. A
  motif without such an element, like Terminaro's two figures, carries bronze in a few small
  fittings instead (clasps, a ribbon, bracelets).
- Flat shapes only: no gradients, shading, or texture.
- Cut-out lines are at least 2.5 units wide, so they stay open at 32 pixels.
- One main motif and at most one supporting plane such as ground or water.

## Versions

- **On paper:** as drawn.
- **On dark:** a paper disc of radius 117 lies under the mark; the motif is not inverted.
- **One color:** ring and motif in the same color; the paper ring keeps them apart.

## Making a mark from a drawing

The marks start as a drawn emblem (a raster image with its own ring).
[`tools/trace-mark.py`](tools/trace-mark.py) turns such an image into the three SVG versions:

1. It separates navy, bronze, and paper, fits the drawn ring, and drops it.
2. It smooths both shapes, removes specks and pinholes, and lets bronze run under the navy that
   borders it, so no paper shows between the two.
3. It traces the shapes with Potrace by default and sets them into the frame at the chosen scale.
   Set `HERMOGEN` to the Hermogen executable to trace separate antialiased masks with ImageMagick.
   [Apello](marks/apello/README.md#building-the-mark) uses this route for both sizes.

```sh
python3 tools/trace-mark.py drawing.png marks/<product> <Name> 0.96
```

The last number is the size relative to the drawing; a fifth and sixth move the motif right and
down in frame units. It needs Python with numpy, scipy, and Pillow, and the `potrace` and `npx`
commands for the default route. The full and compact drawings live beside each mark as
`drawing.webp` (Apello uses `drawing.png`) and `drawing-small.png`. A file given in
`CLEAN_EDIT` can change the color areas before tracing; Gramano uses one.

## History

The frame was worked out in November 2026 on the Palamedes head and the first Tereon mark, a
signal tower on a coast. With the
motif standing on the window and its top 1.5 W below the window's edge, both marks carry about
the same weight at the same size.

- The first Palamedes mark, a laureled head, predates the frame. It was moved onto the frame
  and later replaced by the writing youth, so that it follows the same grammar as the others.
- Earlier assets for Agoros and Terminaro predate the frame and were replaced by new marks.
  Agoros runs as Vorort in the German market. The earlier files remain in the git history.

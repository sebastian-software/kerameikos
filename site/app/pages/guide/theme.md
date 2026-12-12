---
title: "Using the theme"
description: "Install the package, import tokens, typeface, and building blocks, and set a part of a page in one scheme."
order: 12
editLink: false
lastUpdated: false
---

# Using the theme

The page frame and building blocks of the product sites are also React components with Vanilla
Extract styles, imported from `kerameikos/ui`. The
[README](https://github.com/sebastian-software/kerameikos#components) says how a product site uses
them and links their Storybook, which is published under `/storybook/` beside this site. This page describes the older classes and tokens of `theme.css`.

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
| `kerameikos/tailwind.css`   | The tokens as a Tailwind CSS 4 theme (`bg-paper`, `text-ink-2`, ...)        |
| `kerameikos/ardo.css`       | With the Ardo theme: headings at regular weight, without tighter spacing    |
| `kerameikos/brands/*`       | The Sebastian Software and Sebastian Consulting logos for a page's foot     |

The tokens follow the system's dark mode unless the page sets `class="light"` or
`data-theme="light"`, and `class="dark"` (as Ardo sets it) or `data-theme="dark"` forces dark.
Inside a page, `class="kr-light"` or `class="kr-dark"` sets one part in that scheme whatever
the page is in, and `kr-only-light` and `kr-only-dark` show an element in one scheme only.

## Building blocks

Each block of the [page style](/guide/layout/) is one class, colored and sized by the
tokens only. The [overview page](https://kerameikos.design/) is built from them, and the
[Components](/guide/components/) chapter shows each one live, with when to use it, its states,
and its HTML.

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

The tokens live in the front matter of [`DESIGN.md`](https://github.com/sebastian-software/kerameikos/blob/main/DESIGN.md) and the classes in
[`tools/components.css`](https://github.com/sebastian-software/kerameikos/blob/main/tools/components.css). After changing either, run
`python3 tools/build-theme.py`; CI fails while `theme/` is out of date. `npm ci && npm test`
runs the checks CI runs. After changing a mark,
run `NODE_PATH=$(npm root -g) node tools/build-icons.mjs <product>` to render its icons again;
a name it does not know stops it before anything is written.

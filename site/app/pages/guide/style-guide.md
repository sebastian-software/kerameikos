---
title: "Overview"
description: "What the family's style guide covers, the principles it decides by, and where each fact lives."
order: 1
editLink: false
lastUpdated: false
---

# The style guide

The products with ancient-Greek names (Palamedes, Tereon, Stentaro, Terminaro, Gramano, Curano,
Agoros, Naos, Hermogen, Talros, Cassia, and Diometra) share one identity: the marks, the lockups, the
typeface for their names, the palette, and the page style of their websites. This guide says
how to use them. Each chapter in the sidebar owns one part; this page sets the scope, the
principles, and where each fact lives.

**North star: "Inscription and ledger, opened up."** A page reads like a well-set inscription
above an editorial page that explains before it proves. Warm paper, navy ink, one bronze
accent, inscription-scale capitals for names and headlines, readable body text, hairline rules,
tabular numbers, and photographs of the craft in its own time. Confidence comes from clear
explanation and real evidence, not from visual loudness.

## Scope

The guide covers the family's public websites:

- each product's home page;
- each product's documentation, built with [Ardo](https://ardo-docs.dev/);
- kerameikos.design itself;
- a product's mark and name where it appears as a guest on another brand's page.

It does not cover each product's own interface, content, or artwork; those stay with the
product. On another brand's page, only the product's mark and name follow this guide.

**Schemes.** Light is the default scheme and dark is a supported scheme: the tokens follow the
system setting unless the page chooses one. How sections are colored is up to the
[color](/guide/color/) and [layout](/guide/layout/) chapters. In forced-colors mode a page must stay
usable, with text, focus, and actions visible in the system's colors; the shipped CSS has no
rules of its own for it yet and relies on the browser.

**Language.** Copy is written in US English. Layouts must hold text that grows in translation:
labels, actions, and navigation wrap rather than clip or overflow.

**Browsers.** The shipped CSS uses custom properties, `clamp()` and `min()`, grid, logical
properties, `:where()`, `:focus-visible`, and selector lists inside `:not()`. That sets the
baseline at Chrome and Edge 88, Firefox 85, and Safari 15.4. `text-wrap: balance` is an
enhancement; without it, headlines wrap as usual.

## Registers

The pages fall into three registers. They share palette, type, and rules, and differ in how
much they spend.

| Register | Surfaces                                       | Accent                                                          | Density                                                     | Photography                                                           |
| -------- | ---------------------------------------------- | --------------------------------------------------------------- | ----------------------------------------------------------- | --------------------------------------------------------------------- |
| Persuade | Product home pages, the kerameikos.design home | One bronze accent per view: the main action or the kicker       | Full-width bands, display headlines, short ledes, few words | A hero background at the edges; editorial photographs beside the text |
| Read     | Documentation, this guide                      | Links, focus, and the current item in the sidebar               | Body text at reading measure, inside Ardo's shell           | None so far; specimens, code, and diagrams explain                    |
| Show     | Mark pages, galleries                          | Bronze stays in the marks; the interface keeps its accent quiet | One subject per view, with room around it                   | A hero background behind the mark; galleries of editorial photographs |

## Principles

Each principle gives something up for something else, and each rules out a real choice. The
page direction for product home pages (chapter colors beyond paper, parchment, and mist, and
how photography and color chapters combine) is being worked out in drafts and will be recorded
here once chosen.

1. **The figure carries the brand, so the page stays quiet around it.** One mark and one bronze
   accent per view. A site links to the family once, in its header. This rules out a row of
   sibling marks, a second accent color, and a gradient hero.
2. **Show the work before claiming it.** Real product output and measured numbers beat
   adjectives and illustration. This rules out "blazingly fast" without a measurement beside it,
   and a drawing where a screenshot of the product would do.
3. **Structure comes from rules and proximity, not boxes.** Hairlines mark the structural
   joins; frames are for examples and genuinely contained tools. A heading stays close to what
   it explains, and the larger distance marks a change of subject. This rules out cards with
   shadows around every feature and a heading that floats halfway between two sections.
4. **Photographs show the craft in its own time and material; they never stand in for product
   evidence.** A workshop scene can open a chapter, but it does not prove a claim. This rules
   out a photograph beside a performance claim in place of the measurement, and stock pictures
   of people at laptops.

## Who owns what

Each fact has one owner. Link to it rather than copying it.

| What                                       | Owner                                                                                                                             |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| Exact values: colors, type scale, measures | The front matter of `DESIGN.md`, generated into `theme/` by `tools/build-theme.py`                                                |
| Building blocks                            | `tools/components.css` (as `theme/components.css`) and the React components in `react/`                                           |
| The marks and how they are made            | `marks/`, the [frame rule](/guide/frame/), and the [README](https://github.com/sebastian-software/kerameikos/blob/main/README.md) |
| Photographs and their generation records   | `marks/<product>/`, `site/app/assets/homepage/`, and `storybook/design/`                                                          |
| Usage rules and specimens                  | These guide pages                                                                                                                 |
| The short contract for coding agents       | `DESIGN.md`                                                                                                                       |

Ground truth is the shipped work: [palamedes.dev](https://palamedes.dev) (its
[ADR-011](https://github.com/sebastian-software/palamedes/blob/main/adr/011-editorial-visual-brand-system.md)
and `site/app/ardo-theme.ts`), the Tereon homepage (`site/app/theme.ts`), which adds the dark
variant, and kerameikos.design. Where the guide and a shipped site disagree, the difference is
a finding to settle, not a second rule.

## Shipped and proposed

Chapters label their patterns with one of two words:

- **Shipped:** in use on kerameikos.design or on a product's site.
- **Proposed:** documented here, but not yet in use on any of them.

A proposed pattern becomes shipped when a page uses it; until then, treat it as a suggestion
to try, not a rule to follow.

## Start here

To build a product's home page:

1. Install the package and its imports with [Using the theme](/guide/theme/).
2. Set the product's mark and name with [Marks and lockups](/guide/marks-and-lockups/).
3. Build the page with the chapters in the sidebar, from [color](/guide/color/) to
   accessibility, in their order.

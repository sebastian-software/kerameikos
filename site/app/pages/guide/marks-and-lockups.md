---
title: "Marks and lockups"
description: "The mark files and which to use where, clear space and sizes, the lockup, the product name, and a product's marks on other brands' pages."
order: 2
editLink: false
lastUpdated: false
---

# Marks and lockups

## The marks

Every product has a mark: a figure from the Greek world doing something that stands for what
the product does, drawn like a figure on a coin or vase, in navy on paper with bronze accents,
inside one shared ring. The frame rule, the members, and the reasons behind each mark are in
[the frame](/guide/frame/); each product's page under [the marks](/marks/) records its idea and
its history.

| File                 | Use                                                                                |
| -------------------- | ---------------------------------------------------------------------------------- |
| `mark.svg`           | On paper or any light surface, transparent background                              |
| `mark-on-dark.svg`   | On dark surfaces, with a paper disc under the mark; the motif is never inverted    |
| `mark-mono.svg`      | Where only one color is possible: embossing, stamps, single-color print            |
| `mark-small.svg`     | Below 192 pixels: favicons, app icons, avatars; also `-on-dark` and `-mono`        |
| `lockup.svg`         | Mark and name side by side, on light surfaces                                      |
| `lockup-on-dark.svg` | Mark and name side by side, on dark surfaces                                       |
| `icons/`             | `favicon.ico`, `apple-touch-icon.png`, and the manifest icons, from the small mark |
| `png/`               | The full mark and the lockups as PNG, for tools that do not take SVG               |

Every product has a brand package on the
[overview page](https://kerameikos.design/): a zip with all of these
files, the typeface, and a short guide with the HTML for a site's head.

**Icons** use the small mark at every file size, because they are seen at icon size: the
favicon and the manifest icons with the paper disc, since tabs and launchers can be light or
dark; the touch icon as the small mark on an opaque paper square with room around it, since the
system rounds its corners.

- **Clear space:** at least half the mark's height on every side, free of text and edges.
- **Which version at which size:** the full mark from 192 pixels up; below that the small
  version, which keeps the figure and pose with less detail and without the paper ring inside
  the gold ring. The small version works down to 32 pixels; favicons at 16 pixels use it too.
- **Minimum size:** 24 pixels for a mark alone, 20 pixels mark height in a lockup, except for
  favicons.
- **On dark surfaces** use the mark's dark version, with its paper disc.
- **Never** recolor a mark, put it on a photograph without the paper disc, stretch it, rotate
  it, add an outline or shadow, or crop the ring.

## Lockup and product name

The product name is always set in **Cinzel Hellenic**, uppercase, letter-spaced at 0.16 em, at
regular weight. Cinzel Hellenic is Cinzel with a restrained Greek tint (an A without crossbar,
among others); it ships here as `CinzelHellenic-Regular.ttf` and `.woff2` under the SIL Open
Font License (`OFL.txt`).

The lockup sets the mark to the left of the name. **The mark in a lockup is always the small
version** (`mark-small.svg`): beside a name the mark is shown at header or button size, where
the full mark's detail blurs.

- The name's font size is 0.625 of the mark's height, so the capitals sit centered on the mark.
- The gap between mark and name is 0.35 of the mark's height.
- In a web header that is a 2 rem mark, a 1.25 rem name, and a 0.7 rem gap.
- On dark surfaces the mark uses its paper disc (`mark-small-on-dark.svg`) and the name is set
  in paper color.

`tools/build-lockups.py` builds both lockups for every product from the small mark and the font, with
the name converted to outlines. Use these files wherever the font cannot be loaded, such as in
emails, slides, and documents; on websites, set the name as live text in the font so that it
stays accessible.

A product name inside running text is written normally ("Palamedes"), never in capitals and
never in the display face.

## On other brands' pages

Where a product appears on a page that belongs to another brand, such as the Sebastian Software
website, a partner's site, or a conference page, it is a guest:

- It brings its mark and its name, unchanged: the small mark beside the name or the lockup,
  never recolored, restyled, or redrawn to match the host.
- Everything else on the page stays the host's: illustrations, photographs, colors, and type.
  The host's illustrations may show the product's use in the host's own style; they are not
  redrawn in the vase style, and the vase style is not used for the host's artwork.
- The full mark is the product's own showpiece. On a host page it stays small, where it marks
  the product rather than illustrating the page.

The same holds the other way round: a product's site shows the Sebastian Software and Sebastian
Consulting logos unchanged, on a light ground, in its footer.

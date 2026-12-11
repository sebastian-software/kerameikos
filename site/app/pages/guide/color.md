---
title: "Color"
description: "The two bronzes, the color tokens light and dark, where each goes, and where they live as code."
order: 4
editLink: false
lastUpdated: false
---

# Color

The palette has two bronzes, and the difference matters:

- **Mark bronze `#bc8a45`** is the bronze of the marks and of large graphic elements. On paper it
  reaches only 2.9:1 contrast, so it never carries text or thin lines on its own.
- **Accent bronze `#866026`** is the bronze of interfaces: links, primary actions, focus rings,
  the kicker above a headline. It holds 5.4:1 on paper and 5.7:1 under white text.

| Token                | Light                | Dark                 | Use                                                       |
| -------------------- | -------------------- | -------------------- | --------------------------------------------------------- |
| `paper`              | `#faf9f4`            | `#0c1724`            | The ground of every page                                  |
| `parchment`          | `#f3efe3`            | `#111e2e`            | Alternate bands, sidebars, the footer                     |
| `mist`               | `#e8edf2`            | `#15263a`            | A cool band for contrast with parchment; tracks of charts |
| `ink`                | `#0e2a4d`            | `#ece6d6`            | Text and headings (13.7:1 on paper)                       |
| `ink-2`              | `#3f5471`            | `#bcc4cf`            | Ledes and secondary text (7.3:1)                          |
| `ink-3`              | `#526176`            | `#a3afbe`            | Captions, labels, metadata (5.5:1 on parchment)           |
| `hair`, `hair-2`     | `#ddd6c6`, `#e8e2d3` | `#2a3d55`, `#223349` | Rules and borders; they divide, they never box            |
| `listing`            | `#fdfcf8`            | `#0f1c2b`            | The ground of code listings: printed, not a dark editor   |
| `accent`, `accent-2` | `#866026`, `#6f4f1e` | `#d2a660`, `#e2bd80` | Interaction and emphasis, and its hover state             |
| `accent-wash`        | `#f4ecda`            | `#2a2416`            | A selected row, a highlighted line                        |
| `on-accent`          | `#ffffff`            | `#0c1724`            | Text on a bronze action                                   |

These tokens exist as code in `theme/`: `tokens.css` as `--kr-*` custom properties, `ardo.js` as
the Ardo theme with the names Ardo uses (`paper` is `bg`, `accent` is `brand`, `listing` is
`codeBg`), `tailwind.css` as a Tailwind theme, and `tokens.json`. They are generated from the
front matter of `DESIGN.md` by `tools/build-theme.py`; change a color there, never in `theme/`.
The type scale and the measures of the front matter are tokens in the same way
(`--kr-text-headline`, `--kr-tracking-wordmark`, `--kr-measure-lede`).

A part of a page can stand in the other scheme: `class="kr-dark"` sets a band in the night
palette on a light page, and `class="kr-light"` keeps a surface light on a dark one, as the
ground under the company logos must be.

- Use one bronze accent per view, on the thing that matters.
- Never use mark bronze for text or thin lines on paper.
- A product's stylesheet adds no second palette; new colors become tokens first.

Terminal green and amber are reserved for real CLI output. No gradients, no glow, no purple.

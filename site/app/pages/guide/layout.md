---
title: "Layout"
description: "Bands, hairlines, the documentation shell, and the building blocks; the floating header and the page's left edge; shape, elevation, and motion."
order: 6
editLink: false
lastUpdated: false
---

# Layout

- Pages are built from full-width **bands** that alternate paper, parchment, and mist,
  separated by one-pixel rules. Content inside a band is centered at a readable measure.
- **Hairlines, not boxes:** structure comes from rules and a framed grid with one-pixel gaps.
  Cards with shadows are not part of the style.
- The documentation framework (Ardo) owns the shell: sidebar, outline, gutters, breakpoints,
  and focus. Products theme it through its public options and do not restyle its internals. Its
  unthemed look never bleeds into the brand surface. The header is the family's floating island,
  described below.
- A site links to the family once, in its header, rather than listing sibling products.
- These blocks exist as classes in `theme/components.css` (`kr-band`, `kr-band-header`,
  `kr-grid`, `kr-rail`, `kr-action`, and the rest) and as React components in `react/`. A
  product's site uses them instead of writing its own; a block that is missing is added there.
  [Using the theme](/guide/theme/) lists them.

## The header and the page edge

**Shipped** on [palamedes.dev](https://palamedes.dev). Every product site on this theme follows
it.

### A floating island

The header floats over the page as one island of lightened paper, fixed at the top while the
reader scrolls. It is as wide as the page column, sits 0.7 rem below the top edge, and has
`radius.plate` corners. The paper is translucent, `rgba(251, 248, 241, 0.7)` under
`backdrop-filter: blur(18px) saturate(1.3)`, with a light inner edge, a hairline outline, and a
soft drop shadow. A reader who asks for less transparency (`prefers-reduced-transparency`) gets
solid paper without blur.

`Header` from `kerameikos/ui` draws it; a site does not rebuild it:

```tsx
import { Header, Lockup } from "kerameikos/ui";
import mark from "kerameikos/marks/palamedes/mark-small-on-dark.svg";

<Header
  island="compact"
  lockup={<Lockup size="footer" name="Palamedes" emblem={mark} href="/" />}
  links={links}
  navLabel="Palamedes"
>
  {/* optional: the site's own controls, such as a documentation search */}
</Header>;
```

### Compact and bold

| Island    | Where                        | Mark                                 | Bar                      |
| --------- | ---------------------------- | ------------------------------------ | ------------------------ |
| `compact` | Every page but the home page | The small mark, `mark-small-on-dark` | 3.5 rem                  |
| `bold`    | A product's home page only   | The medallion, `mark-on-dark`        | 5 rem, 4.2 rem on phones |

The bold island shrinks to the compact one over the first 80 pixels of scrolling. It follows the
scroll position, not a timer, so scrolling back up grows it along the same path, and a page
reloaded halfway down shows the size that belongs there. Under `prefers-reduced-motion` it
switches between the two sizes at the halfway point.

### Room below the header

The island takes no room of its own. A page keeps `layout.islandRoom` (5.3 rem) clear above
itself, or `layout.islandRoomBold` under the bold island (7.7 rem, 6.1 rem on phones). On a site
built with Ardo that length is Ardo's `layout.headerHeight`, so its sticky rails stay clear too.

Below that room the page's first line of ink, an eyebrow or a carved title, starts at least one
display line further down: about 95 to 135 pixels below the island's bottom edge on wide
screens. It never sits flush under the island.

### One left edge

- Text, section and stop labels, and titles start on the line where the header's logo starts:
  `layout.inset`. It is measured in a size container as wide as the page column, as the island
  measures it, so both meet on one line at every width.
- Nothing hangs further left than the island.
- A margin column, with labels hanging into it, exists only where something runs in it, such as
  the animated thread on a product's home page. Without the thread there is no margin column.
- On phones the text keeps `layout.edge` on both sides, with no extra indent.

### Glass, and only this glass

The island is the family's one translucent surface: a restrained, paper-toned sheet that keeps
the page readable beneath the header. The rest of the style keeps its paper opaque: no
decorative glass panels, no glass cards, no colored glows or tinted blur, and no second floating
bar.

## Shape, elevation, and motion

- Marketing actions are square, bronze, and flat: no radius, no shadow.
- Elevation is reserved for small badges, such as integration logos, with a fine border and a
  subtle shadow.
- Motion is optional and small; under `prefers-reduced-motion` it is off. Scroll reveals and
  ornamental meanders are not part of the style. Motion tied to the scroll position, such as
  the bold island shrinking, follows the reader's hand and never runs on a timer.
- Generic SaaS looks are not part of the style: gradient heroes, glassmorphism (the header's
  paper island is the one exception, above), rounded cards with drop shadows, dark mode with
  glow.

---
title: "Layout"
description: "Bands, hairlines, the documentation shell, and the building blocks; shape, elevation, and motion."
order: 6
editLink: false
lastUpdated: false
---

# Layout

- Pages are built from full-width **bands** that alternate paper, parchment, and mist,
  separated by one-pixel rules. Content inside a band is centered at a readable measure.
- **Hairlines, not boxes:** structure comes from rules and a framed grid with one-pixel gaps.
  Cards with shadows are not part of the style.
- The documentation framework (Ardo) owns the shell: header, sidebar, outline, gutters,
  breakpoints, and focus. Products theme it through its public options and do not restyle its
  internals. Its unthemed look never bleeds into the brand surface.
- A site links to the family once, in its header, rather than listing sibling products.
- These blocks exist as classes in `theme/components.css` (`kr-band`, `kr-band-header`,
  `kr-grid`, `kr-rail`, `kr-action`, and the rest) and as React components in `react/`. A
  product's site uses them instead of writing its own; a block that is missing is added there.
  [Using the theme](/guide/theme/) lists them.

## Shape, elevation, and motion

- Marketing actions are square, bronze, and flat: no radius, no shadow.
- Elevation is reserved for small badges, such as integration logos, with a fine border and a
  subtle shadow.
- Motion is optional and small; under `prefers-reduced-motion` it is off. Scroll reveals and
  ornamental meanders are not part of the style.
- Generic SaaS looks are not part of the style: gradient heroes, glassmorphism, rounded cards
  with drop shadows, dark mode with glow.

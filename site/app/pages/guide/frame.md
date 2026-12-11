---
title: "The frame"
description: "The ring every mark shares, how a motif is placed in it, and how a mark is made from a drawing."
order: 3
editLink: false
lastUpdated: false
---

# The frame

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
[`tools/trace-mark.py`](https://github.com/sebastian-software/kerameikos/blob/main/tools/trace-mark.py) turns such an image into the three SVG versions:

1. It separates navy, bronze, and paper, fits the drawn ring, and drops it.
2. It smooths both shapes, removes specks and pinholes, and lets bronze run under the navy that
   borders it, so no paper shows between the two.
3. It traces the shapes with potrace into few, smooth curves and sets them into the frame,
   scaled relative to the drawn ring.

```sh
python3 tools/trace-mark.py drawing.png marks/<product> <Name> 0.96
```

The last number is the size relative to the drawing; a fifth and sixth move the motif right and
down in frame units. It needs Python with numpy, scipy, and Pillow, and the `potrace` and `npx`
commands. The drawing a mark was traced from lies beside it as `drawing.webp`. A file given in
`CLEAN_EDIT` can change the color areas before tracing; Gramano uses one.

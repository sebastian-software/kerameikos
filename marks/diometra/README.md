# Diometra

**Product** · [Diometra](https://diometra.dev) measures spacing, text wrapping and keyboard navigation on a rendered web page.

## The idea

A geometer holds a plumb line beside a doorway. Her eyes follow the cord down
to the stone. The weight gives her a vertical reference, so she can see how far
the edge of the doorway drifts from it. Diometra gives a developer that same
point of comparison when two elements look slightly out of line.

Diometra is a coined name. The geometer and the relief are imagined.

## The mark

The bronze cord hangs straight down from the raised hand. Her other hand rests
on the sill. Keep a sliver of paper between the tip and the stone. The navy
waves of hair, held back with a narrow ribbon, balance the open space around
the weight. A bronze pin at the shoulder echoes the earring.

## What was tried and dropped

- The first drawing used dividers. Hermogen already uses them to draw an arc.
  The single hanging line makes Diometra recognizable beside him.
- A fold of fabric sweeping forward from the waist made the silhouette hard
  to read. The chiton now falls vertically behind the resting forearm.
- A high knot was too close to Cassia’s silhouette. The loose waves also give
  the crown more room under the ring.

## Placement

The full drawing starts at y = 46.3 and leaves a constant band of paper between
the 97-unit window and the gold ring. In the compact drawing the garment meets
the 107-unit rim. The cord and the outlines are heavier so they survive at 32 px.

```sh
CLEAN_SIGMA=0.85 CLEAN_TOL=1.2 python3 tools/trace-mark.py marks/diometra/drawing.webp marks/diometra Diometra 0.935 1 0
CLEAN_SMALL=1 python3 tools/trace-mark.py marks/diometra/drawing-small.png marks/diometra Diometra 1.055 2 -4
```

[Drawing prompts](prompts.md) · [Photo briefs](../../storybook/design/PHOTO_BRIEFS.md#diometra)

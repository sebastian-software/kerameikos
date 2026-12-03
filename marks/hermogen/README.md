# Hermogen

**Product:** a native pixel-to-vector engine that reconstructs flat-color marks, icons, and
typography into clean, editable geometric SVGs.

## The idea

The name derives from **Hermogenes of Priene** (c. 200 BC), the Hellenistic architectural
theorist admired by Vitruvius for systematizing ground plans and simplifying classical temple
proportions. His best-known innovation, the *pseudodipteros*, omitted an entire redundant inner
row of columns to achieve the same spatial clarity with fewer structural elements.

That principle mirrors what the product does: turning dense raster pixels into the fewest exact
geometric primitives, centerline strokes, and clean arcs needed to reproduce a mark faithfully.
The mark shows a young, sharp-eyed Greek architect actively drafting an ordered colonnade plan on
an inclined lectern with dividers and a straightedge.

## The mark

A clean-shaven young Greek architect in profile facing right, seated at a steeply inclined
drafting lectern. With one hand he presses a straightedge ruler (*kanōn*) flat along the plan's
baseline; with the other he turns an open pair of dividers (*circinus*) planted on the symmetry
axes, sweeping a circular construction arc across the colonnade floor plan.

- **Navy:** his tousled hair, draped cloak, drafting lectern, and the fine lines of the colonnade
  plan.
- **Paper color:** face, neck, arms, hands, and the bright drawing surface of the lectern.
- **Bronze:** the divider compass, the straightedge ruler, the newly struck construction arc, and
  his shoulder clasp.

Three decisions should survive any redrawing:

- **He is actively constructing, not merely holding tools.** Earlier versions showing an architect
  holding dividers and a ruler upright in midair read as a static pose rather than craft in
  action.
- **A young, clean-shaven visionary — distinct from Naos.** A bearded builder leaning over a flat
  horizontal table shared Naos's silhouette; an upright seated youth with windswept hair (no
  beard, no laurel wreath, no headband, no ponytail) keeps Hermogen unmistakable across all nine
  marks.
- **Diagonal bright drafting lectern on the right.** The inclined paper drawing surface contrasts
  with Naos's horizontal dark masonry wall and carries both architectural heritage (ordered column
  grid) and geometric precision (dividers + straightedge + circular arc).

## What was tried and dropped

- **A bearded elder leaning over a horizontal stone drafting slab with dividers:** strong compass
  metaphor, but posture and bearded silhouette were far too close to Naos at both full and small
  sizes.
- **A female geometer holding a bronze *libella* (A-frame level) above masonry:** bold small-size
  bronze silhouette, but the masonry base overlapped Naos and the A-frame read more like leveling
  or a capital "A" than curves and geometry.
- **An upright architect holding a *pinax* floor-plan tablet with a stylus:** clean silhouette,
  but lacked the unmistakable geometric curve-construction action of dividers.
- **An elder balding philosopher holding dividers and a straightedge upright in midair:** distinct
  silhouette from Naos, but static (holding rather than drafting) and the older balding figure
  signaled antiquity rather than a modern engineering tool.

## Placement

- **Full mark (`mark.svg`):** generated with `gemini-3.1-flash-image` (`drawing.webp`), traced at
  `CLEAN_SIGMA=1.0`, scaled to 97% (`dx = -3`, `dy = 0`) so his head aligns cleanly with the rest
  of the family (`top y = 41.0`), with `trace-edit.py` extending the two vertical lectern support
  legs cleanly into the `r = 97` window clip so they end flush rather than stopping short of the
  paper ring.
- **Small version (`mark-small.svg`):** redrawn for 32–64 px (`drawing-small.png`) with chunky
  hair, reduced garment folds, simplified blank drafting board carrying only the bold bronze arc,
  and bolder compass and straightedge. Traced with `CLEAN_SMALL=1` (`CLEAN_SIGMA=1.2`), scaled to
  118% (`dx = -1`, `dy = 3`, `top y = 36.5`) so the figure fills the `r = 107` window and meets
  the bronze ring flush on the left, bottom, and right without any inner paper margin.

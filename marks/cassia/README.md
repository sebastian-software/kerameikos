# Cassia

**Product:** a zero-runtime CSS-in-TypeScript styling engine that extracts typed style definitions
into static stylesheets at build time.

## The idea

The name comes from the ancient Greek _kasía_ (κασία), a prized aromatic spice and essence used in
royal oils and fragrances in antiquity. It echoes the idea of extracting pure, refined styling
without runtime weight.

What the product gives its users is finished style applied cleanly onto plain structure. In the
spirit of the Kerameikos itself—Athens' potters' and vase-painters' quarter—the mark shows a
classical vase painter adorning a dark amphora with a bronze decorative band, turning bare form
into polished craft.

## The mark

A graceful young Greek woman as a half-figure in profile facing right, cut by the circle at the
waist. Her wavy hair is swept up into a high classical chignon held by bronze hair bands, and she
wears a draped chiton fastened with a bronze shoulder clasp. She cradles a tall classical amphora
from behind with her left hand while her right hand draws a slender brush across its body to paint
a crisp horizontal band in bronze.

- **Navy:** her hair, draped chiton, and the amphora.
- **Paper color:** face, neck, arms, hands, and the fine fold and highlight lines cut into the
  navy.
- **Bronze:** the decorative band on the amphora, the slender brush, her hair bands, and her
  shoulder clasp.

Three decisions should survive any redrawing:

- **She is actively painting the band, not merely holding a finished vessel.** The brush touches
  the horizontal bronze band mid-stroke so the scene reads as styling in action.
- **High sculpted chignon with bronze bands—distinct from Gramano and Agoros.** Gramano shows Clio
  with a restrained low bun, bowed over a scroll; Agoros shows a full-length market woman with open
  hair. The poised upright profile, high chignon, and upright amphora keep Cassia distinct across
  the family.
- **The garment carries the circular cut; the amphora stays free.** Her draped chiton runs cleanly
  to the lower edge of the window while the amphora sits clearly above the paper ring in her hand.

## What was tried and dropped

- **An essence master pouring a bronze drop from an alabastron into a phiale:** the strongest
  literal bridge to _kasía_ and zero-runtime extraction, with an elegant diagonal composition, but
  a vessel pouring drops into a bowl risked reading as perfumery, cosmetics, or an apothecary
  rather than a styling engine.
- **A master weaver drawing a bronze shuttle through an upright loom:** a strong craft metaphor
  (structure as warp, styles as a golden weft thread), but the many vertical warp threads and
  patterned border crowded easily at 32–64 pixels and pushed the frame close to the bronze ring.
- **Early vase-painter iterations with a visible far elbow and fingers inside the far handle:** a
  stray curved line from her far arm peeked out beneath her right forearm, and her left fingers
  wrapped awkwardly through the right handle loop. Refining her left hand to cradle the outer curve
  of the amphora and clearing the space beneath her forearm resolved both.

## Placement

- **Full mark (`mark.svg`):** traced from `drawing.webp` at `CLEAN_SIGMA=1.0`, scaled to 98.5%
  (`dx = -1.5`, `dy = 3.5`) so the crown of her hair aligns with the family's top limit
  (`top y = 38.9`), her upper silhouette stays clear of the paper ring (`r = 96.5`), and her chiton
  base is cleanly cut at the `r = 97` window (`all r = 97.3`).
- **Small version (`mark-small.svg`):** redrawn for 32–64 px (`drawing-small.png`) with chunky
  hair masses, bold outlines, simplified garment folds, and slightly heavier bronze accents. Traced
  with `CLEAN_SMALL=1` (`CLEAN_SIGMA=1.2`), using [`trace-edit-small.py`](trace-edit-small.py) to
  remove a stray elbow curve between her right forearm and the amphora, scaled to 106% (`dx = 0`,
  `dy = 7`) so her hair and hands stay clear of the bronze ring (`upper r = 106.1 < 107`,
  `top y = 34.2`) while her garment base meets the `r = 107` bronze ring flush (`all r = 111.3`).

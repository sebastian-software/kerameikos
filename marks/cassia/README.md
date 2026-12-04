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
wears a draped chiton fastened with a bronze shoulder clasp. Her far left forearm extends forward
from behind her torso so her left hand cradles the lower body of a complete classical amphora above
its flared foot, while her near right arm bends cleanly in front to paint a crisp horizontal bronze
band across the vessel with a slender brush.

- **Navy:** her hair, draped chiton, and the amphora.
- **Paper color:** face, neck, arms, hands, and the fine fold and highlight lines cut into the
  navy.
- **Bronze:** the decorative band on the amphora, the slender brush, her hair bands, and her
  shoulder clasp—each sitting flush against navy with no paper halo.

Four decisions should survive any redrawing:

- **She is actively painting the band, not merely holding a finished vessel.** The brush touches
  the horizontal bronze band mid-stroke so the scene reads as styling in action.
- **Complete, lifted amphora with an intact flared foot.** The vessel is held cleanly above the
  paper ring and never truncated at the bottom edge.
- **Both arms read clearly in profile.** Like Gramano, her far forearm is clearly visible behind
  her near arm and connects naturally into the hand cradling the amphora.
- **High sculpted chignon with bronze bands—distinct from Gramano and Agoros.** Gramano shows Clio
  with a restrained low bun, bowed over a scroll; Agoros shows a full-length market woman with open
  hair. The poised upright profile, high chignon, and lifted amphora keep Cassia distinct across
  the family.

## What was tried and dropped

- **An essence master pouring a bronze drop from an alabastron into a phiale:** the strongest
  literal bridge to _kasía_ and zero-runtime extraction, with an elegant diagonal composition, but
  a vessel pouring drops into a bowl risked reading as perfumery, cosmetics, or an apothecary
  rather than a styling engine.
- **A master weaver drawing a bronze shuttle through an upright loom:** a strong craft metaphor
  (structure as warp, styles as a golden weft thread), but the many vertical warp threads and
  patterned border crowded easily at 32–64 pixels and pushed the frame close to the bronze ring.
- **An earlier vase-painter version with a taller, footless amphora and a hidden left arm:** the
  tapered bottom of the vase looked accidentally cut off, her left hand appeared on the far side of
  the amphora without a visible arm connecting to it, and anti-aliased boundary pixels left a thin
  paper halo around bronze accents. Switching to a lifted amphora with an intact flared foot
  cradled by a clearly visible far forearm—plus closing the navy/bronze seam in
  [`trace-edit.py`](trace-edit.py)—resolved all three.

## Placement

- **Full mark (`mark.svg`):** traced from `drawing.webp` at `CLEAN_SIGMA=1.0` with
  [`trace-edit.py`](trace-edit.py) closing anti-aliased bronze/navy transition pixels, scaled to
  99% (`dx = -1`, `dy = 3`) so the crown of her hair aligns with the family's top limit
  (`top y = 39.0`), her upper silhouette stays clear of the paper ring (`r = 95.8`), and her chiton
  base is cleanly cut at the `r = 97` window (`all r = 97.3`).
- **Small version (`mark-small.svg`):** redrawn for 32–64 px (`drawing-small.png`) with chunky
  hair masses, bold unbroken outlines, simplified garment folds, intact amphora foot, and slightly
  heavier bronze accents sitting flush on navy. Traced with `CLEAN_SMALL=1` (`CLEAN_SIGMA=1.2`) and
  [`trace-edit.py`](trace-edit.py), scaled to 107% (`dx = 0`, `dy = 6`) so her hair, hands, and
  amphora stay clear of the bronze ring (`upper r = 105.0 < 107`, `top y = 34.8`) while her garment
  base meets the `r = 107` bronze ring flush (`all r = 110.0`).

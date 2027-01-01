# Apello

Apello restores faded and damaged family photographs. Its name recalls
the painter Apelles. [Pliny, Natural History 35.97](https://attalus.org/pliny/hn35a.html)
describes the thin varnish he applied to finished paintings. The mark imagines an artisan
polishing a bronze portrait. The cloth still touches the cheek while dark
patina covers the back of the head.

## The artisan

The [full mark](mark.svg) follows the [detailed drawing](drawing.png).
Swept hair and a bronze fillet distinguish the artisan from the curly-haired
builder of Naos. His clipped beard and lowered gaze distinguish him from
Stentaro’s herald.

Below 192 px, use the [compact mark](mark-small.svg). The
[small drawing](drawing-small.png) uses solid shapes for the beard, hair
and tunic, a single bronze band and a larger cameo silhouette. The torso
reaches the ring.

## Building the mark

Both drawings were traced with Hermogen at commit `75c1bd39`. The unprocessed
images triggered its gradient checks. The tracer separates the inks, cleans
the seam at the bronze edge and downsamples each mask from 2048 to 1024 px
with ImageMagick. Antialiasing gives Hermogen a smoother contour to fit.
The single-ink versions leave the bronze areas open so the portrait stays
visible against the plaque.

Run from the Kerameikos root with Hermogen on the path, ImageMagick,
NumPy, Pillow, SciPy and SVGO 4. Set `SVGO` to a local binary to skip npx.

```sh
(
  export HERMOGEN=hermogen CLEAN_SIGMA=1.6 CLEAN_MONO_CUTOUT=1
  export CLEAN_EDIT=marks/apello/trace-edit.py
  CLEAN_ARCS=60:81,106:175 python3 tools/trace-mark.py marks/apello/drawing.png marks/apello Apello 1 0 2
  CLEAN_SMALL=1 python3 tools/trace-mark.py marks/apello/drawing-small.png marks/apello Apello 1 0 2
)
```

The two arcs close the forearms along the full mark’s circular window.
Regenerate the [lockups](../../tools/build-lockups.py) and then the
[icons and PNGs](../../tools/build-icons.mjs) after tracing.

#!/bin/sh
# Produces the real material of the Hermogen drafts: inputs rendered from the family's own marks,
# and what the Hermogen command-line tool makes of them. Nothing is edited by hand afterwards.
#
#   HERMOGEN_BIN  path to a release build of the CLI (cargo build --release -p hermogen-cli,
#                 with CARGO_TARGET_DIR outside the Hermogen repository)
#   MARKS_DIR     the marks/ folder of Kerameikos on main (git archive main marks | tar -x)
#   OUT           target folder (shared/data of the drafts)
#   BILLING_PROBE path to the built billing-probe (see build/billing-probe); it prints the node
#                 count the billing module charges, which the CLI's own statistics do not show
#
# Needs rsvg-convert (librsvg) and python3.
set -eu
: "${HERMOGEN_BIN:?}" "${MARKS_DIR:?}" "${OUT:?}" "${BILLING_PROBE:?}"
mkdir -p "$OUT"
for m in hermogen palamedes naos stentaro tereon terminaro gramano curano agoros talros; do
  rsvg-convert -w 128 -h 128 -b white "$MARKS_DIR/$m/mark-small.svg" -o "$OUT/$m-128.png"
  "$HERMOGEN_BIN" vectorize "$OUT/$m-128.png" -o "$OUT/$m-128.svg" --json-stats > "$OUT/$m-128.json"
  "$BILLING_PROBE" "$OUT/$m-128.png" > "$OUT/$m-128.billing.json"
done
# The opening example again with the per-stage trace, for the palette and the stage timings.
"$HERMOGEN_BIN" vectorize "$OUT/hermogen-128.png" -o "$OUT/.check.svg" --debug-dir "$OUT/.trace" > /dev/null
cmp "$OUT/.check.svg" "$OUT/hermogen-128.svg"   # the engine is deterministic: same bytes twice
cp "$OUT/.trace/02_palette_03_palette.json" "$OUT/hermogen-128.palette.json"
rm -rf "$OUT/.trace" "$OUT/.check.svg"
# Plates for the "Closer" direction: the same window of the input and of the result at five
# magnifications, for readers without JavaScript or with reduced motion. The raster plates are crops
# of the input enlarged without smoothing; the vector plates are the result with another viewBox.
mkdir -p "$OUT/zoom"
plate() {  # name  x  y  size(px, integer >= 1)  viewBox
  magick "$OUT/hermogen-128.png" -crop "$4x$4+$2+$3" +repage -filter point -resize 480x480 "$OUT/zoom/px-$1.png"
  sed -e "s|width=\"128\" height=\"128\" viewBox=\"0 0 128 128\"|viewBox=\"$5\"|" "$OUT/hermogen-128.svg" > "$OUT/zoom/vec-$1.svg"
}
plate 1   0  0  128 "0 0 128 128"
plate 8   23 53 16  "23 53 16 16"
plate 16  27 57 8   "27 57 8 8"
plate 128 31 57 1   "31 57 1 1"
plate 512 31 57 1   "31.225 57.545 0.25 0.25"
python3 "$(dirname "$0")/pack-data.py" "$OUT"

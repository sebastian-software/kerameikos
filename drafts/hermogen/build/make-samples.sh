#!/bin/sh
# Round 2: the sample marks drawn for the page (samples/src/*.svg) become raster files, and the
# Hermogen engine makes of them what it makes. Nothing is edited afterwards.
#
#   HERMOGEN_BIN   release build of the CLI (built with CARGO_TARGET_DIR outside the Hermogen repository)
#   BILLING_PROBE  the built billing probe (build/billing-probe)
#
# Needs rsvg-convert (librsvg), ImageMagick and python3.
set -eu
: "${HERMOGEN_BIN:?}" "${BILLING_PROBE:?}"
HERE=$(cd "$(dirname "$0")" && pwd); SRC="$HERE/../samples/src"; OUT="$HERE/../shared/data/samples"
mkdir -p "$OUT"
# id:size — the size each drawing is rasterised at before Hermogen sees it
for item in sun-sea:128 temple:128 owl:128 olive:128 ship:128 amphora:256 dividers:128 key:128 anchor:128 monogram:128; do
  id=${item%:*}; size=${item#*:}
  rsvg-convert -w "$size" -h "$size" "$SRC/$id.svg" -o "$OUT/$id.png"
  "$HERMOGEN_BIN" vectorize "$OUT/$id.png" -o "$OUT/$id.svg" > /dev/null
  "$BILLING_PROBE" "$OUT/$id.png" > "$OUT/$id.billing.json"
  magick "$OUT/$id.png" -format %c histogram:info:- > "$OUT/$id.hist.txt"
done
python3 "$HERE/pack-samples.py" "$OUT"
rm -f "$OUT"/*.hist.txt

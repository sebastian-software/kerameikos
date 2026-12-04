# Cassia: fold anti-aliased transition pixels along navy/bronze boundaries into the bronze mask
# so bronze sits directly flush under navy with no paper halo, without touching genuine cream paper.
seam = (
    (~navy)
    & (~accent)
    & (r < 215)
    & (b < 170)
    & ndimage.binary_dilation(accent, iterations=3 * S)
    & ndimage.binary_dilation(navy, iterations=3 * S)
)
accent |= seam

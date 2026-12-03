# Hermogen (small): extend the lower robe base and vertical lectern leg cleanly past the r=107
# clip boundary so the motif meets the bronze ring flush with no sliver gap at the bottom.
row_robe = navy[int(900 * S), :]
robe_cols = (xx >= 320 * S) & (xx <= 674 * S) & row_robe[np.newaxis, :]
navy |= robe_cols & (yy >= 900 * S) & (yy <= 995 * S)
leg = (xx >= 774 * S) & (xx <= 827 * S) & (yy >= 820 * S) & (yy <= 975 * S)
navy |= leg

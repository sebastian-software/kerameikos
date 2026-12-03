# Hermogen (full): extend the two vertical lectern support legs cleanly past the r=97
# window clip so they end flush on the frame instead of stopping short of the paper ring.
leg_l = (xx >= 780 * S) & (xx <= 799 * S) & (yy >= 760 * S) & (yy <= 940 * S)
leg_r = (xx >= 805 * S) & (xx <= 837 * S) & (yy >= 740 * S) & (yy <= 940 * S)
navy |= leg_l | leg_r

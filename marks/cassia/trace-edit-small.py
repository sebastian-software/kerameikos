# Cassia (small): remove the stray curved elbow segment bridging between her right forearm
# and the lower-left contour of the amphora.
x_arm = 622.0 - 0.52 * (yy / S - 700.0)
x_vase = 693.0 + 0.42 * (yy / S - 700.0)
stray = (yy >= 700 * S) & (yy <= 736 * S) & (xx >= (x_arm + 1.5) * S) & (xx <= x_vase * S)
navy &= ~stray

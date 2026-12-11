/** Readable, stable class names for the components: the file and the style's name, then a hash. */
export const identifiers = ({ hash, debugId }) => (debugId ? `kr-${debugId.replace(/_/g, "-")}-${hash}` : `kr-${hash}`)

import * as css from "./Header.css"

/**
 * Dissolves the page in the air above a floating header, so no line of text shows up a second time
 * over it. `<Header island>` brings its own; a site that floats the header itself puts this right
 * before it, with the header's paper 0.7 rem below the window's top edge and a z-index above 99.
 * On iOS the header is docked at the top edge and there is no veil; such a site docks it there too.
 */
export function HeaderVeil() {
  return <div className={css.veil} aria-hidden="true" />
}

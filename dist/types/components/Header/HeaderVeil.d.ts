/**
 * Dissolves the page in the air above a floating header, so no line of text shows up a second time
 * over it. `<Header island>` brings its own; a site that floats the header itself puts this right
 * before it, with the header's paper 0.7 rem below the window's top edge and a z-index above 99.
 */
export declare function HeaderVeil(): import("react").JSX.Element;

export declare const root: string;
export declare const inner: string;
export declare const nav: string;
export declare const navLink: string;
export declare const icon: string;
export declare const drop: string;
export declare const language: string;
export declare const menu: string;
export declare const summary: string;
/** The menu's icon: three bars drawn with borders and a gradient. */
export declare const menuSummary: string;
/** On phones the menu shows its icon alone; the word stays for assistive technology. */
export declare const menuWord: string;
export declare const list: string;
export declare const item: string;
export declare const current: string;
export declare const unavailable: string;
/** The custom property behind `open`, without its `var()`, for the script that sets it. */
export declare const openProperty: string;
/**
 * The veil over the window's top edge (`HeaderVeil`). The page scrolls on through the air above the
 * paper; the veil dissolves it there and lets go behind the bar, so no line of text shows up a
 * second time over the header. It is a blur without a color of its own, because the ground beneath
 * changes from band to band. On iOS the island is docked (below), and there is no air to cover.
 */
export declare const veil: string;
/**
 * The island over the page. On iOS it is docked instead: a plain sheet in the color of the page's
 * ground, from the window's top edge down and from side to side.
 *
 * The page runs on behind the clock there, and Safari draws nothing that is fixed in that strip. It
 * only fills it with one flat color, the `background-color` of a fixed element at the top edge, as
 * wide as the window and without a `backdrop-filter`; `theme-color` does nothing since iOS 26. With
 * the page's own ground the strip and the bar are one sheet, over whichever band the reader is. It
 * is also the color Safari falls back to, above a pulled page and behind its own bar at the bottom.
 */
export declare const island: string;
export declare const bold: string;
/** The island's paper: lightened, translucent over what scrolls beneath, with a light inner edge. */
export declare const sheet: string;

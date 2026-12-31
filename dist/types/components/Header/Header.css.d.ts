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
 * changes from band to band.
 *
 * On iOS the page also runs on behind the clock, where Safari draws nothing that is fixed. Safari
 * fills that strip with a color instead, the `background-color` of a fixed element at the top edge,
 * as wide as the window and without a `backdrop-filter`. There the veil is that color, and
 * `useGround.ts` keeps it on the ground beneath. It must not have a transition: WebKit then stays on
 * the first color for good.
 */
export declare const veil: string;
export declare const island: string;
export declare const bold: string;
/** The island's paper: lightened, translucent over what scrolls beneath, with a light inner edge. */
export declare const sheet: string;

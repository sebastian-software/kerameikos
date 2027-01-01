/** Plain values behind the tokens, kept out of the `.css.ts` files so they can hold helpers. */
export declare const stoneTile = "url(\"../assets/surfaces/stone.jpg\") 0 0 / 34rem";
export declare const clayTile = "url(\"../assets/surfaces/clay.jpg\") 0 0 / 22rem";
export declare const papyrusTile = "url(\"../assets/surfaces/papyrus.jpg\") 0 0 / 28rem";
export declare const waxTile = "url(\"../assets/surfaces/wax.jpg\") 0 0 / 26rem";
/** A flat color laid over a tile, written as a gradient so it can stand in a background list. */
export declare const overlay: (color: string) => string;
export declare const palette: {
    readonly stone: "#f3eee3";
    readonly stoneLight: "#faf6ee";
    readonly ink: "#16242f";
    readonly ink2: "#44515a";
    readonly clay: "#a94b29";
    readonly clayLine: "#b5522e";
    readonly clayDeep: "#8a3d22";
    readonly clayWash: "#f0d9c8";
    readonly clayLight: "#f3b793";
    readonly green: "#5f6d3a";
    readonly greenText: "#4c5a2c";
    readonly greenDeep: "#2c3a25";
    readonly greenDarker: "#212c1c";
    readonly greenLight: "#c8d4a2";
    readonly sage: "#dde2cc";
    readonly sageLight: "#eceee0";
    readonly wax: "#2f2620";
    readonly waxInk: "#f0e4d0";
    readonly waxDim: "#b9a68c";
    readonly wood: "#8a6a47";
    readonly blue: "#3d5a7a";
    readonly note: "#f7ead0";
    readonly plate: "#ffffff";
};
/** The roles of a ground; `surface.css.ts` has the other grounds. */
export type SurfaceValues = Record<"ground" | "groundColor" | "ink" | "inkSoft" | "link" | "linkHover" | "label" | "accent" | "onAccent" | "accentHover" | "line" | "rule" | "focus" | "sign" | "signLine" | "signHover", string>;
export declare const stoneSurface: SurfaceValues;
/** Safari and every other browser on iOS and iPadOS, and nowhere else: a condition for `@supports`. */
export declare const ios = "(-webkit-touch-callout: none)";
/** How far a page scrolls while the bold island shrinks to the compact one, in CSS pixels. */
export declare const ISLAND_SHRINK = 80;
/**
 * The breakpoints of the draft, in em so they follow the reader's font size. Media queries cannot
 * read custom properties, so these are constants.
 */
export declare const media: {
    /** Phones and small tablets: one column. */
    readonly narrow: "screen and (max-width: 59.9375em)";
    /** The desktop layout, from 960 px. */
    readonly wide: "screen and (min-width: 60em)";
    /** The tight desktop range, 960 to 1180 px. */
    readonly tight: "screen and (min-width: 60em) and (max-width: 73.75em)";
    /** Below 1024 px the header moves its links into a menu. */
    readonly compactHeader: "screen and (max-width: 63.9375em)";
    /** 960 to 1280 px: the header shrinks its emblem and gaps. */
    readonly mediumHeader: "screen and (min-width: 60em) and (max-width: 79.9375em)";
    /** Very narrow phones. */
    readonly tiny: "screen and (max-width: 30em)";
    readonly reducedMotion: "(prefers-reduced-motion: reduce)";
    readonly motionOk: "(prefers-reduced-motion: no-preference)";
    readonly canHover: "(hover: hover) and (pointer: fine)";
};
/**
 * Matches inside an ancestor with `data-kr-motion="still"`, the stand-in for reduced motion in
 * tests and in Storybook. Use it as a Vanilla Extract selector beside `media.reducedMotion`.
 */
export declare const still = "[data-kr-motion=\"still\"] &";

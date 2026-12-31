import { type RefObject } from "react";
/** True in Safari and every other browser on iOS, and nowhere else. `Header.css.ts` asks the same. */
export declare const IOS = "(-webkit-touch-callout: none)";
/**
 * The color of the ground at a height in the window: the topmost opaque background that runs across
 * the whole page. A card stops short of the edges, on a phone by its margins alone, and what is
 * fixed to the window is skipped.
 */
export declare function groundAt(y: number): string | undefined;
/**
 * On iOS, gives the veil the color of the ground the reader has scrolled to. It reads the ground at
 * the veil's middle, behind the header's bar, so the color changes while the edge between two
 * grounds is out of sight. Elsewhere the veil is a blur and needs no color.
 */
export declare function useGround(ref: RefObject<HTMLElement | null>): void;

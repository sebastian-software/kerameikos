import { type RefObject } from "react";
/** How far a page scrolls while the bold island shrinks to the compact one, in CSS pixels. */
export declare const ISLAND_SHRINK = 80;
/**
 * How open the bold island is at a scroll position: 1 at the top, 0 from `ISLAND_SHRINK` pixels
 * down, and the same share in between whichever way the reader scrolls. Under reduced motion it
 * is one of the two sizes, switched halfway.
 */
export declare function islandOpen(scrollY: number, still?: boolean): number;
/**
 * Keeps the bold island as open as the scroll position says, by setting `property` on it once a
 * frame while the page scrolls. There is no timed transition: scrolling back up grows it along
 * the same path. `prefers-reduced-motion` and `data-kr-motion="still"` on an ancestor switch it.
 */
export declare function useIsland(ref: RefObject<HTMLElement | null>, bold: boolean, property: string): void;

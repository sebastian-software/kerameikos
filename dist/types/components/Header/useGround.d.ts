import { type RefObject } from "react";
/** True in Safari and every other browser on iOS, and nowhere else. `Header.css.ts` asks the same. */
export declare const IOS = "(-webkit-touch-callout: none)";
/** One stretch of the page's ground, in pixels from the page's top. */
export type Ground = {
    top: number;
    bottom: number;
    color: string;
};
/** Where the page stood at a moment. */
export type Mark = {
    time: number;
    y: number;
};
/**
 * The page's grounds, from the bottom layer up: every opaque background that runs across the whole
 * page. A card stops short of the edges, on a phone by its margins alone, and so does everything in
 * it. What is fixed to the window, such as the header, is skipped.
 */
export declare function readGrounds(): Ground[];
/** The color of the topmost ground at a height on the page. */
export declare function groundAt(grounds: Ground[], y: number): string | undefined;
/** Where the page will be once Safari shows the color, if it keeps its speed. */
export declare function aheadOf(marks: Mark[]): number;
/**
 * Keeps the veil on the color of the ground beneath it. It takes the ground at the veil's middle,
 * behind the header's bar, so the color changes while the edge between two grounds is out of sight.
 */
export declare function followGround(veil: HTMLElement): () => void;
/** On iOS, gives the veil the color of the ground. Elsewhere the veil is a blur and needs no color. */
export declare function useGround(ref: RefObject<HTMLElement | null>): void;

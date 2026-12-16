/**
 * The emblem's size, the wordmark's cap height, and the gap between them; the sizes below set
 * them, and the header's island sets them again for the lockup it holds.
 */
export declare const emblem: `var(--${string})`;
export declare const cap: `var(--${string})`;
export declare const gap: `var(--${string})`;
export declare const root: string;
export declare const size: Record<"footer" | "header", string>;
export declare const emblemImage: string;
/** In the header the emblem casts a small shadow and sits out by a hair; in the footer it lies flat. */
export declare const seal: string;
export declare const wordmarkImage: string;
/**
 * The name as live text: Cinzel Hellenic capitals at the lockup's proportions, whose cap height
 * is 0.74 of the font size; the tracking after the last letter is taken back.
 */
export declare const wordmarkText: string;

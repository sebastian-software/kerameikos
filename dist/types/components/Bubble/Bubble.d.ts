import { type ComponentPropsWithoutRef, type ReactNode } from "react";
export type TermProps = {
    /** The `id` of the `Bubble` that explains this term. */
    bubble: string;
    /** The term as it stands in the sentence. */
    children: ReactNode;
    className?: string;
} & Omit<ComponentPropsWithoutRef<"button">, "children" | "type">;
/**
 * A word in the text that a newcomer may not know: dotted underline and a "?" disc. It opens its
 * `Bubble` at its side, on hover after a moment, on keyboard focus and on tap; a click keeps it open.
 * Without script, or before it runs, a click opens the bubble as a native popover.
 */
export declare function Term({ bubble, children, className, ...rest }: TermProps): import("react").JSX.Element;
export type BubbleProps = {
    /** Named by `Term`'s `bubble`. */
    id: string;
    /** The term, as a small head over the explanation. */
    title: ReactNode;
    /** The explanation: a paragraph or two, links allowed. */
    children: ReactNode;
    /** For longer explanations: 38 rem instead of 24. */
    wide?: boolean;
    /** The words of the close button, for a page in another language. */
    closeLabel?: string;
    className?: string;
};
/**
 * The explanation of a `Term`, on a slip of note paper. Place it outside the paragraph, for
 * example at the end of the section; it opens in the top layer next to its term.
 */
export declare function Bubble({ id, title, children, wide, closeLabel, className }: BubbleProps): import("react").JSX.Element;

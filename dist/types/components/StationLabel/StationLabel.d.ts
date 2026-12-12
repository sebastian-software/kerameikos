import type { ComponentPropsWithoutRef, ReactNode } from "react";
export type StationLabelProps = {
    /** The numeral, such as "IV". Shown only; screen readers hear `spoken` instead. */
    numeral: ReactNode;
    /** The station's name: "Written". */
    name: ReactNode;
    /** What screen readers hear before the name, in place of the numeral: "Stop 4: ". */
    spoken: string;
    /**
     * Where the line runs, as a CSS length from the label's left edge; the numeral is centered on
     * it. Negative when the line runs left of the text, as in the draft: `calc(-1 * var(--gap))`.
     */
    dock?: string;
    /** `clay` on stone, `light` on the green. */
    tone?: "clay" | "light";
    /** Whether the reader has got here: a filled tag. A label not reached yet is drawn hollow. */
    reached?: boolean;
    className?: string;
} & Omit<ComponentPropsWithoutRef<"p">, "children">;
/**
 * The stop label: numeral and name in one tag, docked on a line that runs past the text. It fills
 * when the reader reaches it, in 0.45 s; with reduced motion it changes at once.
 */
export declare function StationLabel({ numeral, name, spoken, dock, tone, reached, className, style, ...rest }: StationLabelProps): import("react").JSX.Element;

import type { ElementType, ReactNode } from "react";
export type CardProps = {
    /** The card's name, a link where `href` is given. */
    title: ReactNode;
    href?: string;
    /** The heading level of the name; 3 by default. */
    level?: 2 | 3 | 4 | 5 | 6;
    /** One or two sentences. */
    children: ReactNode;
    /** A small mark under the text that leads elsewhere, such as "timed at stop II". */
    marker?: {
        label: ReactNode;
        href: string;
    };
    /** The link element, for a router's own link. */
    linkAs?: ElementType;
    className?: string;
};
/**
 * A paper slip that lies on the stone: a name, a sentence or two, and an optional marker. It is
 * an item of `Cards`, where each slip lies tilted a little differently.
 */
export declare function Card({ title, href, level, children, marker, linkAs, className }: CardProps): import("react").JSX.Element;
/** The slips in a grid: four across, two on phones. */
export declare function Cards({ children, className }: {
    children: ReactNode;
    className?: string;
}): import("react").JSX.Element;

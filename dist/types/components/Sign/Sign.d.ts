import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import * as css from "./Sign.css";
export type SignProps = {
    href: string;
    children: ReactNode;
    /** Where it leads: `on` in the page or the site (→), `out` to another site (↗), `back` up (↑). */
    direction?: keyof typeof css.direction;
    /** The link element, for a router's own link. */
    linkAs?: ElementType;
    className?: string;
} & Omit<ComponentPropsWithoutRef<"a">, "href" | "children">;
/** A signpost: an arrow link at the spot where the question comes up. Its color follows the ground. */
export declare function Sign({ href, children, direction, linkAs, className, ...rest }: SignProps): import("react").JSX.Element;
/** Signposts in a row that wraps. */
export declare function Signs({ children, className }: {
    children: ReactNode;
    className?: string;
}): import("react").JSX.Element;

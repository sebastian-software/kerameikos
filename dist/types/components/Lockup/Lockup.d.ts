import type { ComponentPropsWithoutRef, ElementType } from "react";
import * as css from "./Lockup.css";
export type LockupProps = {
    /** The product's name. It is the lockup's text, or the wordmark image's alternative text. */
    name: string;
    /** The emblem's URL: the mark with its paper disc (`mark-on-dark.svg`), as the draft uses it. */
    emblem: string;
    /**
     * The URL of an outlined wordmark (the name cut from the lockup). Without it, the name is set
     * as live text in Cinzel Hellenic at the same proportions, which the style guide prefers.
     */
    wordmark?: string;
    /** `header` sizes it for the page header, smaller on phones; `footer` for the footer. */
    size?: keyof typeof css.size;
    /** Makes the lockup a link. */
    href?: string;
    /** The link element, for a router's own link; it receives `href`, `className` and `aria-label`. */
    linkAs?: ElementType;
    /** The link's accessible name, such as "Palamedes, home". Defaults to the name. */
    label?: string;
    className?: string;
} & Omit<ComponentPropsWithoutRef<"a">, "children" | "href">;
/** Emblem and wordmark as one unit, a link home where it has `href`. */
export declare function Lockup({ name, emblem, wordmark, size, href, linkAs, label, className, ...rest }: LockupProps): import("react").JSX.Element;

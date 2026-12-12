import { type ElementType, type ReactNode } from "react";
export type HeaderLink = {
    label: string;
    href: string;
};
export type HeaderLanguage = {
    /** The language tag, such as `de` or `el`. Shown in capitals beside the globe for the current one. */
    code: string;
    /** The language's own name, such as "Deutsch" or "Ελληνικά". */
    label: string;
    /** The page in that language. Without it the language is listed as not available. */
    href?: string;
    /** The page's own language. */
    current?: boolean;
};
export type HeaderProps = {
    /** The lockup, usually `<Lockup size="header" href="/" … />`. */
    lockup: ReactNode;
    /** The site's pages, a handful of short words. */
    links: HeaderLink[];
    /** The product's repository; shown with GitHub's mark. */
    github?: {
        href: string;
        label?: string;
    };
    /** The languages of the page. The menu is left out with fewer than two. */
    languages?: HeaderLanguage[];
    /** The accessible name of the navigation, such as the product's name. */
    navLabel: string;
    /** Words of the header's own controls, for a page in another language. */
    labels?: {
        /** The name of the language menu: "Language", read as "Language: English". */
        language?: string;
        /** Beside a language that has no page yet: "not available yet". */
        unavailable?: string;
        /** The menu that holds the pages on narrow screens: "Menu". */
        menu?: string;
    };
    /** The link element, for a router's own link; it receives `href`, `className` and the text. */
    linkAs?: ElementType;
    className?: string;
};
/**
 * The page header: lockup on the left; the site's pages, GitHub with its mark, and a language menu
 * with a globe on the right. Below 1024 px the pages and GitHub move into a menu. No bar, no shadow:
 * it stands on the page's ground.
 */
export declare function Header({ lockup, links, github, languages, navLabel, labels, linkAs, className }: HeaderProps): import("react").JSX.Element;

import type { ElementType, ReactNode } from "react";
export type FooterLink = {
    label: ReactNode;
    href: string;
    /** An icon before the label, such as `<GitHubMark />`. */
    icon?: ReactNode;
    /** A small note after the label, such as the license's name. */
    note?: ReactNode;
    /** Another site: the link gets `rel="noopener"`. */
    external?: boolean;
};
export type FooterColumn = {
    /** The column's head, also the accessible name of its navigation: "Product", "Project". */
    title: string;
    links: FooterLink[];
};
export type FooterProps = {
    /** The lockup, usually `<Lockup size="footer" href="#top" … />`. */
    lockup: ReactNode;
    /** One line about the product. */
    line: ReactNode;
    /** A smaller line under it, such as the family the product belongs to. */
    family?: ReactNode;
    /** A slot under the lines, for a sign-up form such as `<SignUpForm />`. */
    signUp?: ReactNode;
    /** Link columns beside the brand, each a navigation of its own. */
    columns: FooterColumn[];
    /** The copyright line of the base: "© 2025–2026 Sebastian Software GmbH". */
    copyright: ReactNode;
    /** The legal links of the base: imprint and privacy. */
    legal?: {
        label: ReactNode;
        href: string;
    }[];
    /** The build stamp at the end of the base: "Built on December 11, 2026". */
    built?: ReactNode;
    /** The link element, for a router's own link. */
    linkAs?: ElementType;
    className?: string;
};
/**
 * The footer in two zones. Above, on dark green: the lockup, a line about the product, a slot for
 * a sign-up form, and link columns. Below, set off on wax brown: copyright, legal links and the
 * build stamp.
 */
export declare function Footer({ lockup, line, family, signUp, columns, copyright, legal, built, linkAs, className }: FooterProps): import("react").JSX.Element;

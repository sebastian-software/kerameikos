import { type ReactNode } from "react";
export type SenderCompany = {
    /** The company's site. Defaults to its home page. */
    href?: string;
    /** A line under the logo, such as what the company does. */
    note?: ReactNode;
    /** A signpost under it, leading out to another site. */
    link?: {
        label: ReactNode;
        href: string;
    };
};
export type SenderProps = {
    /** Who makes the product and where to ask for help, in a sentence or two. */
    statement: ReactNode;
    /** Sebastian Software GmbH, which builds and maintains the product. */
    software?: SenderCompany;
    /** Sebastian Consulting, where to ask for help. */
    consulting?: SenderCompany;
    className?: string;
};
/**
 * The sender band before the footer: a sentence on who makes the product beside Sebastian Software
 * and Sebastian Consulting, each with its logo, unchanged, on a white plate.
 */
export declare function Sender({ statement, software, consulting, className }: SenderProps): import("react").JSX.Element;

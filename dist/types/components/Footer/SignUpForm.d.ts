import { type ReactNode } from "react";
export type SignUpFormProps = {
    /** The head over the form: "Palamedes news by email". */
    heading: ReactNode;
    /** Shown until the page's script runs, and where there is no list yet. */
    closedNote?: ReactNode;
    /**
     * Takes the address and answers with the line to show. Without it, the form is a placeholder:
     * it sends and stores nothing and says so (`messages.placeholder`).
     */
    onSignUp?: (email: string) => string | Promise<string>;
    /** The words of the form, for a page in another language. */
    labels?: {
        field?: string;
        button?: string;
    };
    messages?: {
        empty?: string;
        invalid?: string;
        placeholder?: string;
    };
    className?: string;
};
/**
 * A sign-up form for the footer's slot. Without script it shows the closed note only, as the
 * draft does; with script, a field, a button and a status line read out when it changes.
 */
export declare function SignUpForm({ heading, closedNote, onSignUp, labels, messages, className }: SignUpFormProps): import("react").JSX.Element;

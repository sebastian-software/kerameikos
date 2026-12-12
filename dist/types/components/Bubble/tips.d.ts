/**
 * Turns a trigger and its popover into a tooltip pair; returns the undo. Does nothing where the
 * browser has no popovers.
 */
export declare function tips(trigger: HTMLButtonElement, bubble: HTMLElement): () => void;

import { type RefObject } from "react";
/**
 * The header's menus are native `<details>`, so they open and close by keyboard and without
 * JavaScript. With it, a click outside closes them, Escape closes the open one and returns focus to
 * its summary, and opening one closes the other (as `<details name>` does where supported).
 */
export declare function useDropdowns(container: RefObject<HTMLElement | null>): void;

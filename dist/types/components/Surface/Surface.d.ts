import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { type SurfaceTone } from "../../tokens/surface.css";
export type SurfaceProps<T extends ElementType = "div"> = {
    /** The ground: `stone` (the page), `clay` (terracotta), `forest` (green with its cloth), `forestDark`, `wax`. */
    tone: SurfaceTone;
    /** The element to render, `div` by default; `section` for a chapter. */
    as?: T;
    children?: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "children">;
/**
 * A part of the page on a ground of its own: a chapter in terracotta or forest green. Everything
 * inside takes the ground's ink, link, label, line, and focus colors from the surface tokens.
 */
export declare function Surface<T extends ElementType = "div">({ tone, as, className, ...rest }: SurfaceProps<T>): import("react").JSX.Element;

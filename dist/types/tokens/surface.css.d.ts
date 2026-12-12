import { type SurfaceValues } from "./values";
/** The values of each ground. `stone` is the page; the others are chapters and footer zones. */
export declare const surfaceValues: {
    stone: SurfaceValues;
    /** Terracotta: the fired-clay panels that carry measurements. */
    clay: {
        ground: string;
        groundColor: string;
        ink: string;
        inkSoft: string;
        link: string;
        linkHover: string;
        label: string;
        accent: string;
        onAccent: "#8a3d22";
        accentHover: string;
        line: "#f3b793";
        rule: string;
        focus: string;
        sign: string;
        signLine: string;
        signHover: string;
    };
    /** Forest green with its cloth: the arrival and the close. */
    forest: {
        ground: string;
        groundColor: "#2c3a25";
        ink: string;
        inkSoft: string;
        link: string;
        linkHover: "#f3b793";
        label: "#c8d4a2";
        accent: "#f3b793";
        onAccent: string;
        accentHover: string;
        line: "#f3b793";
        rule: string;
        focus: "#f3b793";
        sign: string;
        signLine: string;
        signHover: string;
    };
    /** The darker, untextured green of the footer's upper zone. */
    forestDark: {
        ground: "#212c1c";
        groundColor: "#212c1c";
        ink: string;
        inkSoft: string;
        link: string;
        linkHover: "#f3b793";
        label: "#c8d4a2";
        accent: "#f3b793";
        onAccent: string;
        accentHover: string;
        line: "#f3b793";
        rule: string;
        focus: "#f3b793";
        sign: string;
        signLine: string;
        signHover: "#f3b793";
    };
    /** Wax brown: the footer's base line. */
    wax: {
        ground: "#2f2620";
        groundColor: "#2f2620";
        ink: string;
        inkSoft: "#b9a68c";
        link: string;
        linkHover: "#f3b793";
        label: "#b9a68c";
        accent: "#f3b793";
        onAccent: string;
        accentHover: string;
        line: "#f3b793";
        rule: string;
        focus: "#f3b793";
        sign: string;
        signLine: string;
        signHover: "#f3b793";
    };
};
export type SurfaceTone = keyof typeof surfaceValues;
/** One class per ground: it sets the surface tokens and paints the ground and the ink. */
export declare const surface: Record<"stone" | "clay" | "wax" | "forest" | "forestDark", string>;

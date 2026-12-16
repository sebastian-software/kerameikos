/**
 * The design tokens of the family's pages, taken from the approved Palamedes draft
 * ("One sentence, followed", `drafts/palamedes-storyline/weg/` on the branch
 * `drafts/palamedes-storyline`). Where the draft changed a value over its rounds, the value of the
 * latest round is used; `src/tokens/NOTES.md` lists those choices.
 *
 * Every token is a CSS custom property with a stable name (`--kr-color-clay`, `--kr-step-3`), so a
 * product site can use them from Vanilla Extract (`vars.color.clay`) or from plain CSS
 * (`var(--kr-color-clay)`). The names do not overlap with the older `--kr-*` tokens of
 * `theme/tokens.css`, so both stylesheets can be loaded on one page.
 */
import { createGlobalTheme, createGlobalThemeContract, globalStyle } from "@vanilla-extract/css"
import { media, overlay, palette, papyrusTile, clayTile, waxTile, stoneSurface } from "./values"

export { palette, stoneSurface }

const contract = {
  /** The palette. Fixed colors; components reach them through `surface` where a ground can change. */
  color: {
    stone: "",
    stoneLight: "",
    ink: "",
    ink2: "",
    clay: "",
    clayLine: "",
    clayDeep: "",
    clayWash: "",
    clayLight: "",
    green: "",
    greenText: "",
    greenDeep: "",
    greenDarker: "",
    greenLight: "",
    sage: "",
    sageLight: "",
    wax: "",
    waxInk: "",
    waxDim: "",
    wood: "",
    blue: "",
    note: "",
    plate: "",
  },
  /**
   * What sits on the current ground. The stone page sets these on `:root`; a chapter in clay or
   * green, or the footer, sets them again for its part of the page (see `surface.css.ts`).
   */
  surface: {
    /** The ground as a `background` value, texture included. */
    ground: "",
    /** The ground as one color, for things that cut a hole into it. */
    groundColor: "",
    ink: "",
    inkSoft: "",
    link: "",
    linkHover: "",
    /** Small capitals above a group: eyebrows, column heads. */
    label: "",
    /** A filled marker or button on this ground, and the text on it. */
    accent: "",
    onAccent: "",
    /** The accent under the pointer or the keyboard focus. */
    accentHover: "",
    /** The thread and other drawn lines. */
    line: "",
    /** A neutral hairline. */
    rule: "",
    focus: "",
    /** A signpost: an arrow link at the spot where the question comes up, its underline and hover. */
    sign: "",
    signLine: "",
    signHover: "",
  },
  /** Four roles and nothing else. */
  font: {
    /** Cinzel Hellenic, always in capitals: a few large inscriptions only. */
    inscription: "",
    /** Elena, regular and italic: headlines of stops, questions, hand-overs, quotes. */
    voice: "",
    /** The system face: everything that is read or used. */
    information: "",
    code: "",
  },
  weight: { regular: "", medium: "", semibold: "" },
  /** Letter spacing, which only capitals get. */
  caps: { inscription: "", stopName: "", wordmark: "", label: "" },
  lineHeight: { body: "", tight: "", snug: "", voice: "" },
  /**
   * The type scale of the Sebastian Software sites: body text is step 0 (the root), the ratio
   * grows from 1.125 on phones to 1.2 from 960 px and by 1.5 % per step.
   */
  step: {
    "-2": "",
    "-1": "",
    "0": "",
    "1": "",
    "2": "",
    "3": "",
    "4": "",
    "5": "",
    "6": "",
    "7": "",
    "8": "",
    "9": "",
  },
  /** The spacing the draft keeps to: multiples of 8 px at the 18 px design root. */
  space: { xs: "", s: "", m: "", l: "", xl: "", xxl: "" },
  layout: {
    /** The page column: 1400 px at the 18 px root. */
    page: "",
    /**
     * The side inset of header and footer from 960 px: 6 % of the column, at most 84 px. It is
     * also the text line: where the header's logo starts, every page's text, labels, and title
     * start. It reads the width of a size container as wide as the page column.
     */
    inset: "",
    /** The side margin on phones, on both sides of the text. */
    edge: "",
    /** The room a page keeps clear above itself under the header's compact island. */
    islandRoom: "",
    /** The same under the bold island of a product's home page. */
    islandRoomBold: "",
  },
  radius: { hair: "", chip: "", plate: "", tag: "", round: "" },
  shadow: { paper: "", card: "", menu: "", bubble: "", tag: "", plate: "", seal: "" },
  /** Photographed surfaces as seamless tiles under an overlay that keeps the token color. */
  texture: { paper: "", note: "", clay: "", clayDeep: "", wax: "" },
  motion: {
    /** Tooltips appearing at their trigger. */
    quick: "",
    /** Markers answering a pointer. */
    nudge: "",
    /** Popovers opening. */
    open: "",
    /** A stop label turning solid when the thread reaches it. */
    reach: "",
    /** Cards arriving with a small shift. */
    arrive: "",
    ease: "",
    easeArrive: "",
    /** How long a pointer rests on a trigger before its bubble opens. */
    hoverDelay: "",
    /** How long a bubble waits before it closes after the pointer left. */
    leaveDelay: "",
    stagger: "",
  },
}

export const vars = createGlobalThemeContract(contract, (_value, path) => `kr-${path.map(kebab).join("-")}`)

function kebab(segment: string): string {
  return segment.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)
}

createGlobalTheme(":root", vars, {
  color: palette,
  surface: stoneSurface,
  font: {
    inscription: '"Cinzel Hellenic", "Times New Roman", serif',
    voice: '"Elena", "Elena Greek", "Elena Fallback", ui-serif, Georgia, serif',
    information: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    code: 'ui-monospace, "SF Mono", Menlo, Consolas, monospace',
  },
  weight: { regular: "400", medium: "500", semibold: "600" },
  caps: { inscription: "0.045em", stopName: "0.1em", wordmark: "0.16em", label: "0.13em" },
  lineHeight: { body: "1.62", tight: "1.2", snug: "1.3", voice: "1.34" },
  step: {
    "-2": "calc(1rem * clamp(0.7262, 0.8262 - 0.1 * var(--kr-type-progress), 0.8262))",
    "-1": "calc(1rem * clamp(0.8458, 0.9022 - 0.0564 * var(--kr-type-progress), 0.9022))",
    "0": "1rem",
    "1": "calc(1rem * clamp(1.125, 1.125 + 0.075 * var(--kr-type-progress), 1.2))",
    "2": "calc(1rem * clamp(1.2846, 1.2846 + 0.177 * var(--kr-type-progress), 1.4616))",
    "3": "calc(1rem * clamp(1.4889, 1.4889 + 0.3181 * var(--kr-type-progress), 1.8069))",
    "4": "calc(1rem * clamp(1.7515, 1.7515 + 0.5159 * var(--kr-type-progress), 2.2674))",
    "5": "calc(1rem * clamp(2.0913, 2.0913 + 0.7965 * var(--kr-type-progress), 2.8878))",
    "6": "calc(1rem * clamp(2.5346, 2.5346 + 1.1986 * var(--kr-type-progress), 3.7332))",
    "7": "calc(1rem * clamp(3.1178, 3.1178 + 1.7806 * var(--kr-type-progress), 4.8984))",
    "8": "calc(1rem * clamp(3.8929, 3.8929 + 2.6309 * var(--kr-type-progress), 6.5238))",
    "9": "calc(1rem * clamp(4.9334, 4.9334 + 3.8853 * var(--kr-type-progress), 8.8188))",
  },
  space: { xs: "0.4444rem", s: "0.8889rem", m: "1.3333rem", l: "1.7778rem", xl: "2.6667rem", xxl: "3.5556rem" },
  layout: {
    page: "77.7778rem",
    inset: "min(6cqi, 4.6667rem)",
    edge: "1.1111rem",
    islandRoom: "5.3rem",
    islandRoomBold: "7.7056rem",
  },
  radius: { hair: "2px", chip: "3px", plate: "0.5rem", tag: "0.55rem", round: "50%" },
  shadow: {
    paper: "0 1px 0 rgba(60, 40, 20, 0.16), 0 14px 22px -18px rgba(40, 26, 12, 0.5)",
    card: "0 1px 0 rgba(60, 40, 20, 0.16), 0 16px 22px -16px rgba(40, 26, 12, 0.55)",
    menu: "0 1px 0 rgba(60, 40, 20, 0.18), 0 18px 28px -16px rgba(40, 26, 12, 0.6)",
    bubble: "0 1px 0 rgba(60, 40, 20, 0.2), 0 24px 44px -18px rgba(30, 18, 8, 0.7)",
    tag: "0 9px 14px -10px rgba(40, 26, 12, 0.65)",
    plate: "0 1px 0 rgba(60, 40, 20, 0.16), 0 12px 18px -14px rgba(40, 26, 12, 0.5)",
    seal: "drop-shadow(0 3px 5px rgba(40, 26, 12, 0.28))",
  },
  texture: {
    paper: `${overlay("rgba(250, 246, 238, 0.5)")}, ${papyrusTile}, ${palette.stoneLight}`,
    note: `${overlay("rgba(247, 234, 208, 0.62)")}, ${papyrusTile}, ${palette.note}`,
    clay: `${overlay("rgba(146, 60, 30, 0.68)")}, ${clayTile}, ${palette.clay}`,
    clayDeep: `${overlay("rgba(112, 46, 24, 0.68)")}, ${clayTile}, ${palette.clayDeep}`,
    wax: `${overlay("rgba(47, 38, 32, 0.3)")}, ${waxTile}, ${palette.wax}`,
  },
  motion: {
    quick: "0.14s",
    nudge: "0.15s",
    open: "0.22s",
    reach: "0.45s",
    arrive: "0.5s",
    ease: "ease",
    easeArrive: "cubic-bezier(0.2, 0.7, 0.2, 1)",
    hoverDelay: "120ms",
    leaveDelay: "200ms",
    stagger: "50ms",
  },
})

/**
 * Where the type scale stands between the phone and the desktop design (0 at 400 px, about 1 from
 * 960 px). The steps read it; it is a property of its own so that it is computed once.
 */
globalStyle(":root", { vars: { "--kr-type-progress": "tan(atan2(100vw - 400px, 560px))" } })

/** On phones the bold island is shorter, and so is the room it needs. */
globalStyle(":root", { "@media": { [media.narrow]: { vars: { [vars.layout.islandRoomBold]: "6.1rem" } } } })

export { media } from "./values"

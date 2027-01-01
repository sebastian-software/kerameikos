/** Plain values behind the tokens, kept out of the `.css.ts` files so they can hold helpers. */

export const stoneTile = 'url("../assets/surfaces/stone.jpg") 0 0 / 34rem'
export const clayTile = 'url("../assets/surfaces/clay.jpg") 0 0 / 22rem'
export const papyrusTile = 'url("../assets/surfaces/papyrus.jpg") 0 0 / 28rem'
export const waxTile = 'url("../assets/surfaces/wax.jpg") 0 0 / 26rem'

/** A flat color laid over a tile, written as a gradient so it can stand in a background list. */
export const overlay = (color: string) => `linear-gradient(${color}, ${color})`

export const palette = {
  stone: "#f3eee3",
  stoneLight: "#faf6ee",
  ink: "#16242f",
  ink2: "#44515a",
  clay: "#a94b29",
  clayLine: "#b5522e",
  clayDeep: "#8a3d22",
  clayWash: "#f0d9c8",
  clayLight: "#f3b793",
  green: "#5f6d3a",
  greenText: "#4c5a2c",
  greenDeep: "#2c3a25",
  greenDarker: "#212c1c",
  greenLight: "#c8d4a2",
  sage: "#dde2cc",
  sageLight: "#eceee0",
  wax: "#2f2620",
  waxInk: "#f0e4d0",
  waxDim: "#b9a68c",
  wood: "#8a6a47",
  blue: "#3d5a7a",
  note: "#f7ead0",
  plate: "#ffffff",
} as const

/** The roles of a ground; `surface.css.ts` has the other grounds. */
export type SurfaceValues = Record<
  "ground" | "groundColor" | "ink" | "inkSoft" | "link" | "linkHover" | "label" | "accent" | "onAccent" | "accentHover" | "line" | "rule" | "focus" | "sign" | "signLine" | "signHover",
  string
>

export const stoneSurface: SurfaceValues = {
  ground: `${overlay("rgba(249, 245, 236, 0.42)")}, ${stoneTile}, ${palette.stone}`,
  groundColor: palette.stone,
  ink: palette.ink,
  inkSoft: palette.ink2,
  link: palette.ink,
  linkHover: palette.clayDeep,
  label: palette.clayDeep,
  accent: palette.clay,
  onAccent: "#fff8ef",
  accentHover: palette.clayDeep,
  line: palette.clayLine,
  rule: "rgba(22, 36, 47, 0.14)",
  focus: palette.blue,
  sign: palette.clayDeep,
  signLine: "rgba(138, 61, 34, 0.38)",
  signHover: palette.ink,
}


/** Safari and every other browser on iOS and iPadOS, and nowhere else: a condition for `@supports`. */
export const ios = "(-webkit-touch-callout: none)"

/** How far a page scrolls while the bold island shrinks to the compact one, in CSS pixels. */
export const ISLAND_SHRINK = 80

/**
 * The breakpoints of the draft, in em so they follow the reader's font size. Media queries cannot
 * read custom properties, so these are constants.
 */
export const media = {
  /** Phones and small tablets: one column. */
  narrow: "screen and (max-width: 59.9375em)",
  /** The desktop layout, from 960 px. */
  wide: "screen and (min-width: 60em)",
  /** The tight desktop range, 960 to 1180 px. */
  tight: "screen and (min-width: 60em) and (max-width: 73.75em)",
  /** Below 1024 px the header moves its links into a menu. */
  compactHeader: "screen and (max-width: 63.9375em)",
  /** 960 to 1280 px: the header shrinks its emblem and gaps. */
  mediumHeader: "screen and (min-width: 60em) and (max-width: 79.9375em)",
  /** Very narrow phones. */
  tiny: "screen and (max-width: 30em)",
  reducedMotion: "(prefers-reduced-motion: reduce)",
  motionOk: "(prefers-reduced-motion: no-preference)",
  canHover: "(hover: hover) and (pointer: fine)",
} as const

/**
 * Matches inside an ancestor with `data-kr-motion="still"`, the stand-in for reduced motion in
 * tests and in Storybook. Use it as a Vanilla Extract selector beside `media.reducedMotion`.
 */
export const still = '[data-kr-motion="still"] &'

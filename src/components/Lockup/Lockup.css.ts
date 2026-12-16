import { createVar, style, styleVariants } from "@vanilla-extract/css"
import { media } from "../../tokens/values"
import { vars } from "../../tokens/vars.css"

/**
 * The emblem's size, the wordmark's cap height, and the gap between them; the sizes below set
 * them, and the header's island sets them again for the lockup it holds.
 */
export const emblem = createVar()
export const cap = createVar()
export const gap = createVar()

export const root = style({
  display: "inline-flex",
  alignItems: "center",
  gap,
  flex: "none",
  color: "inherit",
  textDecoration: "none",
})

export const size = styleVariants({
  // The header of round 10: a 4.3 rem emblem beside a wordmark of 1.3 rem cap height, smaller
  // between 960 and 1280 px and on phones.
  header: {
    vars: { [emblem]: "4.3rem", [cap]: "1.3rem", [gap]: "1rem" },
    "@media": {
      [media.mediumHeader]: { vars: { [emblem]: "3.9rem", [cap]: "1.12rem" } },
      [media.narrow]: { vars: { [emblem]: "3.1rem", [cap]: "0.98rem", [gap]: "0.7rem" } },
    },
  },
  // The footer's small lockup.
  footer: { vars: { [emblem]: "3rem", [cap]: "1.05rem", [gap]: "0.8rem" } },
})

export const emblemImage = style({
  display: "block",
  flex: "none",
  width: emblem,
  height: emblem,
})

/** In the header the emblem casts a small shadow and sits out by a hair; in the footer it lies flat. */
export const seal = style({
  filter: vars.shadow.seal,
  // A disc set flush with a straight edge reads as indented, and the emblem files have a hair of
  // margin inside, so it is pushed out by a few per cent of its own width (draft, round 10).
  translate: "-4.5% 0",
})

export const wordmarkImage = style({ display: "block", height: cap, width: "auto" })

/**
 * The name as live text: Cinzel Hellenic capitals at the lockup's proportions, whose cap height
 * is 0.74 of the font size; the tracking after the last letter is taken back.
 */
export const wordmarkText = style({
  display: "block",
  fontFamily: vars.font.inscription,
  fontWeight: vars.weight.regular,
  fontSize: `calc(${cap} / 0.74)`,
  lineHeight: 1,
  letterSpacing: vars.caps.wordmark,
  marginRight: `calc(-1 * ${vars.caps.wordmark})`,
  textTransform: "uppercase",
  whiteSpace: "nowrap",
})

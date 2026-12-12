/**
 * Grounds a part of a page can stand on. The stone page is the default on `:root`; a chapter in
 * terracotta or forest green, or a zone of the footer, takes one of these classes, which set the
 * `surface` tokens again for everything inside and paint the ground.
 */
import { assignVars, style, styleVariants } from "@vanilla-extract/css"
import { vars } from "./vars.css"
import { overlay, palette, stoneSurface, type SurfaceValues } from "./values"

const forestTile = 'url("../assets/surfaces/forest.jpg") 0 0 / 20rem'
const clayTile = 'url("../assets/surfaces/clay.jpg") 0 0 / 30rem'

/** The values of each ground. `stone` is the page; the others are chapters and footer zones. */
export const surfaceValues = {
  stone: stoneSurface,
  /** Terracotta: the fired-clay panels that carry measurements. */
  clay: {
    ground: `${overlay("rgba(122, 44, 20, 0.6)")}, ${clayTile}, #86361d`,
    groundColor: "#86361d",
    ink: "#f8f2e4",
    inkSoft: "#fbece0",
    link: "#f8f2e4",
    linkHover: "#fff8ef",
    label: "#fbece0",
    accent: "#fff3e6",
    onAccent: palette.clayDeep,
    accentHover: "#ffffff",
    line: palette.clayLight,
    rule: "rgba(255, 236, 220, 0.36)",
    focus: "#f7f0e1",
    sign: "#fff8ef",
    signLine: "rgba(255, 248, 239, 0.55)",
    signHover: "#ffffff",
  },
  /** Forest green with its cloth: the arrival and the close. */
  forest: {
    ground: `${overlay("rgba(44, 58, 37, 0.74)")}, ${forestTile}, ${palette.greenDeep}`,
    groundColor: palette.greenDeep,
    ink: "#f4efe1",
    inkSoft: "#ece7d6",
    link: "#f4efe1",
    linkHover: palette.clayLight,
    label: palette.greenLight,
    accent: palette.clayLight,
    onAccent: "#2b170c",
    accentHover: "#fff3e6",
    line: palette.clayLight,
    rule: "rgba(200, 212, 162, 0.42)",
    focus: palette.clayLight,
    sign: "#f9cbb0",
    signLine: "rgba(249, 203, 176, 0.5)",
    signHover: "#fff8ef",
  },
  /** The darker, untextured green of the footer's upper zone. */
  forestDark: {
    ground: palette.greenDarker,
    groundColor: palette.greenDarker,
    ink: "#d9d6c6",
    inkSoft: "#c9c6b6",
    link: "#f1ecdd",
    linkHover: palette.clayLight,
    label: palette.greenLight,
    accent: palette.clayLight,
    onAccent: "#2b170c",
    accentHover: "#fff3e6",
    line: palette.clayLight,
    rule: "rgba(241, 236, 221, 0.35)",
    focus: palette.clayLight,
    sign: "#f1ecdd",
    signLine: "rgba(241, 236, 221, 0.35)",
    signHover: palette.clayLight,
  },
  /** Wax brown: the footer's base line. */
  wax: {
    ground: palette.wax,
    groundColor: palette.wax,
    ink: "#d8cdbb",
    inkSoft: palette.waxDim,
    link: "#efe5d3",
    linkHover: palette.clayLight,
    label: palette.waxDim,
    accent: palette.clayLight,
    onAccent: "#2b170c",
    accentHover: "#fff3e6",
    line: palette.clayLight,
    rule: "rgba(239, 229, 211, 0.3)",
    focus: palette.clayLight,
    sign: "#efe5d3",
    signLine: "rgba(239, 229, 211, 0.3)",
    signHover: palette.clayLight,
  },
} satisfies Record<string, SurfaceValues>

export type SurfaceTone = keyof typeof surfaceValues

const painted = style({ background: vars.surface.ground, color: vars.surface.ink })

/** One class per ground: it sets the surface tokens and paints the ground and the ink. */
export const surface = styleVariants(surfaceValues, (values) => [painted, { vars: assignVars(vars.surface, values) }])

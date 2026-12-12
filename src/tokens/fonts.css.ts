/**
 * The faces of the four type roles.
 *
 * - Cinzel Hellenic ships with this package under the SIL Open Font License.
 * - Elena is licensed and is never part of this repository: it is loaded from the Sebastian
 *   Software asset host, regular and italic, Latin only. While it loads, or where it cannot,
 *   "Elena Fallback" stands in: Georgia scaled to Elena's metrics, so lines do not jump.
 * - Elena has no Greek. Greek in the voice face is set in Georgia on purpose ("Elena Greek"),
 *   upright and in its true italic, scaled like the stand-in.
 */
import { globalFontFace } from "@vanilla-extract/css"

globalFontFace("Cinzel Hellenic", {
  src: 'url("../../CinzelHellenic-Regular.woff2") format("woff2")',
  // One weight; declared for the whole range so a bold heading shows the regular cut, not a fake bold.
  fontWeight: "100 900",
  fontStyle: "normal",
  fontDisplay: "swap",
})

const ELENA = "https://assets.sebastian-software.com/fonts/Elena"
const LATIN =
  "U+20-7E, U+A0-AC, U+AE-17E, U+192, U+1FA-1FF, U+218-21B, U+312, U+315, U+326, U+1E80-1E85, U+1EF2-1EF3, U+2013-2014, U+2018-201A, U+201C-201E, U+2020-2022, U+2026, U+2030, U+2039-203A, U+2044, U+20AC, U+FB01-FB02"
const EXTENDED =
  "U+2C6-2C7, U+2D8-2DD, U+3C0, U+2113, U+2116, U+2122, U+2126, U+212E, U+2153-2154, U+215B-215E, U+2202, U+2206, U+220F, U+2211-2212, U+221A, U+221E, U+222B, U+2248, U+2260, U+2264-2265, U+25CA"

const elena = [
  { fontStyle: "normal", file: "Elena-Regular-latin-0337305f52e6.woff2", unicodeRange: LATIN },
  { fontStyle: "normal", file: "Elena-Regular-extended-444e482ffe25.woff2", unicodeRange: EXTENDED },
  { fontStyle: "italic", file: "Elena-RegularItalic-latin-3fd5dd9d7958.woff2", unicodeRange: LATIN },
  { fontStyle: "italic", file: "Elena-RegularItalic-extended-88f4d0f248fa.woff2", unicodeRange: EXTENDED },
] as const

globalFontFace(
  "Elena",
  elena.map(({ fontStyle, file, unicodeRange }) => ({
    src: `url("${ELENA}/${file}") format("woff2")`,
    fontStyle,
    fontWeight: "400",
    fontDisplay: "swap",
    unicodeRange,
  })),
)

/** Georgia at Elena's size and line metrics. */
const ELENA_METRICS = {
  sizeAdjust: "83.5%",
  ascentOverride: "107.8%",
  descentOverride: "29.9%",
  lineGapOverride: "0%",
} as const

globalFontFace("Elena Fallback", { src: 'local("Georgia"), local("Times New Roman")', ...ELENA_METRICS })

const GREEK = "U+370-3FF, U+1F00-1FFF"
globalFontFace("Elena Greek", [
  {
    src: 'local("Georgia"), local("Noto Serif"), local("Times New Roman")',
    fontStyle: "normal",
    fontWeight: "400",
    unicodeRange: GREEK,
    ...ELENA_METRICS,
  },
  {
    src: 'local("Georgia Italic"), local("Georgia-Italic"), local("Noto Serif Italic"), local("NotoSerif-Italic"), local("Times New Roman Italic"), local("TimesNewRomanPS-ItalicMT")',
    fontStyle: "italic",
    fontWeight: "400",
    unicodeRange: GREEK,
    ...ELENA_METRICS,
  },
])

/** The host Elena comes from, for a `<link rel="preconnect" crossorigin>` in the page head. */
export const FONT_HOST = "https://assets.sebastian-software.com"

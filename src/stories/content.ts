// Sample content for the stories: the Palamedes page of the draft, and the same at the length of a
// German page. The components hold none of it.
import palamedesEmblem from "../../marks/palamedes/mark-on-dark.svg"
import terminaroEmblem from "../../marks/terminaro/mark-on-dark.svg"
import palamedesWordmark from "./assets/palamedes-wordmark.svg"
import palamedesWordmarkOnDark from "./assets/palamedes-wordmark-on-dark.svg"
import type { HeaderLanguage, HeaderLink } from "../components/Header/Header"

export const emblems = { palamedes: palamedesEmblem, terminaro: terminaroEmblem }
export const wordmarks = { palamedes: palamedesWordmark, palamedesOnDark: palamedesWordmarkOnDark }

export const links: HeaderLink[] = [
  { label: "Frameworks", href: "#frameworks" },
  { label: "Architecture", href: "#architecture" },
  { label: "Guides", href: "#guides" },
  { label: "Docs", href: "#docs" },
]

/** German runs about a third longer; these run longer still. */
export const linksLong: HeaderLink[] = [
  { label: "Framework-Übersicht", href: "#frameworks" },
  { label: "Architektur", href: "#architecture" },
  { label: "Anleitungen", href: "#guides" },
  { label: "Dokumentation", href: "#docs" },
]

export const languages: HeaderLanguage[] = [
  { code: "en", label: "English", href: "#en", current: true },
  { code: "de", label: "Deutsch" },
  { code: "fr", label: "Français" },
  { code: "es", label: "Español" },
  { code: "it", label: "Italiano" },
  { code: "el", label: "Ελληνικά" },
]

export const languagesGerman: HeaderLanguage[] = [
  { code: "en", label: "English", href: "#en" },
  { code: "de", label: "Deutsch", href: "#de", current: true },
  { code: "fr", label: "Français" },
  { code: "es", label: "Español" },
  { code: "it", label: "Italiano" },
  { code: "el", label: "Ελληνικά" },
]

export const germanLabels = { language: "Sprache", unavailable: "noch nicht verfügbar", menu: "Menü" }

/**
 * Pseudo-localization as the draft checked it: every vowel doubled, which makes English text about
 * a third longer while it stays readable.
 */
export const pseudo = (text: string) => text.replace(/[aeiouAEIOU]/g, (vowel) => vowel + vowel.toLowerCase())

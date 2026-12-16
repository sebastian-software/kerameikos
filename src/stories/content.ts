// Sample content for the stories: the Palamedes page of the draft, and the same at the length of a
// German page. The components hold none of it.
import palamedesEmblem from "../../marks/palamedes/mark-on-dark.svg"
import palamedesSmallEmblem from "../../marks/palamedes/mark-small-on-dark.svg"
import terminaroEmblem from "../../marks/terminaro/mark-on-dark.svg"
import palamedesWordmark from "./assets/palamedes-wordmark.svg"
import palamedesWordmarkOnDark from "./assets/palamedes-wordmark-on-dark.svg"
import type { HeaderLanguage, HeaderLink } from "../components/Header/Header"

export const emblems = { palamedes: palamedesEmblem, palamedesSmall: palamedesSmallEmblem, terminaro: terminaroEmblem }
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

const repo = "https://github.com/sebastian-software/palamedes"

/** The draft's footer, as props. */
export const footer = {
  line: "Open-source i18n tooling for TypeScript and Rust applications.",
  family: ["Part of the ", "Kerameikos product family", ". The photographs are generated brand images, not documentation."],
  columns: [
    {
      title: "Product",
      links: [
        { label: "Get started", href: "#get-started" },
        { label: "Frameworks", href: "#frameworks" },
        { label: "Guides", href: "#guides" },
        { label: "Docs", href: "#docs" },
        { label: "Benchmarks", href: "#proof" },
        { label: "Comparison", href: "#compare" },
      ],
    },
    {
      title: "Project",
      links: [
        { label: "GitHub", href: repo, external: true, github: true },
        { label: "npm", href: "https://www.npmjs.com/package/@palamedes/core", external: true },
        { label: "Decisions", href: "#decisions" },
        { label: "Blog", href: "#blog" },
        { label: "Release notes", href: "#release-notes" },
        { label: "License", href: `${repo}/blob/main/README.md#license`, external: true, note: "MIT OR Apache-2.0" },
      ],
    },
  ],
  copyright: "© 2025–2026 Sebastian Software GmbH",
  legal: [
    { label: "Imprint", href: "https://sebastian-software.com/imprint" },
    { label: "Privacy", href: "https://sebastian-software.com/privacy" },
  ],
  built: "Built on December 11, 2026",
}

/** The same footer at the length of a German page. */
export const footerGerman = {
  line: "Open-Source-Werkzeuge für die Internationalisierung von TypeScript- und Rust-Anwendungen.",
  family: ["Teil der ", "Kerameikos-Produktfamilie", ". Die Fotografien sind generierte Markenbilder und keine Dokumentation."],
  columns: [
    {
      title: "Produkt",
      links: [
        { label: "Erste Schritte", href: "#get-started" },
        { label: "Framework-Übersicht", href: "#frameworks" },
        { label: "Anleitungen", href: "#guides" },
        { label: "Dokumentation", href: "#docs" },
        { label: "Leistungsmessungen", href: "#proof" },
        { label: "Vergleich mit Alternativen", href: "#compare" },
      ],
    },
    {
      title: "Projekt",
      links: [
        { label: "GitHub", href: repo, external: true, github: true },
        { label: "npm", href: "https://www.npmjs.com/package/@palamedes/core", external: true },
        { label: "Architekturentscheidungen", href: "#decisions" },
        { label: "Blog", href: "#blog" },
        { label: "Versionshinweise", href: "#release-notes" },
        { label: "Lizenz", href: `${repo}/blob/main/README.md#license`, external: true, note: "MIT OR Apache-2.0" },
      ],
    },
  ],
  copyright: "© 2025–2026 Sebastian Software GmbH",
  legal: [
    { label: "Impressum", href: "https://sebastian-software.com/imprint" },
    { label: "Datenschutzerklärung", href: "https://sebastian-software.com/privacy" },
  ],
  built: "Erstellt am 11. Dezember 2026",
}

export const signUp = {
  heading: "Palamedes news by email",
  closedNote: "The list is not open yet.",
}

export const signUpGerman = {
  heading: "Palamedes-Neuigkeiten per E-Mail",
  closedNote: "Die Liste ist noch nicht geöffnet.",
  labels: { field: "E-Mail-Adresse", button: "Anmelden" },
  messages: {
    empty: "Bitte zuerst eine E-Mail-Adresse eingeben.",
    invalid: "Das sieht nicht nach einer E-Mail-Adresse aus.",
    placeholder: "Danke für Ihr Interesse. Die Liste ist noch nicht geöffnet, daher wurde nichts gespeichert.",
  },
}

/** The draft's sender band, as props. */
export const sender = {
  statement:
    "Palamedes is built and maintained by Sebastian Software GmbH. If you would like help fitting it into your application, Sebastian Consulting is where to ask.",
  software: { link: { label: "Open-source projects", href: "https://oss.sebastian-software.com" } },
  consulting: {
    note: "TypeScript, React, Rust, and agentic software development.",
    link: { label: "Work with us", href: "https://sebastian-consulting.com/" },
  },
}

export const senderGerman = {
  statement:
    "Palamedes wird von der Sebastian Software GmbH entwickelt und gepflegt. Wenn Sie Unterstützung bei der Einbindung in Ihre Anwendung wünschen, ist Sebastian Consulting die richtige Adresse.",
  software: { link: { label: "Open-Source-Projekte", href: "https://oss.sebastian-software.com" } },
  consulting: {
    note: "TypeScript, React, Rust und agentische Softwareentwicklung.",
    link: { label: "Zusammenarbeit anfragen", href: "https://sebastian-consulting.com/" },
  },
}

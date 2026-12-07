import nextLogo from "./art/frameworks/nextjs-icon.svg?url"
import tanstackLogo from "./art/frameworks/tanstack-icon.svg?url"
import solidLogo from "./art/frameworks/solid.svg?url"
import wakuLogo from "./art/frameworks/waku-icon.png?url"
import routerLogo from "./art/frameworks/react-router-icon.svg?url"
import remixLogo from "./art/frameworks/remix-icon.svg?url"
import vueLogo from "./art/frameworks/vue.svg?url"
import nuxtLogo from "./art/frameworks/nuxt.svg?url"
import svelteLogo from "./art/frameworks/svelte.svg?url"
import kitLogo from "./art/frameworks/sveltekit.svg?url"

export const proofRepo = "https://github.com/sebastian-software/palamedes"
export const fragmentDemo = "https://palamedes.dev/message-splitting"

export const stages = [
  { title: "Write", icon: "write", text: "Put the source sentence where the interface uses it." },
  { title: "Extract", icon: "extract", text: "Run pmds extract to update the language catalogs." },
  { title: "Translate", icon: "translate", text: "Review the translated wording in a PO file." },
  { title: "Compile", icon: "compile", text: "Build translations for the app to load." },
] as const

export const germanCatalog = [
  "#: src/TripCard.tsx",
  'msgid "Your trip starts tomorrow."',
  'msgstr "Deine Reise beginnt morgen."',
].join("\n")

export const frameworks = [
  { name: "Next.js", slug: "nextjs", logo: nextLogo },
  { name: "TanStack Start", slug: "tanstack", guide: "tanstack-start", logo: tanstackLogo },
  { name: "Solid", slug: "solid", logo: solidLogo },
  { name: "Waku", slug: "waku", logo: wakuLogo },
  { name: "React Router", slug: "react-router", logo: routerLogo },
  { name: "Remix", slug: "remix", guide: "remix-v3", logo: remixLogo },
  { name: "Vue", slug: "vue", logo: vueLogo },
  { name: "Nuxt", slug: "nuxt", logo: nuxtLogo },
  { name: "Svelte", slug: "svelte", logo: svelteLogo },
  { name: "SvelteKit", slug: "sveltekit", logo: kitLogo },
] as const

export const strategies = [
  { key: "cookie", title: "Cookie", before: "example.com/booking", locale: "", after: "", benefit: "Remembers a visitor’s choice without changing the address.", cost: "The same link can open in different languages." },
  { key: "route", title: "Route", before: "example.com/", locale: "de", after: "/booking", benefit: "A shared link keeps the language in the path.", cost: "Your router handles the language prefix." },
  { key: "subdomain", title: "Subdomain", before: "", locale: "de", after: ".example.com/booking", benefit: "Each language gets its own host under one registered domain.", cost: "Each language host needs DNS and server setup." },
  { key: "tld", title: "Domain", before: "example.", locale: "de", after: "/booking", benefit: "Each market gets a recognizable country domain.", cost: "Your team maintains multiple registered domains." },
] as const

export type Strategy = (typeof strategies)[number]["key"]
export function demoHref(framework: string, strategy: Strategy) {
  switch (strategy) {
    case "cookie": return `https://${framework}-cookie.examples.palamedes.dev`
    case "route": return `https://${framework}-route.examples.palamedes.dev/de`
    case "subdomain": return `https://de.${framework}-subdomain.examples.palamedes.dev`
    case "tld": return `https://${framework}.examples.palamedes-i18n.de`
  }
}

export const tools = ["Palamedes", "Lingui", "i18next", "next-intl"]
export const comparisons = [
  ["Message identity", "Source text + context", "Source text or IDs", "Keys + namespaces", "Namespaced keys"],
  ["Catalog format", "Gettext PO / FCL", "Gettext PO", "JSON resources", "JSON messages"],
  ["Locale routing", "Your app’s router", "Your app’s router", "Chosen integration", "Built-in routing"],
] as const

export const questions = [
  ["Where do translators work?", "Palamedes writes source-string-first gettext PO catalogs in your repository. Translators can edit them directly or use a tool that imports and exports PO files."],
  ["Can we keep our current router?", "Yes. Your application resolves the locale from a cookie, route, subdomain, or domain. The integration receives the active locale."],
  ["Does the local workflow need a hosted service?", "No account is needed for the open-source CLI and packages. You can connect the resulting catalogs to the localization tools your team already uses."],
] as const

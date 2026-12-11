# Palamedes — facts and copy sources for the page drafts

Everything on a draft page must trace to this sheet. No invented quotes,
testimonials, customer names, numbers, or outcomes. Keep each number's scope
note next to it. Page language: US English.

## What it is

- Open-source i18n tooling for TypeScript applications (and, in Preview, Rust
  applications). Write messages next to the code, keep translations in the
  repository, one Rust-powered local toolchain from extraction to compiled
  catalogs. License MIT OR Apache-2.0. No account, no hosted service.
- Current release: Palamedes 2.0. Maintained by Sebastian Software GmbH.
- Promise (four words): **Just write the sentence.**
- Design-goal line: **Clear. Complete. Fast. Pick three.**
- Reader: TypeScript developers and tech leads choosing i18n tooling. Skeptical,
  read docs and benchmarks first, care about long-term maintainability. They may
  never have used i18n tooling.
- Thesis: a typical key-based setup makes you maintain a second codebase next to
  your app — a name for every text, a file per language, glue for every
  framework. Palamedes keeps the sentence as the source and lets the toolchain
  do the bookkeeping. Design goal: i18n as a foundation, not a recurring
  migration (a goal, never a guarantee).
- It is NOT a hosted translation management system and does not machine- or
  AI-translate text. Say "complete local workflow", not just "complete".

## The example sentence (use this one everywhere)

Source: `Your trip starts tomorrow.`

| Locale | Text |
| --- | --- |
| en | Your trip starts tomorrow. |
| de | Deine Reise beginnt morgen. |
| es | Tu viaje empieza mañana. |
| fr | Votre voyage commence demain. |
| ja | 旅は明日から始まります。 |
| ar (rtl) | رحلتك تبدأ غدًا. |

Plural: `# seat left` / `# seats left` → de `# Platz frei` / `# Plätze frei`.

### Real artifacts (quote verbatim)

What you write — `src/TripCard.tsx`:

```tsx
import { Plural, Trans } from "@palamedes/react/macro"

export function TripCard({ seats }: { seats: number }) {
  return (
    <article>
      <h3><Trans>Your trip starts tomorrow.</Trans></h3>
      <p><Plural value={seats} one="# seat left" other="# seats left" /></p>
    </article>
  )
}
```

After `pmds extract` — `src/locales/de.po` (translated):

```po
#: src/TripCard.tsx
msgid "Your trip starts tomorrow."
msgstr "Deine Reise beginnt morgen."

#: src/TripCard.tsx
msgid "{seats, plural, one {# seat left} other {# seats left}}"
msgstr "{seats, plural, one {# Platz frei} other {# Plätze frei}}"
```

Your component after the build:

```tsx
import { getI18n } from "@palamedes/runtime"

export function TripCard({ seats }: { seats: number }) {
  return (
    <article>
      <h3><Trans id="rPAYxZI1G3I" /></h3>
      <p>{getI18n()._("vqH_FEPt0Hs", { seats })}</p>
    </article>
  )
}
```

The German catalog after the build (formatted for reading):

```js
// locales/de — compiled while you build
const one = (v, r, p) => r.join(r.pound(p), " Platz frei")
const other = (v, r, p) => r.join(r.pound(p), " Plätze frei")
const seats = (v, r) => r.plural(v, "seats", 0, "plural", { one, other })

export const messages = defineCompiledCatalog({
  rPAYxZI1G3I: "Deine Reise beginnt morgen.",
  vqH_FEPt0Hs: seats,
})
```

CLI: `pmds extract` (also watches), catalog drift check, authoring lint
(`pmds lint <files> --json --fail-on warning`), ICU audit, translation coverage,
semantic catalog merge and a Git merge driver.

## How one sentence travels (six stops, existing site copy you may rework)

1. You write a sentence, not a key. Wrap visible text in `<Trans>`, counts in
   `<Plural>`. Anyone reviewing the pull request can check the copy right there.
2. One command finds every sentence. `pmds extract` reads all source files in
   parallel and collects every message into one catalog per language. New
   sentences appear, deleted ones are marked obsolete, nobody copies text by hand.
3. Translators get a real file, not your codebase. A plain `.po` file per
   language in your repository (gettext, in use since the 1990s): original
   sentence, translation, and where it came from. Translation tools open it,
   Git diffs it, no vendor dependency.
4. Your build turns sentences into tiny functions. Each `<Trans>` becomes a
   short ID; each translation becomes ready-to-run JavaScript. A broken message
   fails the build instead of a visitor's page. The browser ships no message parser.
5. Each screen loads only its own words. Translations ship together with the
   code of the screen that uses them. On the server, all requests share one
   copy of each language's catalog.
6. Your visitor simply reads their language. Right words in server-rendered
   HTML, they survive hydration, and follow into server actions.

## What changes (typical key-based setup → with Palamedes)

| Task | Typical key-based setup | With Palamedes |
| --- | --- | --- |
| Writing UI text | Invent a key like `checkout.cta_v2`, then type the text into a JSON file. | Write the sentence in the component. That's it. |
| Keeping languages in sync | Copy new keys into every language file by hand. Old ones linger forever. | One command adds new sentences to every catalog and flags the deleted ones. |
| What translators receive | Keys and JSON, often without a hint where the text appears. | The full sentence and the component it lives in, in a standard .po file. |
| What the browser downloads | Often every message of a language, with message syntax interpreted at runtime. | Compiled messages for the screens that are actually open. Nothing to parse. |
| Framework wiring | Your own loaders, providers, and middleware for server and client. | A first-party adapter for your framework, tested as a real app. |

Describe the key-based setup generally; never attribute it to one named library.

## Framework wiring (the hard part)

"The hard part isn't translating. It's the wiring." Frameworks run components
on the server, in the browser, and inside server actions. Four moments:
the page is rendered (adapter knows the visitor's language, loads that catalog
once, shared by every request) → HTML arrives translated (no flash of English)
→ the page comes alive (same words survive hydration; later screens bring their
own messages) → a server action replies (still in the visitor's language).

Integrations: Next.js, TanStack Start, React Router, Waku, Remix 3, Solid /
SolidStart, Vite (incl. MDX). Preview: Vue 3, Svelte 5, Nuxt, SvelteKit, Rust
applications (text, display arguments, string selects, cardinal/ordinal
plurals). Backends: Hono, Express, custom Node servers. Also Node CLIs.
Do not add release-tier badges on the home page, but never call a Preview
integration "stable".

URL strategies (your router keeps control): Cookie `example.com/booking` ·
Route `example.com/de/booking` · Subdomain `de.example.com/booking` · Domain
`example.de/booking`.

## Proof — verified against the Palamedes repository on 2026-12-11

Extraction + catalog update, cold, realistic corpus (1,500 files, 6,000
messages), median of 7 runs, local Mac recording (darwin/arm64, Node v24.19.0),
report dated 2026-08-14, `benchmarks/e2e-workflow/results/latest.md`:

| Tool | Median | Scope |
| --- | ---: | --- |
| Palamedes | 72.55 ms | extract + catalog update |
| React Intl | 424.33 ms | extraction only — narrower scope, not like-for-like |
| Lingui | 2,199.62 ms | extract + catalog update |
| General Translation | 5,107.94 ms | extract + catalog update |
| i18next-cli | 5,817.65 ms | extract + catalog update |
| fbtee | 7,262.88 ms | collect + two-catalog update (two CLI commands) |

Allowed summary: "72.55 ms where four same-scope tools took 2.2–7.3 s on the
same project". Do not print speed-up factors larger than the table supports
and do not write "blazingly fast".

Browser runtime, client imports after tree-shaking, production minified,
measured 2026-12-08 (`benchmarks/browser-runtime/results.json`). Excludes
framework, host bootstrap, catalogs, and Intl polyfills:

| Profile | Gzip | Brotli |
| --- | ---: | ---: |
| Core (Vue, Nuxt, Svelte, SvelteKit, TypeScript) | 5.07 kB | 4.48 kB |
| React | 5.84 kB | 5.17 kB |
| Solid | 5.57 kB | 4.94 kB |
| Remix | 5.68 kB | 5.05 kB |

Server memory, 8 locales × 2,000 messages, 2,000 retained requests, measured
2026-09-11 (`benchmarks/server-catalog/2026-09-11.json`): shared catalog
retains 2.75 MiB; a copied map per request retains 190.6 MiB.

Inspectable evidence: 24 example apps in the repository (six frameworks ×
four URL strategies: Next.js, React Router, Remix, Solid, TanStack Start, Waku
× cookie, route, subdomain, domain), plus a Node backend example and a Vite
MDX example; 31 written architecture decisions (ADRs), including rejected
alternatives; checked-in benchmarks with methodology.

NOTE: the earlier Inschrift prototype showed different numbers (71.96 ms,
3.87 kB, 2.97 MiB). They could not be traced to the repository. Use the
numbers above.

## When Palamedes is not the right choice (keep this honesty)

- You build with Angular — no adapter.
- You ship React Native — no adapter (fbtee, Lingui, i18next support it).
- You require zero i18n JavaScript in the browser — Palamedes uses a small runtime.
- You want the i18n library to own routing (next-intl does) — Palamedes leaves
  URLs to your router on purpose.

## Origin and ownership

- Third generation of i18n tooling from Sebastian Werner — after qooxdoo's
  gettext-style tooling and an enterprise migration of thousands of hardcoded
  strings to Lingui. Lesson each time: a shortcut that feels good on the first
  screen becomes a migration two years later.
- Real quote (maintainer, from the blog post "The third time I built
  JavaScript i18n tooling"): "If the model feels boring in the right way,
  Palamedes is doing its job." — Sebastian Werner, maintainer. This is the
  only quotation allowed.
- Your translations stay yours: plain gettext .po files in your repository.
- The name: Greek legend credits Palamedes with inventing letters of the
  alphabet (one telling: he read them from cranes in flight) — a fitting patron
  for software that teaches applications new languages.

## FAQ material

- Production use: 2.0 is published on npm; start with the framework guide and
  its checked example.
- Translators: work with the .po catalogs directly or through the import/export
  path of a chosen TMS.
- Migration: Lingui migration guide and agent skill (Next.js, Vite/React)
  preserve existing PO translations; other stacks need their own assessment.

## Actions and links

Primary: "Find your starting point" → https://palamedes.dev/frameworks
Secondary: "Browse the source" → https://github.com/sebastian-software/palamedes
Others: docs https://palamedes.dev/docs · proof https://palamedes.dev/proof ·
architecture https://palamedes.dev/architecture · compare
https://palamedes.dev/compare · first translation
https://palamedes.dev/docs/first-working-translation · release notes
https://palamedes.dev/docs/release-notes-v2 · blog post
https://palamedes.dev/blog/the-third-time-i-built-javascript-i18n-tooling
Install hint if needed: `npm install @palamedes/react` is NOT verified as the
full setup — link to the guide instead of printing an install recipe.

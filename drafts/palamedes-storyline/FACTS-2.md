# Palamedes — additional verified facts and link targets (round 3)

Adds to `FACTS.md`. Verified against the Palamedes repository on 2026-12-11
(README, `docs/*.md`, `site/app/data/*.ts`, `site/app/routes/`). Same rules:
no invented quotes, numbers, outputs, or API examples. Where a command is
named, print only the command, never made-up output.

## Link targets (routes that exist in the site sources)

Base `https://palamedes.dev`. Taken from the repository's route files; not
checked against the live site.

- Start: `/get-started`, `/docs/first-working-translation`, `/docs/nextjs-first-run`
- Frameworks hub `/frameworks`; guides: `/frameworks/nextjs`,
  `/frameworks/tanstack-start`, `/frameworks/react-router`, `/frameworks/waku`,
  `/frameworks/remix-v3`, `/frameworks/solid`, `/frameworks/vite`,
  `/frameworks/vue`, `/frameworks/nuxt`, `/frameworks/svelte`, `/frameworks/sveltekit`
- Topics: `/icu-messageformat`, `/i18n-performance`, `/message-splitting`,
  `/locale-routing`, `/react-server-components-i18n`
- Evidence: `/proof`, `/architecture`, `/decisions` (the ADRs)
- Comparison hub `/compare`; pages: `/compare/lingui`, `/compare/i18next`,
  `/compare/next-intl`, `/compare/react-intl`, `/compare/fbtee`,
  `/compare/paraglide`, `/compare/tolgee`, `/compare/intlayer`
- Docs: `/docs/cli`, `/docs/configuration`, `/docs/catalog-formats`,
  `/docs/pseudo-localization`, `/docs/locale-strategies`,
  `/docs/backend-servers`, `/docs/mdx`, `/docs/rust-applications`,
  `/docs/migrate-from-lingui`, `/docs/agent-skill`, `/docs/stability`,
  `/docs/security`, `/docs/telemetry`, `/docs/troubleshooting`,
  `/docs/release-notes-v2`, `/docs/migration-v2`, `/docs/platform-support`
- `/api-reference`, `/blog`,
  `/blog/the-third-time-i-built-javascript-i18n-tooling`
- Source: `https://github.com/sebastian-software/palamedes`; MDX live demo
  `https://vite-mdx.examples.palamedes.dev`

## What a message can say (station I)

- Macros cover interpolation, plurals, selects, and rich text. In JSX: the
  `<Trans>`, `<Plural>`, `<Select>` components; the `t` macro for places JSX
  children cannot reach (attributes such as `alt` or `aria-label`) and for
  non-JSX code (loaders, server functions).
- Identity is `message + context`: the same wording with a different context
  stays two messages.
- The message language is ICU MessageFormat throughout — not an opt-in plugin.
  Nested selectors are covered by a fixture that compares messages at each
  stage; unsupported formatters fail loudly instead of silently degrading.
  → `/icu-messageformat`

## What the CLI checks (station II and "over time")

`pmds` is one native executable (npm package `@palamedes/cli`). Commands that
exist (print the command only):

- `pmds extract` — collect messages, update catalogs; `pmds extract --watch`
  while you work; `pmds extract --check` fails in CI when catalogs have drifted
  from the source.
- `pmds lint` — authoring checks on source files;
  `pmds lint <files> --json --fail-on warning` for changed files (useful for
  coding agents).
- `pmds audit` — machine-readable catalog audit: missing translations, stale
  entries, metadata drift, ICU compatibility.
- `pmds report` — translation coverage per locale; `--fail-if-below` exists.
- `pmds catalog merge-driver` — a Git merge driver that resolves catalog
  conflicts by meaning, not by line.
- `pmds catalog convert`, `pmds catalog compile` also exist.
- The CLI's own output is localized (English, German, Spanish, French).
→ `/docs/cli`

Why native: bundlers, compilers, linters, and formatters went native years ago
(esbuild, SWC, Oxc, Biome, Rolldown); extraction is the same kind of work. One
Rust core extracts, updates, checks, and compiles for every adapter.
→ `/i18n-performance`

## Catalogs and translators (station III)

- Two storage formats: PO (`.po`, the default: familiar, human-editable,
  gettext tools open it) and FCL (`.fcl`, "Ferrocat Catalog Lines", canonical,
  generated, merge-friendly). Catalog order is deterministic (sorted), so diffs
  stay small. → `/docs/catalog-formats`
- Translators work with the catalogs directly or through the import/export
  path of a chosen TMS; fidelity depends on that product.
- Palamedes is not a hosted TMS and does not machine- or AI-translate.
- Before translations exist: a `pseudo-locale` generates a pseudo-localized
  testing locale; `fallback-locales` define which locale chain fills missing
  messages. Both live in `palamedes.yaml`. → `/docs/pseudo-localization`

## Runtime and delivery (stations IV–VI)

- Compiled messages, no runtime ICU parser: compilation checks ICU and emits
  executable messages; runtimes do not parse it during rendering.
- Translation fragments follow your code: browser adapters load a module's
  message dependencies before it runs; lazy modules bring their additional
  fragments. → `/message-splitting`
- Shared catalogs, isolated requests: servers load the active locale's catalog
  on demand and share its immutable messages; each request keeps its own
  locale and formatter state.
- Server Components: most i18n libraries resolve messages through React
  Context, a client-tree mechanism. Palamedes resolves through request scope:
  one accessor (`getI18n()`) on the server and in the browser. "It never asks
  React for the active instance. It asks the request." Works in Waku as well
  as Next.js. → `/react-server-components-i18n`
- URL strategies: cookie (one URL for all locales; good for signed-in apps),
  route segment (`/de/…`; indexable, the usual default for public content),
  subdomain (`de.example.com`), top-level domain (`product.com` →
  `product.de`), and explicit language domains (`my-product.com` →
  `mein-produkt.de`, each language mapped to a complete hostname). The four
  first ones have example apps; explicit domains have focused core tests.
  → `/locale-routing`, `/docs/locale-strategies`
- SSR hardening checklist exists (host allowlisting, cookies, CSP nonces,
  treating catalogs as code-equivalent build inputs). → `/docs/security`

## Beyond the browser

- Backend servers: request-local i18n for Hono, Express, and custom Node HTTP
  servers from the same catalogs — for emails, API-rendered HTML, small
  services. → `/docs/backend-servers`
- Node command-line tools use the same backend runtime.
- MDX documentation: `.mdx` is a first-class source format; the extractor and
  the Vite compiler read the same AST, for React and Solid. → `/docs/mdx`,
  live demo above.
- Rust applications (Preview): catalogs prepared during a Cargo build, loaded
  from files at run time; every language including English stays outside the
  executable, so compatible translation edits ship without a rebuild. Current
  subset: text, display arguments, string selects, cardinal and ordinal
  plurals; localized number/date/time formatting, rich text, and contexts are
  rejected. Crates: `palamedes-i18n`, `palamedes`, `palamedes-build`.
  → `/docs/rust-applications`

## Stability and trust

- Palamedes 2.0 is the current major. App-facing surfaces are SemVer-stable
  (since 1.0); Preview, Internal, and Reserved surfaces are named as such and
  may change faster. All packages ship in lockstep. Node.js ≥ 24.3.0.
  → `/docs/stability`, `/docs/release-notes-v2`, `/docs/migration-v2`,
  `/docs/platform-support`
- Telemetry: optional CLI usage reporting is off until you opt in
  (`pmds telemetry enable`); status and a payload preview are local
  (`pmds telemetry status`, `pmds telemetry preview`). The npm launcher,
  framework and build plugins, the APIs, and application runtimes do not
  report. → `/docs/telemetry`
- 31 written architecture decisions → `/decisions`; architecture overview
  → `/architecture`.
- Coding agents: the repository ships a portable `palamedes` skill for
  Next.js 16 App Router setup, Vite + React setup, and Lingui migration.
  Install: `npx skills add sebastian-software/palamedes --skill palamedes`.
  `llms.txt` and `llms-full.txt` are in the repository. → `/docs/agent-skill`
- Troubleshooting guide with exact error messages → `/docs/troubleshooting`

## If you already use something else (honest, one line each)

Each line is what the other project does well, from the site's own comparison
data; link each to its comparison page. Do not add "faster than X" claims
beyond the benchmark table in `FACTS.md` (only Lingui, React Intl, fbtee,
i18next-cli, and General Translation were measured).

| Project | What it does well | Page |
| --- | --- | --- |
| Lingui | The closest relative: macros in components, source strings as identity, native PO catalogs; also React Native and a published Vue adapter. | `/compare/lingui` |
| i18next | A modular core and plugin architecture for a wide range of runtimes, backends, and detectors; Angular and jQuery too. | `/compare/i18next` |
| next-intl | Deep App Router and Server Components integration; treats localized routing as part of the product. | `/compare/next-intl` |
| React Intl | The reference implementation of ICU MessageFormat in JavaScript, plus Intl polyfills. | `/compare/react-intl` |
| fbtee | A grammar-first message model: plurals, gendered pronouns, enums, lists; documents an Expo path. | `/compare/fbtee` |
| Paraglide (inlang) | Zero runtime: messages become plain functions and unused ones are tree-shaken. Wins on bundle size by construction. | `/compare/paraglide` |
| Tolgee JS SDK | A framework-independent core with React, Vue, Angular, and Svelte bindings; explicit keys and runtime-configured data. | `/compare/tolgee` |
| Intlayer | No extraction step at all; a wide adapter matrix. | `/compare/intlayer` |

Migration: a Lingui migration guide and the agent skill preserve existing PO
translations; source-string-first `.po` catalogs are often reusable after an
extraction pass, explicit-ID setups need cleanup. Other stacks need their own
assessment. → `/docs/migrate-from-lingui`

## Questions teams ask first (existing FAQ, may be shortened, keep meaning)

1. Is it ready for production use? — 2.0 is published on npm. Start with your
   framework guide and its checked example; the stability guide lists the
   support tier of each API.
2. What can I translate? — Frontend interfaces, backend content, Node CLIs,
   MDX documentation, Rust applications (Preview scope).
3. Does it replace a TMS or translate with AI? — No. It covers the complete
   local workflow for source messages and the catalogs in your repository.
4. Where do catalogs live? — In your repository, as plain files you review
   like code.
5. How do translators work with it? — Directly with the PO catalogs or via a
   TMS import/export path.
6. Can we migrate from an existing library? — Lingui: guide and agent skill.
   Other stacks: own assessment; start with the comparison.
7. Does the CLI phone home? — Not unless you opt in (see telemetry above).

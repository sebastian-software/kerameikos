# Browser runtime size

The Storybook matrix measures selected i18n client imports in production builds. Each profile includes the library's initialization and its applicable UI bindings. Browser framework peers, catalogs, app code and host bootstrap are outside the measured bundle. Absolute app sizes depend on imports, messages and delivery strategy.

All entries use Vite, Rolldown, Oxc minification, ES2022 and a single ESM output. Gzip uses level 9 on the emitted JavaScript. The table displays decimal kB. The script requires two byte-identical builds per entry and verifies the output file and external imports.

- Palamedes uses the same named imports as its [browser runtime profiles](https://github.com/sebastian-software/palamedes/tree/main/benchmarks/browser-runtime). Vue and Svelte use the shared Core client runtime. Their measurements match the Core row by construction.
- Lingui includes its Core and the relevant UI integration. The Svelte profile compiles the community adapter's `RuntimeTrans` component with Svelte's client compiler.
- [General Translation](https://github.com/generaltranslation/gt#packages) uses `initializeGTSPA` for both `gt-react` and `gt-vue`. Both builds also retain `useGT` and `T`. Vue additionally retains `Var` for variables in translated Vue components. Core measures `t`, `msg` and `getLocale` from `gt-i18n`, including ICU interpolation. The host adapter supplies initialization for Core. The Vue adapter is published as an unstable 0.x release and the Svelte adapter is available under the prerelease `samsara` tag.
- i18next includes the core library and the React, Vue or Svelte binding as applicable. The Svelte binding provides a translation store.
- FormatJS uses `@formatjs/intl` for Core and `react-intl` for React. Both use the [documented build for precompiled messages](https://formatjs.github.io/docs/guides/performance/#remove-the-parser-40-smaller).
- fbtee uses its scoped runtime, React provider and translation hook.
- The Solid profile targets Solid 2. The current Lingui package declares Solid 1 support. The Solid i18next adapter for Solid 2 declares i18next 25 and 26 support. The measured i18next profiles use version 27.
- [Vue I18n](https://vue-i18n.intlify.dev/guide/advanced/optimization) uses the runtime-only bundler entry for compiled messages, with the Composition API and a manually imported translation component.
- [svelte-i18n](https://github.com/kaisermann/svelte-i18n/blob/main/docs/Methods.md) keeps initialization, lazy dictionary registration and the translation store. [sveltekit-i18n](https://sveltekit-i18n.github.io/docs) uses its browser-facing constructor with the default curly-brace parser.
- [Solid Primitives](https://primitives.solidjs.community/i18n/) measures its dictionary and rich-text helpers for Solid 2. These are small translation primitives with a different feature set from a full message-format runtime.
- [@sdxc/i18n](https://www.npmjs.com/package/@sdxc/i18n/v/2026.11.22) uses its MessageFormat 2 translator and client UI bindings for Remix 3.

The pinned dependency versions, raw sizes and output hashes are recorded in [results.json](results.json). Missing pairs in the matrix mean the fixture was outside this run's scope.

The Core entries also record emitted exports and the npm packages contributing retained code. The Storybook disclosure describes the included capabilities of the selected Core builds. The FormatJS inventory includes the parser package because its no-parser entry supplies shared message types and helpers.

On December 7, 2026, every pin matched the npm `latest` dist-tag. The repeated build reproduced these artifact sizes and hashes.

Run from this directory with Node 24:

```sh
npm ci --legacy-peer-deps --ignore-scripts
node measure.mjs
```

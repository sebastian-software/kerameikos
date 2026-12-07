import assert from "node:assert/strict"
import { createHash } from "node:crypto"
import { readFile } from "node:fs/promises"
import { sep } from "node:path"
import { fileURLToPath } from "node:url"
import { gzipSync } from "node:zlib"
import { compile } from "svelte/compiler"
import { build, version } from "vite"

const root = fileURLToPath(new URL(".", import.meta.url))
process.chdir(root)
const peers = /^(?:react(?:-dom)?|vue|svelte|solid-js|@solidjs\/web|remix\/component)(?:\/|$)/
const formatJsParser = "@formatjs/icu-messageformat-parser"
const formatJsAstEntry = fileURLToPath(import.meta.resolve(`${formatJsParser}/no-parser.js`))
const palamedes = [
  'export { createI18n, defineCompiledCatalog } from "@palamedes/core/compiled"',
  'export { getI18n } from "@palamedes/runtime"',
  'export { initializeClientI18n } from "@palamedes/runtime/internal"',
]
const lingui = 'export { setupI18n } from "@lingui/core"'
const i18next = 'export { createInstance } from "i18next"'

// Named browser imports keep initialization and the selected UI bindings
// reachable without counting application code or message catalogs.
const fixtures = {
  core: {
    palamedes,
    lingui: [lingui],
    generalTranslation: ['export { t, msg, getLocale } from "gt-i18n"'],
    i18next: [i18next],
    formatjs: ['export { createIntl, createIntlCache } from "@formatjs/intl"'],
  },
  react: {
    palamedes: [...palamedes, 'export { Trans } from "@palamedes/react/compiled"'],
    lingui: [lingui, 'export { I18nProvider, useLingui, Trans } from "@lingui/react"'],
    generalTranslation: ['export { initializeGTSPA, useGT, T } from "gt-react"'],
    i18next: [i18next, 'export { initReactI18next, useTranslation, Trans } from "react-i18next"'],
    formatjs: ['export { IntlProvider, useIntl, FormattedMessage } from "react-intl"'],
    fbtee: ['export { createFbteeRuntime, LocaleProvider, useFbt } from "fbtee"'],
  },
  vue: {
    palamedes,
    lingui: [lingui, 'export { createLingui, useLingui, Trans } from "@lingui/vue"'],
    generalTranslation: ['export { initializeGTSPA, useGT, T, Var } from "gt-vue"'],
    i18next: [i18next, 'export { default as I18NextVue, useTranslation, TranslationComponent } from "i18next-vue"'],
    vueI18n: ['export { createI18n, useI18n, I18nT } from "vue-i18n/dist/vue-i18n.runtime.esm-bundler.js"'],
  },
  svelte: {
    palamedes,
    lingui: [lingui, 'export { setLinguiContext, createLinguiAccessors, RuntimeTrans } from "lingui-for-svelte/runtime"'],
    i18next: [i18next, 'export { createI18nStore } from "svelte-i18next"'],
    svelteI18n: ['export { init, register, _ } from "svelte-i18n"'],
    svelteKitI18n: ['export { I18n } from "sveltekit-i18n"'],
  },
  solid: {
    palamedes: [...palamedes, 'export { Trans } from "@palamedes/solid/compiled"'],
    solidPrimitives: ['export { flatten, translator, resolveTemplate, richText } from "@solid-primitives/i18n"'],
  },
  remix: {
    palamedes: [...palamedes, 'export { Trans } from "@palamedes/remix/compiled"'],
    sdxcI18n: [
      'export { createI18n } from "@sdxc/i18n"',
      'export { IntlProvider, intl, Trans } from "@sdxc/i18n/ui"',
    ],
  },
}

async function bundle(id, imports) {
  const entry = fileURLToPath(new URL(`${id}.mjs`, import.meta.url))
  const virtualEntry = `\0${id}`
  const result = await build({
    root,
    configFile: false,
    logLevel: "error",
    define: {
      "process.env.NODE_ENV": '"production"',
      ...(id === "vue-vueI18n" && {
        __VUE_I18N_LEGACY_API__: "false",
        __VUE_I18N_FULL_INSTALL__: "false",
        __INTLIFY_DROP_MESSAGE_COMPILER__: "true",
        __INTLIFY_PROD_DEVTOOLS__: "false",
      }),
    },
    resolve: {
      conditions: ["browser"],
      alias: [{ find: /^@formatjs\/icu-messageformat-parser$/, replacement: formatJsAstEntry }],
    },
    plugins: [{
      name: "runtime-size-fixture",
      resolveId: (source) => source === entry ? virtualEntry : undefined,
      load: (source) => source === virtualEntry ? imports.join("\n") : undefined,
      transform(code, filename) {
        if (filename.endsWith(".svelte")) {
          return compile(code, { filename, generate: "client", dev: false }).js
        }
      },
    }],
    build: {
      write: false,
      minify: "oxc",
      target: "es2022",
      lib: { entry, formats: ["es"] },
      rolldownOptions: { external: peers, output: { codeSplitting: false } },
    },
  })

  const [buildOutput] = Array.isArray(result) ? result : [result]
  assert.equal(buildOutput.output.length, 1, `${id}: account for all emitted files`)
  const [chunk] = buildOutput.output
  assert.equal(chunk.type, "chunk")
  assert.ok(chunk.exports.length > 0, `${id}: missing selected runtime exports`)
  assert.ok(chunk.imports.every((name) => peers.test(name)), `${id}: unexpected external dependency`)
  if (id.endsWith("-formatjs")) {
    assert.ok(Object.keys(chunk.modules).includes(formatJsAstEntry), `${id}: missing FormatJS AST entry`)
  }
  return chunk
}

function coreContents(chunk) {
  const packages = new Set()
  for (const [filename, module] of Object.entries(chunk.modules)) {
    if (module.renderedLength === 0) continue
    const segments = filename.split(sep).join("/").split("/node_modules/")
    if (segments.length < 2) continue
    const [scope, name] = segments.at(-1).split("/")
    packages.add(scope.startsWith("@") ? `${scope}/${name}` : scope)
  }
  return {
    exports: [...chunk.exports].sort(),
    packages: [...packages].sort(),
  }
}

const { dependencies } = JSON.parse(await readFile(new URL("package.json", import.meta.url), "utf8"))
const measurements = {}
for (const [profile, libraries] of Object.entries(fixtures)) {
  measurements[profile] = {}
  for (const [library, imports] of Object.entries(libraries)) {
    const id = `${profile}-${library}`
    const chunk = await bundle(id, imports)
    assert.equal((await bundle(id, imports)).code, chunk.code, `${id}: builds must be byte-identical`)
    measurements[profile][library] = {
      rawBytes: Buffer.byteLength(chunk.code),
      gzipBytes: gzipSync(chunk.code, { level: 9 }).byteLength,
      sha256: createHash("sha256").update(chunk.code).digest("hex"),
      ...(profile === "core" ? coreContents(chunk) : {}),
    }
  }
}

process.stdout.write(JSON.stringify({
  node: process.version,
  vite: version,
  zlib: process.versions.zlib,
  dependencies,
  measurements,
}, null, 2) + "\n")

import { measurements } from "./benchmarks/runtime-size/results.json"
import runtimeSizeReport from "./benchmarks/runtime-size/results.json?url&no-inline"
import extractionResults from "./benchmarks/performance/extraction.json"
import extractionReport from "./benchmarks/performance/extraction.json?url&no-inline"
import heapResults from "./benchmarks/performance/heap.json"

export const tripCode = `import { Trans } from "@palamedes/react/macro"

export function TripCard() {
  return (
    <h3><Trans>Your trip starts tomorrow.</Trans></h3>
  )
}`

export const tripCopy = {
  en: "Your trip starts tomorrow.",
  de: "Deine Reise beginnt morgen.",
  fr: "Votre voyage commence demain.",
} as const

const runtimeColumns = [
  ["palamedes", "Palamedes"],
  ["frameworkSpecific", "Framework Specific"],
  ["i18next", "i18next"],
  ["lingui", "Lingui"],
  ["generalTranslation", "General Translation"],
  ["formatjs", "FormatJS"],
  ["fbtee", "fbtee"],
] as const

const runtimeProfiles = [
  ["core", "Core only"],
  ["react", "React"],
  ["vue", "Vue"],
  ["svelte", "Svelte"],
  ["solid", "Solid 2"],
  ["remix", "Remix 3"],
] as const

type RuntimeProfile = (typeof runtimeProfiles)[number][0]
const frameworkLibraries: Partial<Record<RuntimeProfile, readonly { library: string; gzipBytes: number }[]>> = {
  vue: [{ library: "Vue I18n", gzipBytes: measurements.vue.vueI18n.gzipBytes }],
  svelte: [
    { library: "svelte-i18n", gzipBytes: measurements.svelte.svelteI18n.gzipBytes },
    { library: "sveltekit-i18n", gzipBytes: measurements.svelte.svelteKitI18n.gzipBytes },
  ],
  solid: [{ library: "Solid Primitives", gzipBytes: measurements.solid.solidPrimitives.gzipBytes }],
  remix: [{ library: "@sdxc/i18n", gzipBytes: measurements.remix.sdxcI18n.gzipBytes }],
}

export const runtimeSizeMeasurement = {
  title: "Browser runtime size",
  description: "Minified and gzipped i18n runtimes and bindings.",
  report: runtimeSizeReport,
  columns: runtimeColumns.map(([id, label]) => ({ id, label })),
  rows: runtimeProfiles.map(([profile, label]) => ({
    profile: label,
    measurements: measurements[profile],
    frameworkLibraries: frameworkLibraries[profile] ?? [],
  })),
  coreRows: [
    {
      library: "Palamedes",
      coverage: "Browser setup, shared compiled catalogs, message lookup, interpolation, plurals, and number and date/time formatting.",
      ...measurements.core.palamedes,
    },
    {
      library: "Lingui",
      coverage: "Locale and catalog management, compiled ICU messages, interpolation, plurals, and number and date/time formatting.",
      ...measurements.core.lingui,
    },
    {
      library: "i18next",
      coverage: "Resource storage, namespaces and language fallbacks, interpolation, plurals, and number, date, relative-time and list formatting.",
      ...measurements.core.i18next,
    },
    {
      library: "FormatJS",
      coverage: "Precompiled ICU message trees and a formatter cache for numbers, dates, relative times, lists and display names.",
      ...measurements.core.formatjs,
    },
    {
      library: "General Translation",
      coverage: "String translation, message descriptors and active locale access. The host adapter supplies initialization.",
      ...measurements.core.generalTranslation,
    },
  ],
} as const

const toolLabels: Record<string, string> = {
  palamedes: "Palamedes",
  formatjs: "React Intl",
  fbtee: "fbtee",
  lingui: "Lingui",
  gt: "General Translation",
  i18nextCli: "i18next-cli",
}

const benchmarkDate = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "long",
  timeZone: "Europe/Berlin",
}).format(new Date(extractionResults.generatedAt))
const benchmarkCount = new Intl.NumberFormat("en-US")
const { fileCount, sourceMessageCount } = extractionResults.profiles[0].corpus

export const extractionBenchmark = {
  description: `${benchmarkCount.format(fileCount)} React files, ${benchmarkCount.format(sourceMessageCount)} messages. ${extractionResults.runs} cold CLI runs on an ${extractionResults.machine.cpu}, ${benchmarkDate}.`,
  report: extractionReport,
  rows: extractionResults.results
    .map(({ tool, version, medianMs }) => ({
      tool: toolLabels[tool],
      version: version.replace(/^pmds \(Palamedes\) v/, ""),
      medianMs,
    }))
    .sort((a, b) => a.medianMs - b.medianMs),
} as const

const bytesPerMiB = 1024 * 1024
export const retainedHeap = {
  shared: `${(heapResults.sharedBytes / bytesPerMiB).toFixed(2)} MiB`,
  copiedMap: `${(heapResults.copiedMapBytes / bytesPerMiB).toFixed(2)} MiB`,
  description: `Median of ${heapResults.samples.length} runs with Palamedes ${heapResults.palamedesRuntime}, eight locales, 2,000 messages each and 2,000 retained requests.`,
} as const

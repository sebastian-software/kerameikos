// The live numbers of an open-source product, from oss-metrics. The page shows them when the
// request succeeds and loses nothing when it fails.
export const METRICS_URL = "https://metrics.sebastian-software.com/v1/metrics.json"

type Json = Record<string, unknown>

const isObject = (value: unknown): value is Json => value !== null && typeof value === "object"
const isCount = (value: unknown): value is number => typeof value === "number" && Number.isFinite(value)

const number = new Intl.NumberFormat("en-US")
const date = new Intl.DateTimeFormat("en-US", { dateStyle: "medium" })

function formatDate(value: unknown): string | null {
  if (typeof value !== "string" || !value.trim()) return null
  const parsed = new Date(value)
  return Number.isFinite(parsed.getTime()) ? date.format(parsed) : null
}

/** The sum of one figure over a repository's packages; null as soon as one is not measured. */
function sum(map: unknown, repo: string, read: (entry: Json) => unknown): number | null {
  if (!isObject(map)) return null
  const values = Object.values(map)
    .filter((entry): entry is Json => isObject(entry) && entry.repo === repo)
    .map(read)
  return values.length > 0 && values.every(isCount) ? values.reduce((a, b) => a + b, 0) : null
}

/** One line such as "v2.2.0, Nov 10, 2026 · 2 stars · 47,091 npm downloads a month", or null. */
export function metricsLine(data: unknown, repo: string): string | null {
  if (!isObject(data)) return null
  const github = isObject(data.github) ? data.github[repo] : null
  const parts: string[] = []
  if (isObject(github)) {
    const release = github.release
    if (isObject(release) && typeof release.version === "string" && release.version.trim()) {
      const published = formatDate(release.publishedAt)
      parts.push(published ? `v${release.version}, ${published}` : `v${release.version}`)
    }
    if (isCount(github.stars)) {
      parts.push(`${number.format(github.stars)} ${github.stars === 1 ? "star" : "stars"}`)
    }
  }
  const npm = sum(data.npm, repo, (entry) => entry.monthlyDownloads)
  if (npm !== null) parts.push(`${number.format(npm)} npm downloads a month`)
  const crates = sum(data.crates, repo, (entry) =>
    isObject(entry.downloads30Days) ? entry.downloads30Days.count : undefined,
  )
  if (crates !== null) parts.push(`${number.format(crates)} crate downloads in 30 days`)
  return parts.length > 0 ? parts.join(" · ") : null
}

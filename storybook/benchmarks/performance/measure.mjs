import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs"
import { arch, cpus, platform, release, tmpdir } from "node:os"
import { join, resolve } from "node:path"

const revision = "b02d1bb9e46f8b12e4000e3f2c93629cf00337de"
const [checkout, output, mode = "all"] = process.argv.slice(2)
assert.ok(checkout && output && ["all", "extraction", "heap"].includes(mode),
  "Usage: node measure.mjs <Palamedes checkout> <output directory> [all|extraction|heap]")
const outputDir = resolve(output)
const benchmarkDir = import.meta.dirname
const stage = mkdtempSync(join(tmpdir(), "kerameikos-palamedes-benchmarks-"))
const machine = { cpu: cpus()[0]?.model, platform: platform(), arch: arch(), osRelease: release(), node: process.version }

function source(path) {
  return execFileSync("git", ["-C", checkout, "show", `${revision}:${path}`], { encoding: "utf8" })
}

function saveReport(filename, report) {
  writeFileSync(join(outputDir, filename), JSON.stringify(report, null, 2) + "\n")
}

function measureExtraction() {
  const src = join(stage, "src")
  const reports = join(stage, "reports")
  mkdirSync(src)
  for (const name of ["run", "corpus", "exec", "po"]) {
    const fixture = source(`benchmarks/e2e-workflow/src/${name}.mjs`)
      .replaceAll("@nkzw/fbtee-cli", "@nkzw/fbtee-compiler")
      .replace('"@nkzw", "fbtee-cli",', '"@nkzw", "fbtee-compiler",')
    writeFileSync(join(src, `${name}.mjs`), fixture)
  }
  const defaultBinary = join(benchmarkDir, "node_modules/@palamedes/cli-darwin-arm64/bin/pmds")
  const pmds = process.env.KERAMEIKOS_BENCHMARK_PMDS ?? defaultBinary
  execFileSync(process.execPath, [
    join(src, "run.mjs"), "--profile", "realistic", "--warmup", "3", "--runs", "7",
    "--pmds-bin", pmds, "--output-dir", reports,
  ], { stdio: "inherit" })
  const report = JSON.parse(readFileSync(join(reports, "latest.json"), "utf8"))
  assert.equal(report.results.length, 6)
  saveReport("extraction.json", { sourceRevision: revision, machine, ...report })
}

function median(samples) {
  return [...samples].sort((a, b) => a - b)[Math.floor(samples.length / 2)]
}

function measureHeap() {
  const fixture = source("scripts/benchmark-server-catalog.mjs")
    .replace("../packages/core/dist/index.mjs", "@palamedes/core")
    .replace("../packages/runtime/dist/server.mjs", "@palamedes/runtime/server")
  const script = join(stage, "server-catalog.mjs")
  writeFileSync(script, fixture)
  const samples = Array.from({ length: 5 }, () => {
    const result = JSON.parse(execFileSync(process.execPath, ["--expose-gc", script], {
      encoding: "utf8",
    }))
    assert.deepEqual(result.fixture, { localeCount: 8, messageCount: 2000, requestCount: 2000 })
    assert.equal(result.sharedCatalog.catalogEnumerationsDuringRequestLoads, 0)
    return {
      sharedBytes: result.sharedCatalog.retainedHeapDeltaBytes,
      copiedMapBytes: result.perRequestMapBaseline.retainedHeapDeltaBytes,
    }
  })
  const { version } = JSON.parse(readFileSync(join(benchmarkDir, "node_modules/@palamedes/runtime/package.json"), "utf8"))
  saveReport("heap.json", {
    sourceRevision: revision,
    machine,
    measuredAt: new Date().toISOString(),
    palamedesRuntime: version,
    fixture: { localeCount: 8, messageCount: 2000, requestCount: 2000 },
    samples,
    sharedBytes: median(samples.map(({ sharedBytes }) => sharedBytes)),
    copiedMapBytes: median(samples.map(({ copiedMapBytes }) => copiedMapBytes)),
  })
}

try {
  mkdirSync(outputDir, { recursive: true })
  symlinkSync(join(benchmarkDir, "node_modules"), join(stage, "node_modules"), "dir")
  copyFileSync(join(benchmarkDir, "package.json"), join(stage, "package.json"))
  if (mode !== "heap") measureExtraction()
  if (mode !== "extraction") measureHeap()
} finally {
  rmSync(stage, { recursive: true, force: true })
}

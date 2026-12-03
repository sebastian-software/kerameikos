// Checks the line of live numbers the overview page shows for an open-source product
// (site/app/lib/metrics.ts), against made-up responses of oss-metrics.
//
//   node --test tools/tests/      (Node.js 22.18 or newer reads the TypeScript file as it is)
import { test } from "node:test"
import assert from "node:assert/strict"
import { metricsLine } from "../../site/app/lib/metrics.ts"

test("unusable release dates hide neither their own figures nor other products", () => {
  const data = {
    github: {
      "acme/broken": { release: { version: "1.0.0", publishedAt: "not a date" }, stars: 12 },
      "acme/null-date": { release: { version: "0.4.0", publishedAt: null }, stars: 7 },
      "acme/blank-date": { release: { version: "0.3.0", publishedAt: "   " }, stars: 3 },
      "acme/fine": { release: { version: "2.1.0", publishedAt: "2026-01-15T12:00:00Z" }, stars: 0 },
    },
    npm: {
      broken: { repo: "acme/broken", monthlyDownloads: 0 },
      fine: { repo: "acme/fine", monthlyDownloads: 1200 },
    },
    crates: { fine: { repo: "acme/fine", downloads30Days: { count: 0 } } },
  }
  assert.equal(metricsLine(data, "acme/broken"), "v1.0.0 · 12 stars · 0 npm downloads a month")
  assert.equal(metricsLine(data, "acme/null-date"), "v0.4.0 · 7 stars")
  assert.equal(metricsLine(data, "acme/blank-date"), "v0.3.0 · 3 stars")
  assert.equal(
    metricsLine(data, "acme/fine"),
    "v2.1.0, Jan 15, 2026 · 0 stars · 1,200 npm downloads a month · 0 crate downloads in 30 days",
  )
  assert.equal(metricsLine(data, "acme/absent"), null)
})

test("downloads that are not measured are left out, not shown as zero", () => {
  const data = {
    github: { "acme/one": { stars: 4 } },
    npm: { a: { repo: "acme/one", monthlyDownloads: 5 }, b: { repo: "acme/one", monthlyDownloads: null } },
    crates: { c: { repo: "acme/one", downloads30Days: null } },
  }
  assert.equal(metricsLine(data, "acme/one"), "4 stars")
})

test("one star is not counted in the plural", () => {
  assert.equal(metricsLine({ github: { "acme/one": { stars: 1 } } }, "acme/one"), "1 star")
})

test("a response that is not an object gives no line", () => {
  assert.equal(metricsLine(null, "acme/one"), null)
  assert.equal(metricsLine("down for maintenance", "acme/one"), null)
  assert.equal(metricsLine({ github: [] }, "acme/one"), null)
})

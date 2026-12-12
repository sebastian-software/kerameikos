// Proves the consumer path: a product site installs kerameikos, imports a component and its
// stylesheet, and builds with Ardo. The fixture in fixtures/consumer/ is copied to a directory
// outside this repository, so nothing resolves from the repository's own node_modules.
//
//   node tools/check-consumer.mjs                                   # installs a packed copy of this checkout
//   KERAMEIKOS_SPEC=github:sebastian-software/kerameikos#<commit> node tools/check-consumer.mjs
//
// With KERAMEIKOS_SPEC, npm fetches the package from GitHub exactly as a product site's
// `"kerameikos": "github:sebastian-software/kerameikos#…"` does; CI passes the commit under test.
// Without it, `npm pack` builds the same file set from this checkout, for a local run.
import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { cpSync, mkdtempSync, readFileSync, readdirSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const REPO = join(dirname(fileURLToPath(import.meta.url)), "..")
const work = mkdtempSync(join(tmpdir(), "kerameikos-consumer-"))
const site = join(work, "site")

function run(command, args, cwd) {
  console.log(`\n$ ${command} ${args.join(" ")}`)
  const result = spawnSync(command, args, { cwd, stdio: "inherit", env: { ...process.env, npm_config_update_notifier: "false" } })
  if (result.status !== 0) throw new Error(`${command} ${args.join(" ")} failed with ${result.status}`)
}

try {
  cpSync(join(REPO, "fixtures/consumer"), site, { recursive: true, filter: (path) => !path.includes("node_modules") })

  let spec = process.env.KERAMEIKOS_SPEC
  if (!spec) {
    const packed = spawnSync("npm", ["pack", "--json", "--ignore-scripts", "--pack-destination", work], { cwd: REPO, encoding: "utf8" })
    assert.equal(packed.status, 0, packed.stderr)
    spec = join(work, JSON.parse(packed.stdout)[0].filename)
  }

  // The fixture names its other dependencies; kerameikos is added the way a site adds it.
  run("npm", ["install", "--no-audit", "--no-fund", "--save", `kerameikos@${spec}`], site)
  run("npx", ["--no-install", "ardo", "build"], site)

  const client = join(site, "build/client")
  const html = readFileSync(join(client, "index.html"), "utf8")
  assert.match(html, /data-consumer-check="surface"/, "the page renders the component")
  assert.match(html, /class="kr-[^"]*forest[^"]*"/, "the component carries its Vanilla Extract class")
  assert.match(html, /<header class="kr-[a-z0-9]+">/, "the header renders on the server")
  assert.match(html, /<img class="kr-[a-z0-9]+" src="\/assets\/mark-on-dark-[^"]+\.svg"/, "the emblem comes from the package")
  assert.match(html, /src="\/assets\/sebastian-software-[^"]+\.svg"[^>]*alt="Sebastian Software GmbH"/, "the sender band brings its logos")
  assert.match(html, /<footer class="kr-[a-z0-9]+">/, "the footer renders on the server")
  assert.match(html, /<div id="consumer" popover="auto" role="note"/, "the bubble is a native popover before the script runs")

  const assets = join(client, "assets")
  const sheets = readdirSync(assets).filter((file) => file.endsWith(".css"))
  const css = sheets.map((file) => readFileSync(join(assets, file), "utf8")).join("\n")
  assert.match(css, /--kr-surface-ground/, "the stylesheet carries the tokens")
  assert.match(css, /font-family:\s*"?Cinzel Hellenic/, "the stylesheet carries the faces")
  assert.match(css, /assets\.sebastian-software\.com\/fonts\/Elena/, "Elena comes from the asset host")
  assert.ok(readdirSync(assets).some((file) => file.endsWith(".woff2")), "Cinzel Hellenic is bundled")
  assert.ok(readdirSync(assets).some((file) => /^(stone|papyrus|forest)/.test(file)), "the textures are bundled")
  console.log(`\nConsumer check passed: ${spec}`)
} finally {
  rmSync(work, { recursive: true, force: true })
}

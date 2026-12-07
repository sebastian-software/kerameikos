# Palamedes performance measurements

These are local measurements for the Storybook comparison. The extraction run uses the existing Palamedes React corpus of 1,500 files and 6,000 messages. Each tool runs three warmups and seven cold samples on the same machine and updates the same logical inventory. React Intl produces an extraction artifact. The other lanes also update translation catalogs. The raw report includes a separate warm run and the catalog validation receipts.

The heap fixture uses Palamedes's server catalog benchmark with eight locales, 2,000 messages per locale and 2,000 retained requests. The displayed values are the medians of five fresh Node processes. The copied-map baseline describes the cost of duplicating a complete catalog for each request.

The measurement script reads the fixtures from the pinned Palamedes Git revision. It resolves fbtee's current compiler package and uses the released Palamedes binary and runtimes from npm.

The [extraction report](extraction.json) and [heap report](heap.json) are from December 7, 2026 on an Apple M1 Ultra with Node 24.23.0. All measured CLI and runtime versions were checked against the npm `latest` dist-tag that day. These local medians use a different CPU and runner setup from the October Blacksmith campaign.

Run from this directory on macOS ARM64 with Node 24 and a Palamedes checkout containing the pinned revision:

```sh
npm ci --legacy-peer-deps --ignore-scripts
node measure.mjs /path/to/palamedes /path/to/output
```

Pass `extraction` or `heap` as the third argument to run one measurement. For another platform, set `KERAMEIKOS_BENCHMARK_PMDS` to the absolute path of the matching published native binary.

import { useEffect, useState } from "ardo/react"

import { METRICS_URL, metricsLine } from "../lib/metrics"

// One request for the whole page, shared by every product that shows numbers.
let request: Promise<unknown> | undefined

function load(): Promise<unknown> {
  request ??= fetch(METRICS_URL)
    .then((response) => (response.ok ? response.json() : null))
    .catch(() => null)
  return request
}

/** Latest release, stars, and downloads of an open-source product. Empty until they arrive. */
export function Metrics({ repo }: { repo: string }) {
  const [line, setLine] = useState<string | null>(null)
  useEffect(() => {
    let current = true
    void load().then((data) => {
      if (current) setLine(metricsLine(data, repo))
    })
    return () => {
      current = false
    }
  }, [repo])
  return line ? <p className="ks-metrics kr-nums">{line}</p> : null
}

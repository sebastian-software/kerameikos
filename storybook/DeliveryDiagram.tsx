import { useEffect, useRef, useState } from "react"

const pages = ["Overview", "Billing"] as const
const downloads = ["Load code chunk", "Load English messages"]
const visits = [
  { page: "Overview", label: "First visit", requests: downloads },
  { page: "Billing", label: "Open Billing", requests: downloads },
  { page: "Overview", label: "Back to Overview", requests: ["No new requests"] },
] as const
const lastStep = visits.length - 1
const stepDuration = 2300

export function DeliveryDiagram() {
  const figure = useRef<HTMLElement>(null)
  const [step, setStep] = useState(-1)
  const [visible, setVisible] = useState(false)
  const complete = step === lastStep

  useEffect(() => {
    const element = figure.current
    if (!element || complete) return

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (motion.matches || !("IntersectionObserver" in window)) {
      setStep(lastStep)
      return
    }

    let inView = false
    const updateVisibility = () => setVisible(inView && !document.hidden)
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= 0.4
      updateVisibility()
    }, { threshold: 0.4 })
    const respectMotionPreference = () => {
      if (motion.matches) setStep(lastStep)
    }

    observer.observe(element)
    document.addEventListener("visibilitychange", updateVisibility)
    motion.addEventListener("change", respectMotionPreference)
    return () => {
      observer.disconnect()
      document.removeEventListener("visibilitychange", updateVisibility)
      motion.removeEventListener("change", respectMotionPreference)
    }
  }, [complete])

  useEffect(() => {
    if (!visible || complete) return
    const timer = window.setTimeout(() => setStep(step + 1), step < 0 ? 0 : stepDuration)
    return () => window.clearTimeout(timer)
  }, [visible, complete, step])

  return (
    <figure className="ins-delivery-preview" ref={figure} data-step={step}>
      <div className="ins-delivery-scene" aria-hidden="true">
        <ul className="ins-delivery-pages">
          {pages.map(page => (
            <li key={page} data-active={visits[step]?.page === page}>
              <div className="ins-delivery-page">
                <span />
                <span />
                <span />
              </div>
              <span>{page}</span>
            </li>
          ))}
        </ul>
        <div className="ins-delivery-network">
          <h3>Network log</h3>
          <ol className="ins-delivery-log">
            {visits.map(({ label, requests }, index) => (
              <li key={label} data-visible={index <= step} data-current={index === step}>
                <span>{label}</span>
                <div>
                  {requests.map(request => <p key={request}>{request}</p>)}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <figcaption className="ins-screen-reader">
        First visit to Overview loads its code chunk and English messages. Opening Billing loads its own
        code chunk and English messages. Returning to Overview makes no new requests in this example.
      </figcaption>
    </figure>
  )
}

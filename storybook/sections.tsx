import { useId } from "react"
import { Action, Band } from "kerameikos/react"
import lockup from "../marks/palamedes/lockup.svg?url"
import mark from "../marks/palamedes/mark.svg?url"
import { DeliveryDiagram } from "./DeliveryDiagram"
import { CodeExample, ExtractionSpeed, LivePreview, Measurements } from "./editorial"
import { fragmentDemo } from "./content"
import { retainedHeap, runtimeSizeMeasurement, tripCode } from "./examples"
import { Adoption, CatalogDeliveryComparison, CatalogWorkflow, DemoMatrix, Integrations, ModelComparison, SectionHeading } from "./longform"

function SiteHeader() {
  return (
    <header className="ins-mast">
      <div className="ins-mast-inner">
        <div className="ins-mast-id">
          <a href="#top"><img src={lockup} alt="Palamedes" /></a>
          <a className="ins-mast-family" href="https://kerameikos.design/">Kerameikos</a>
        </div>
        <nav aria-label="Main navigation">
          <a href="#workflow">Product</a>
          <a href="#integrations">Integrations</a>
          <a href="#benchmarks">Benchmarks</a>
          <a href="https://palamedes.dev/docs">Docs</a>
          <a href="https://github.com/sebastian-software/palamedes">GitHub</a>
          <Action className="ins-start" href="https://palamedes.dev/docs">Get started</Action>
        </nav>
      </div>
    </header>
  )
}

export function ProductIntroduction() {
  const title = useId()
  return (
    <div id="top">
      <SiteHeader />
      <Band wrap={false} className="ins-hero" aria-labelledby={title}>
        <div className="ins-hero-content">
          <img className="ins-hero-mark" src={mark} alt="" width="324" height="324" />
          <h1 id={title}>Palamedes</h1>
          <span className="ins-sprig" aria-hidden="true" />
          <p className="ins-sentence">Just write the sentence.</p>
          <p className="ins-tagline">Source-first i18n for TypeScript</p>
          <p className="ins-family">
            <a href="https://kerameikos.design/">One product in Kerameikos</a>
          </p>
        </div>
      </Band>
    </div>
  )
}

export function MessageWorkflow() {
  const title = useId()
  return (
    <Band id="workflow" wrap={false} className="ins-authoring" aria-labelledby={title}>
      <div className="ins-frame">
        <SectionHeading id={title} title="Single source in TypeScript">
          Keep your text next to your code, in TypeScript. Palamedes turns it into localized output for the web.
        </SectionHeading>
        <div className="ins-workbench">
          <CodeExample filename="TripCard.tsx" code={tripCode} />
          <LivePreview />
        </div>
      </div>
    </Band>
  )
}

export function RuntimeDelivery() {
  const title = useId()
  return (
    <Band wrap={false} className="ins-forest ins-runtime" aria-labelledby={title}>
      <div className="ins-key" aria-hidden="true" />
      <div className="ins-frame">
        <SectionHeading id={title} title={<>What the browser{" "}<br />receives</>}>
          Your app already splits its code. Palamedes lets the active language’s messages load with the code that uses them.
        </SectionHeading>
        <div className="ins-runtime-layout">
          <DeliveryDiagram />
          <div className="ins-runtime-foot">
            <p>Even with <strong>10,000+ strings</strong> in the catalog, the first screen needs only its own messages.</p>
            <a href={fragmentDemo}>Watch messages load</a>
          </div>
        </div>
      </div>
    </Band>
  )
}

export function RuntimeEvidence() {
  const title = useId()
  return (
    <Band id="benchmarks" wrap={false} className="ins-chapter ins-evidence" aria-labelledby={title}>
      <div className="ins-frame">
        <SectionHeading id={title} title={<>What reaches{" "}<br />the application?</>}>
          An app can split its code and still load the whole language catalog up front.
        </SectionHeading>
        <div className="ins-evidence-layout">
          <div className="ins-evidence-main">
            <CatalogDeliveryComparison />
            <ExtractionSpeed />
            <Measurements {...runtimeSizeMeasurement} />
          </div>
          <aside className="ins-heap">
            <h3>Retained request heap</h3>
            <dl className="ins-memory">
              <div><dt>Shared catalog</dt><dd>{retainedHeap.shared}</dd></div>
              <div><dt>Copied map per request</dt><dd>{retainedHeap.copiedMap}</dd></div>
            </dl>
            <p className="ins-supporting">{retainedHeap.description}</p>
          </aside>
        </div>
      </div>
    </Band>
  )
}

export function InschriftPage() {
  return (
    <>
      <ProductIntroduction />
      <MessageWorkflow />
      <CatalogWorkflow />
      <RuntimeDelivery />
      <RuntimeEvidence />
      <Integrations />
      <DemoMatrix />
      <ModelComparison />
      <Adoption />
    </>
  )
}

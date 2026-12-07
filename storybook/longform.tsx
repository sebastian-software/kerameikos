import { useId, type ReactNode } from "react"
import { Band } from "kerameikos/react"
import lockup from "../marks/palamedes/lockup.svg?url"
import { CodeExample } from "./editorial"
import { ProductIcon } from "./ProductIcon"
import { comparisons, demoHref, frameworks, germanCatalog, proofRepo, questions, stages, strategies, tools, fragmentDemo } from "./content"

export function SectionHeading({ id, title, children }: { id: string; title: ReactNode; children: string }) {
  return (
    <header className="ins-heading">
      <h2 id={id}>{title}</h2>
      <p>{children}</p>
    </header>
  )
}

export function CatalogWorkflow() {
  const title = useId()
  return (
    <Band wrap={false} className="ins-chapter ins-catalog" aria-labelledby={title}>
      <div className="ins-frame">
        <SectionHeading id={title} title="Follow one sentence">
          From the source sentence in your component to the translated text on screen.
        </SectionHeading>
        <ol className="ins-stages">
          {stages.map(step => (
            <li key={step.icon}>
              <ProductIcon role={step.icon} />
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="ins-catalog-spread">
          <CodeExample filename="src/locales/de.po" code={germanCatalog} />
          <aside className="ins-note">
            <h3>Why keep a catalog in Git?</h3>
            <p>A reviewer can read the original and translated sentence in a pull request. A translator can open the same file in a gettext editor.</p>
            <a href="https://palamedes.dev/architecture">See how catalogs work</a>
          </aside>
        </div>
      </div>
    </Band>
  )
}

export function CatalogDeliveryComparison() {
  const title = useId()
  return (
    <figure className="ins-catalog-delivery" aria-label="Two ways to load a 10,000+ string catalog">
      <div className="ins-delivery-path ins-delivery-path-upfront">
        <h3>Whole catalog up front</h3>
        <dl><div><dt>First visit:</dt>{" "}<dd>Overview code + 10,000+ strings for the active language.</dd></div></dl>
      </div>
      <div className="ins-delivery-path ins-delivery-path-split">
        <h3 id={title}>Messages follow the code</h3>
        <div>
          <dl aria-labelledby={title}>
            <div><dt>First visit</dt><dd>Overview code + its messages</dd></div>
            <div><dt>Open Billing</dt><dd>Billing code + its messages</dd></div>
          </dl>
          <p>Compiled messages can load as a separate ES module.</p>
        </div>
      </div>
      <p className="ins-delivery-proof"><a href={fragmentDemo}>Watch the live fragment demo</a></p>
    </figure>
  )
}

function FrameworkName({ framework }: { framework: (typeof frameworks)[number] }) {
  return <span className="ins-framework-name"><img src={framework.logo} width="22" height="22" alt="" />{framework.name}</span>
}

export function DemoMatrix() {
  const title = useId()
  return (
    <Band wrap={false} id="demos" className="ins-chapter ins-demo-matrix" aria-labelledby={title}>
      <div className="ins-frame">
        <SectionHeading id={title} title="Try a verified booking demo">
          See the same booking flow, localized with different strategies.
        </SectionHeading>
        <div className="ins-table-region" tabIndex={0} role="region" aria-labelledby={title}>
          <table className="ins-data" aria-labelledby={title}>
            <thead><tr><th scope="col">Framework</th>{strategies.map(strategy => <th key={strategy.key} scope="col">{strategy.title}</th>)}</tr></thead>
            <tbody>
              {frameworks.map(framework => (
                <tr key={framework.slug}>
                  <th scope="row"><FrameworkName framework={framework} /></th>
                  {strategies.map(strategy => (
                    <td key={strategy.key}>
                      <a href={demoHref(framework.slug, strategy.key)} aria-label={`Open ${framework.name} demo using ${strategy.title.toLowerCase()}`}>Open demo</a>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Band>
  )
}

export function Integrations() {
  const title = useId()
  const routing = useId()
  return (
    <Band id="integrations" wrap={false} className="ins-chapter ins-integrations" aria-labelledby={title}>
      <div className="ins-frame ins-integrations-spread">
        <div>
          <SectionHeading id={title} title={<>Use the stack you{" "}<br />already have</>}>
            Working examples across frameworks and language strategies.
          </SectionHeading>
          <ul className="ins-frameworks">
            {frameworks.map(framework => (
              <li key={framework.slug}><a href={`https://palamedes.dev/frameworks/${"guide" in framework ? framework.guide : framework.slug}`}><FrameworkName framework={framework} /></a></li>
            ))}
          </ul>
        </div>
        <section className="ins-routing" aria-labelledby={routing}>
          <h3 id={routing}>How does your app{" "}<br />pick a language?</h3>
          <dl className="ins-strategies">
            {strategies.map(strategy => (
              <div key={strategy.key}>
                <dt>{strategy.title}</dt>
                <dd>
                  <code>{strategy.before}{strategy.locale && <mark>{strategy.locale}</mark>}{strategy.after}</code>
                  <span>{strategy.benefit} {strategy.cost}</span>
                </dd>
              </div>
            ))}
          </dl>
          <a href="https://palamedes.dev/docs/locale-strategies">Read the locale strategy guide</a>
        </section>
      </div>
    </Band>
  )
}

export function ModelComparison() {
  const title = useId()
  return (
    <Band id="compare" wrap={false} className="ins-chapter ins-compare" aria-labelledby={title}>
      <div className="ins-frame">
        <div className="ins-model-content">
          <h2 className="ins-display-heading" id={title}>Choose the model you can keep</h2>
          <div className="ins-table-region" tabIndex={0} role="region" aria-labelledby={title}>
            <table className="ins-data ins-model" aria-labelledby={title}>
              <thead><tr><th scope="col"><span className="ins-screen-reader">Decision</span></th>{tools.map(tool => <th key={tool} scope="col">{tool}</th>)}</tr></thead>
              <tbody>{comparisons.map(([decision, ...answers]) => (
                <tr key={decision}>
                  <th scope="row">{decision}</th>
                  {answers.map((answer, index) => <td key={tools[index]}>{answer}</td>)}
                </tr>
              ))}</tbody>
            </table>
          </div>
          <a href="https://palamedes.dev/compare">Read the detailed comparisons</a>
        </div>
      </div>
    </Band>
  )
}

export function Adoption() {
  const title = useId()
  return (
    <>
      <Band wrap={false} className="ins-chapter ins-adoption" aria-labelledby={title}>
        <div className="ins-frame ins-adoption-layout">
          <div className="ins-adoption-title">
            <h2 className="ins-display-heading" id={title}>Before you{" "}<br />adopt it</h2>
            <span className="ins-sprig" aria-hidden="true" />
          </div>
          <div className="ins-faq">
            {questions.map(([question, answer], index) => (
              <details key={question} open={index === 2 || undefined}>
                <summary>{question}</summary><p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </Band>
      <div className="ins-colophon">
        <div className="ins-frame">
          <section className="ins-closing" aria-label="Get started with Palamedes">
            <h2>Just write the sentence.</h2>
            <div><a href="https://palamedes.dev/docs">Read the docs</a><a href={proofRepo}>Browse the source</a></div>
          </section>
          <footer className="ins-footer">
            <a href="#top"><img src={lockup} alt="Palamedes" /></a>
            <a href="https://kerameikos.design/">Kerameikos product family</a>
            <a href="https://www.streamlinehq.com/">Icons by Streamline</a>
          </footer>
        </div>
      </div>
    </>
  )
}

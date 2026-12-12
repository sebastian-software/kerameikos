import { Bubble, Footer, Header, Lockup, Sender, Surface, Term } from "kerameikos/ui"
import emblem from "kerameikos/marks/palamedes/mark-on-dark.svg"
import { inscription } from "../consumer.css"

export const handle = { layout: "bare" }

export default function Home() {
  return (
    <>
      <Header
        lockup={<Lockup name="Palamedes" emblem={emblem} href="/" label="Palamedes, home" />}
        links={[{ label: "Docs", href: "/docs/" }]}
        github={{ href: "https://github.com/sebastian-software/palamedes" }}
        languages={[
          { code: "en", label: "English", href: "/", current: true },
          { code: "el", label: "Ελληνικά" },
        ]}
        navLabel="Palamedes"
      />
      <Surface tone="forest" as="main" data-consumer-check="surface">
        <h1 className={inscription}>Consumer check</h1>
        <p>
          This page is built from kerameikos components installed like a product site installs them, by its{" "}
          <Term bubble="consumer">consumer check</Term>.
        </p>
        <Bubble id="consumer" title="Consumer check">
          A build of this page in CI, from the package as a product site installs it.
        </Bubble>
      </Surface>
      <Sender statement="Palamedes is built and maintained by Sebastian Software GmbH." />
      <Footer
        lockup={<Lockup name="Palamedes" emblem={emblem} size="footer" href="#top" />}
        line="Open-source i18n tooling for TypeScript and Rust applications."
        columns={[{ title: "Project", links: [{ label: "Docs", href: "/docs/" }] }]}
        copyright="© 2025–2026 Sebastian Software GmbH"
      />
    </>
  )
}

import { Header, Lockup, Surface } from "kerameikos/ui"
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
        <p>This page is built from kerameikos components installed like a product site installs them.</p>
      </Surface>
    </>
  )
}

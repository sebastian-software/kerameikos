import { Surface } from "kerameikos/ui"
import { inscription } from "../consumer.css"

export const handle = { layout: "bare" }

export default function Home() {
  return (
    <Surface tone="forest" as="main" data-consumer-check="surface">
      <h1 className={inscription}>Consumer check</h1>
      <p>This page is built from kerameikos components installed like a product site installs them.</p>
    </Surface>
  )
}

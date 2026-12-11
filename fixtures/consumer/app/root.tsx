// The stylesheet carries the tokens, the faces, and every component's styles; page.css sets the
// page ground and the fluid root size. The components themselves are plain JavaScript.
import "kerameikos/ui.css"
import "kerameikos/ui/page.css"

import { ArdoRoot } from "ardo/ui"

export default function Root() {
  return <ArdoRoot />
}

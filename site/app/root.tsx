import "../../theme/theme.css"
import "../../theme/ardo.css"
import "./site.css"

import { ArdoFooter, ArdoHeader, ArdoHeaderActions, ArdoNav, ArdoNavLink, ArdoRoot, ArdoSocialLink } from "ardo/ui"
import { KERAMEIKOS_ARDO_THEME } from "../../theme/ardo.js"
import { Wordmark } from "../../react/index.js"
import { MarkPage } from "./components/MarkPage"

const REPOSITORY = "https://github.com/sebastian-software/kerameikos"

// Ardo owns the shell: header, sidebar, gutters, and focus. The family's theme colors it, and
// the home page is built from the family's own building blocks.
export default function Root() {
  return (
    <ArdoRoot
      theme={KERAMEIKOS_ARDO_THEME}
      logo={<Wordmark className="ks-brand">Kerameikos</Wordmark>}
      components={{ wrapper: MarkPage }}
    >
      <ArdoHeader title="">
        <ArdoNav>
          <ArdoNavLink to="/#family">Family</ArdoNavLink>
          <ArdoNavLink to="/guide/style-guide/">Style guide</ArdoNavLink>
          <ArdoNavLink to="/guide/theme/">Theme</ArdoNavLink>
          <ArdoNavLink to="/marks/">Marks</ArdoNavLink>
        </ArdoNav>
        <ArdoHeaderActions>
          <ArdoSocialLink href={REPOSITORY} icon="github" />
        </ArdoHeaderActions>
      </ArdoHeader>
      <ArdoFooter
        sponsor={{ text: "Sebastian Software", link: "https://sebastian-software.com" }}
        message={
          <>
            The marks and lockups are the brand of Sebastian Software. The typeface Cinzel Hellenic is free under
            the SIL Open Font License. <a href="https://sebastian-software.com/imprint">Imprint</a> ·{" "}
            <a href="https://sebastian-software.com/privacy-policy">Privacy</a>
          </>
        }
        copyright={`© ${new Date().getFullYear()} Sebastian Software GmbH, Mainz`}
      />
    </ArdoRoot>
  )
}

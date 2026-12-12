import { useId, type ReactNode } from "react"
import { cx } from "../../util"
import { Sign } from "../Sign/Sign"
import * as css from "./Sender.css"
import softwareLogo from "../../../brands/sebastian-software.svg"
import consultingLogo from "../../../brands/sebastian-consulting.svg"

export type SenderCompany = {
  /** The company's site. Defaults to its home page. */
  href?: string
  /** A line under the logo, such as what the company does. */
  note?: ReactNode
  /** A signpost under it, leading out to another site. */
  link?: { label: ReactNode; href: string }
}

export type SenderProps = {
  /** Who makes the product and where to ask for help, in a sentence or two. */
  statement: ReactNode
  /** Sebastian Software GmbH, which builds and maintains the product. */
  software?: SenderCompany
  /** Sebastian Consulting, where to ask for help. */
  consulting?: SenderCompany
  className?: string
}

const companies = [
  { key: "software", name: "Sebastian Software GmbH", logo: softwareLogo, height: 41, href: "https://sebastian-software.com" },
  { key: "consulting", name: "Sebastian Consulting", logo: consultingLogo, height: 40, href: "https://sebastian-consulting.com/" },
] as const

/**
 * The sender band before the footer: a sentence on who makes the product beside Sebastian Software
 * and Sebastian Consulting, each with its logo, unchanged, on a white plate.
 */
export function Sender({ statement, software = {}, consulting = {}, className }: SenderProps) {
  const id = useId()
  const given = { software, consulting }
  return (
    <section className={cx(css.root, className)} aria-labelledby={id}>
      <div className={css.inner}>
        <p className={css.statement} id={id}>
          {statement}
        </p>
        <div className={css.who}>
          {companies.map((company) => {
            const { href = company.href, note, link } = given[company.key]
            return (
              <div key={company.key}>
                <a className={css.plate} href={href} rel="noopener">
                  <img
                    className={css.logo}
                    src={company.logo}
                    width={212}
                    height={company.height}
                    alt={company.name}
                    loading="lazy"
                  />
                </a>
                {note && <p>{note}</p>}
                {link && (
                  <p>
                    <Sign href={link.href} direction="out" rel="noopener">
                      {link.label}
                    </Sign>
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

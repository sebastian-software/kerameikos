import type { CSSProperties, ElementType, ReactNode } from "react"
import { surface } from "../../tokens/surface.css"
import { cx } from "../../util"
import * as css from "./Footer.css"

export type FooterLink = {
  label: ReactNode
  href: string
  /** An icon before the label, such as `<GitHubMark />`. */
  icon?: ReactNode
  /** A small note after the label, such as the license's name. */
  note?: ReactNode
  /** Another site: the link gets `rel="noopener"`. */
  external?: boolean
}

export type FooterColumn = {
  /** The column's head, also the accessible name of its navigation: "Product", "Project". */
  title: string
  links: FooterLink[]
}

export type FooterProps = {
  /** The lockup, usually `<Lockup size="footer" href="#top" … />`. */
  lockup: ReactNode
  /** One line about the product. */
  line: ReactNode
  /** A smaller line under it, such as the family the product belongs to. */
  family?: ReactNode
  /** A slot under the lines, for a sign-up form such as `<SignUpForm />`. */
  signUp?: ReactNode
  /** Link columns beside the brand, each a navigation of its own. */
  columns: FooterColumn[]
  /** The copyright line of the base: "© 2025–2026 Sebastian Software GmbH". */
  copyright: ReactNode
  /** The legal links of the base: imprint and privacy. */
  legal?: { label: ReactNode; href: string }[]
  /** The build stamp at the end of the base: "Built on December 11, 2026". */
  built?: ReactNode
  /** The link element, for a router's own link. */
  linkAs?: ElementType
  className?: string
}

/**
 * The footer in two zones. Above, on dark green: the lockup, a line about the product, a slot for
 * a sign-up form, and link columns. Below, set off on wax brown: copyright, legal links and the
 * build stamp.
 */
export function Footer({ lockup, line, family, signUp, columns, copyright, legal = [], built, linkAs, className }: FooterProps) {
  const Link: ElementType = linkAs ?? "a"
  // The brand takes 46 parts, the columns 20 each and the last 24, which holds the notes.
  const grid: CSSProperties = {
    gridTemplateColumns: ["minmax(0, 46fr)", ...columns.map((_, index) => `minmax(0, ${index === columns.length - 1 ? 24 : 20}fr)`)].join(" "),
  }

  return (
    <footer className={cx(css.root, className)}>
      <div className={surface.forestDark}>
        <div className={css.main} style={grid}>
          <div className={css.brand}>
            <div className={css.lockup}>{lockup}</div>
            <p>{line}</p>
            {family && <p className={css.family}>{family}</p>}
            {signUp && <div className={css.slot}>{signUp}</div>}
          </div>
          {columns.map((column) => (
            <nav className={css.column} aria-label={column.title} key={column.title}>
              <p className={css.head}>{column.title}</p>
              <ul className={css.list}>
                {column.links.map((link) => (
                  <li className={css.item} key={link.href}>
                    <Link className={css.link} href={link.href} rel={link.external ? "noopener" : undefined}>
                      {link.icon}
                      {link.icon ? <span>{link.label}</span> : link.label}
                      {link.note && <small className={css.note}>{link.note}</small>}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className={cx(surface.wax, css.base)}>
        <div className={css.baseInner}>
          <p>{copyright}</p>
          {legal.length > 0 && (
            <p className={css.legal}>
              {legal.map((link) => (
                <Link href={link.href} key={link.href}>
                  {link.label}
                </Link>
              ))}
            </p>
          )}
          {built && <p className={css.built}>{built}</p>}
        </div>
      </div>
    </footer>
  )
}

import { useId, useRef, type ElementType, type ReactNode } from "react"
import { visuallyHidden } from "../../a11y.css"
import { cx } from "../../util"
import * as css from "./Header.css"
import { HeaderVeil } from "./HeaderVeil"
import { GitHubMark, Globe } from "./icons"
import { useDropdowns } from "./useDropdowns"
import { useIsland } from "./useIsland"

export type HeaderLink = { label: string; href: string }

export type HeaderLanguage = {
  /** The language tag, such as `de` or `el`. Shown in capitals beside the globe for the current one. */
  code: string
  /** The language's own name, such as "Deutsch" or "Ελληνικά". */
  label: string
  /** The page in that language. Without it the language is listed as not available. */
  href?: string
  /** The page's own language. */
  current?: boolean
}

export type HeaderProps = {
  /** The lockup, usually `<Lockup size="header" href="/" … />`. */
  lockup: ReactNode
  /** The site's pages, a handful of short words. */
  links: HeaderLink[]
  /** The product's repository; shown with GitHub's mark. */
  github?: { href: string; label?: string }
  /** The languages of the page. The menu is left out with fewer than two. */
  languages?: HeaderLanguage[]
  /** The accessible name of the navigation, such as the product's name. */
  navLabel: string
  /** Words of the header's own controls, for a page in another language. */
  labels?: {
    /** The name of the language menu: "Language", read as "Language: English". */
    language?: string
    /** Beside a language that has no page yet: "not available yet". */
    unavailable?: string
    /** The menu that holds the pages on narrow screens: "Menu". */
    menu?: string
  }
  /** The link element, for a router's own link; it receives `href`, `className` and the text. */
  linkAs?: ElementType
  /**
   * Floats the header as an island of lightened paper over the page, held at the top while the
   * reader scrolls. `compact` is for every page but a product's home page: give it the lockup
   * with the small mark (`mark-small-on-dark.svg`). `bold` is for the home page alone: give it
   * the medallion (`mark-on-dark.svg`); it opens taller and shrinks to the compact island over
   * the first 80 px of scrolling. Without it the header stands on the page's ground.
   * On iOS the island is docked: a plain sheet at the window's top edge, up behind the clock.
   *
   * The island takes no room of its own: the page keeps `vars.layout.islandRoom` clear above
   * itself, or `vars.layout.islandRoomBold` under the bold island.
   */
  island?: "compact" | "bold"
  /**
   * More controls after the header's own, such as a documentation search. In the island they
   * share its paper and wrap to a second row where the first is full.
   */
  children?: ReactNode
  className?: string
}

/**
 * The page header: lockup on the left; the site's pages, GitHub with its mark, and a language menu
 * with a globe on the right. Below 1024 px the pages and GitHub move into a menu. Without `island`
 * it stands on the page's ground, with no bar and no shadow; with it, it floats over the page.
 */
export function Header({ lockup, links, github, languages = [], navLabel, labels = {}, linkAs, island, children, className }: HeaderProps) {
  const ref = useRef<HTMLElement>(null)
  useDropdowns(ref)
  useIsland(ref, island === "bold", css.openProperty)
  const group = useId()
  const Link: ElementType = linkAs ?? "a"
  const { language: languageWord = "Language", unavailable = "not available yet", menu = "Menu" } = labels
  const current = languages.find((language) => language.current) ?? languages[0]
  const githubLabel = github?.label ?? "GitHub"

  return (
    <>
      {island && <HeaderVeil />}
      <header ref={ref} className={cx(css.root, island && css.island, island === "bold" && css.bold, className)}>
        <Sheet floating={island !== undefined}>
          <div className={css.inner}>
            {lockup}
            <nav className={css.nav} aria-label={navLabel}>
              {links.map((link) => (
                <Link key={link.href} className={css.navLink} href={link.href}>
                  {link.label}
                </Link>
              ))}
              {github && (
                <a className={css.navLink} href={github.href} rel="noopener">
                  <GitHubMark />
                  <span>{githubLabel}</span>
                </a>
              )}
            </nav>
            {languages.length > 1 && current && (
              <details className={cx(css.drop, css.language)} name={group}>
                <summary className={css.summary}>
                  <Globe />
                  {/* The name starts with the visible code, so voice control finds it by what it shows. */}
                  <span>{current.code.toUpperCase()}</span>
                  <span className={visuallyHidden}>{`, ${languageWord}: ${current.label}`}</span>
                </summary>
                <ul className={css.list}>
                  {languages.map((language) => (
                    <li key={language.code}>
                      {language === current ? (
                        <span className={cx(css.item, css.current)} aria-current="true" lang={language.code}>
                          {language.label}
                        </span>
                      ) : language.href ? (
                        <a className={css.item} href={language.href} hrefLang={language.code} lang={language.code}>
                          {language.label}
                        </a>
                      ) : (
                        <span className={cx(css.item, css.unavailable)} aria-disabled="true">
                          <span lang={language.code}>{language.label}</span> <small>{unavailable}</small>
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </details>
            )}
            <details className={cx(css.drop, css.menu)} name={group}>
              <summary className={cx(css.summary, css.menuSummary)}>
                <span className={css.menuWord}>{menu}</span>
              </summary>
              <ul className={css.list}>
                {links.map((link) => (
                  <li key={link.href}>
                    <Link className={css.item} href={link.href}>
                      {link.label}
                    </Link>
                  </li>
                ))}
                {github && (
                  <li>
                    <a className={css.item} href={github.href} rel="noopener">
                      <GitHubMark />
                      {githubLabel}
                    </a>
                  </li>
                )}
              </ul>
            </details>
          </div>
          {children}
        </Sheet>
      </header>
    </>
  )
}

/** The island's paper, which holds the header's row and the site's own controls. */
function Sheet({ floating, children }: { floating: boolean; children: ReactNode }) {
  return floating ? <div className={css.sheet}>{children}</div> : <>{children}</>
}

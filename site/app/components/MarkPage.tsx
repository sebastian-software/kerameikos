import type { CSSProperties, ReactNode } from "react"
import { useArdoPageData } from "ardo/runtime"
import { ArdoDocContent } from "ardo/ui"

// A mark's page opens with the centered hero: Ardo renders the title, description, and page
// actions, and kr-hero-doc sets them over the photogravure with the mark above them.
export function MarkPage({ children }: { children?: ReactNode }) {
  const page = useArdoPageData()
  const slug = page?.frontmatter.markHero

  if (typeof slug !== "string") return <ArdoDocContent>{children}</ArdoDocContent>

  const styles = {
    "--kr-hero-photo": `url("/marks/${slug}/hero.webp")`,
    "--kr-hero-mark": `url("/marks/${slug}/mark.svg")`,
  } as CSSProperties

  return (
    <div className="kr-hero-doc" data-mark={slug} style={styles}>
      <ArdoDocContent contentWidth="page">{children}</ArdoDocContent>
    </div>
  )
}

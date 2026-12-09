import type { CSSProperties, ReactNode } from "react"
import { useArdoPageData } from "ardo/runtime"
import { ArdoDocContent } from "ardo/ui"

export function MarkPage({ children }: { children?: ReactNode }) {
  const page = useArdoPageData()
  const slug = page?.frontmatter.markHero

  if (typeof slug !== "string") return <ArdoDocContent>{children}</ArdoDocContent>

  const styles = {
    "--ks-portrait-photo": `url("/marks/${slug}/hero.webp")`,
    "--ks-portrait-mark": `url("/marks/${slug}/mark.svg")`,
  } as CSSProperties

  return (
    <div className="ks-portrait-page" data-mark={slug} style={styles}>
      <ArdoDocContent contentWidth="page">{children}</ArdoDocContent>
    </div>
  )
}

/** A mark that gets its paper disc when the page is dark. Only the one shown is loaded. */
export function Mark({
  slug,
  small = false,
  className,
  eager = false,
}: {
  slug: string
  /** The small version, for sizes below 192 pixels. */
  small?: boolean
  className?: string
  eager?: boolean
}) {
  const file = `/marks/${slug}/${small ? "mark-small" : "mark"}`
  const loading = eager ? "eager" : "lazy"
  const classes = (only: string) => [only, className].filter(Boolean).join(" ")
  return (
    <>
      <img className={classes("kr-only-light")} src={`${file}.svg`} alt="" loading={loading} />
      <img className={classes("kr-only-dark")} src={`${file}-on-dark.svg`} alt="" loading="lazy" />
    </>
  )
}

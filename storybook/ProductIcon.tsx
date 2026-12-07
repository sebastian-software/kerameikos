const localIcons = import.meta.glob<string>("./local/ultimate-light/*.svg", {
  eager: true,
  import: "default",
  query: "?url",
})

export function ProductIcon({ role, className }: { role: string; className?: string }) {
  const url = localIcons[`./local/ultimate-light/${role}.svg`]
  if (!url) return null

  return (
    <span
      className={className ? `ins-icon ${className}` : "ins-icon"}
      style={{ maskImage: `url("${url}")` }}
      aria-hidden="true"
    />
  )
}

// The Greek product family's building blocks as React components. Each one renders the element
// and the .kr-* class of theme/components.css and nothing else, so it needs that stylesheet:
//
//   import "kerameikos/theme.css"
//   import { Band, BandHeader, Action, Lockup } from "kerameikos/react"
//
// The file is plain JavaScript without JSX, so it runs in Node and in every bundler as it is.
// Components that render a link take `as`, for a router's own link: <Action as={Link} to="/docs">.
import { createElement as h } from "react"

const cx = (...parts) => parts.filter(Boolean).join(" ")

/** A product name as live text: Cinzel Hellenic capitals, letter-spaced. */
export function Wordmark({ as = "span", className, ...rest }) {
  return h(as, { ...rest, className: cx("kr-wordmark", className) })
}

/**
 * The small mark beside the name. `mark` is the URL of mark-small.svg; with `markOnDark`
 * (mark-small-on-dark.svg) the mark follows the page into dark mode. `size` is the mark's
 * height, 2rem by default. It is a link when it has `href` or `as`.
 */
export function Lockup({ as, name, mark, markOnDark, size, className, style, ...rest }) {
  const image = (src, only) =>
    h("img", { key: only ?? "mark", className: cx("kr-lockup-mark", only), src, alt: "" })
  return h(
    as ?? (rest.href === undefined ? "span" : "a"),
    {
      ...rest,
      className: cx("kr-lockup", className),
      style: size === undefined ? style : { ...style, "--kr-lockup-mark": size },
    },
    markOnDark ? [image(mark, "kr-only-light"), image(markOnDark, "kr-only-dark")] : image(mark),
    h("span", { className: "kr-lockup-name" }, name),
  )
}

/** The small monospaced line above a headline. `tone="accent"` is the kicker in bronze. */
export function Eyebrow({ as = "p", tone = "quiet", className, ...rest }) {
  return h(as, { ...rest, className: cx(tone === "accent" ? "kr-kicker" : "kr-eyebrow", className) })
}

/** A headline in Cinzel Hellenic. `size="display"` is the one largest line of a page. */
export function Headline({ as, level = 2, size = "headline", className, ...rest }) {
  return h(as ?? `h${level}`, { ...rest, className: cx(size === "display" ? "kr-display" : "kr-headline", className) })
}

/** The paragraph under a headline, at a readable measure. */
export function Lede({ as = "p", className, ...rest }) {
  return h(as, { ...rest, className: cx("kr-lede", className) })
}

/**
 * A full-width band with its content at the page measure. `tone` picks the ground, `scheme`
 * sets the band in light or dark whatever the page is in, and `wrap={false}` leaves the
 * content at full width.
 */
export function Band({ as = "section", tone = "paper", scheme, wrap = true, className, children, ...rest }) {
  return h(
    as,
    {
      ...rest,
      className: cx("kr-band", tone !== "paper" && `kr-band-${tone}`, scheme && `kr-${scheme}`, className),
    },
    wrap ? h("div", { className: "kr-wrap" }, children) : children,
  )
}

/** Kicker, headline, and lede of a band. `id` goes to the headline, for aria-labelledby. */
export function BandHeader({ kicker, title, lede, level = 2, size, center = false, id, className, children, ...rest }) {
  return h(
    "header",
    { ...rest, className: cx("kr-band-header", center && "kr-band-header-center", className) },
    kicker ? h(Eyebrow, { tone: "accent" }, kicker) : null,
    h(Headline, { level, size, id }, title),
    lede ? h(Lede, null, lede) : null,
    children,
  )
}

/** A framed grid with one-pixel rules between its cells. `columns` fixes their number. */
export function Grid({ as = "div", columns, min, className, style, ...rest }) {
  const sized = { ...style }
  if (columns !== undefined) sized["--kr-grid-columns"] = columns
  if (min !== undefined) sized["--kr-grid-min"] = min
  return h(as, { ...rest, className: cx("kr-grid", columns !== undefined && "kr-grid-columns", className), style: sized })
}

/** An aside set off by one rule. `tone="emphasis"` draws it in the accent. */
export function Rail({ as = "aside", tone = "structural", className, ...rest }) {
  return h(as, { ...rest, className: cx("kr-rail", tone === "emphasis" && "kr-rail-emphasis", className) })
}

/** A square, flat action. A link with `href` or `as`, otherwise a button. */
export function Action({ as, variant = "primary", size = "regular", className, ...rest }) {
  const element = as ?? (rest.href === undefined ? "button" : "a")
  const props = {
    ...rest,
    className: cx("kr-action", variant === "quiet" && "kr-action-quiet", size === "small" && "kr-action-small", className),
  }
  if (element === "button" && props.type === undefined) props.type = "button"
  return h(element, props)
}

/** A small framed label, such as a license or a status. */
export function Badge({ as = "span", tone = "quiet", className, ...rest }) {
  return h(as, { ...rest, className: cx("kr-badge", tone === "accent" && "kr-badge-accent", className) })
}

/**
 * A code listing set like print. With `label` it is a named region that the keyboard can reach
 * and scroll.
 */
export function Listing({ code, label, className, children, ...rest }) {
  const region = label ? { role: "region", "aria-label": label, tabIndex: 0 } : null
  return h("pre", { ...region, ...rest, className: cx("kr-listing", className) }, h("code", null, code ?? children))
}

/** A subtree in one scheme, whatever the page is in. */
export function Scheme({ as = "div", scheme, className, ...rest }) {
  return h(as, { ...rest, className: cx(`kr-${scheme}`, className) })
}

const WORKSHOP = [
  {
    key: "software",
    name: "Sebastian Software",
    href: "https://sebastian-software.com",
    text: "The product company behind this family, in Mainz: software we build and use ourselves.",
  },
  {
    key: "consulting",
    name: "Sebastian Consulting",
    href: "https://sebastian-consulting.com",
    text: "The people behind the products, for hire: architecture, integration, and long-term maintenance.",
  },
]

/**
 * The two company logos for a page's foot, on a light ground in both schemes. `software` and
 * `consulting` are the URLs of kerameikos/brands/sebastian-software.svg and
 * sebastian-consulting.svg; `texts` replaces the lines under them, for another language.
 */
export function Workshop({ software, consulting, texts, className, ...rest }) {
  const logos = { software, consulting }
  return h(
    "ul",
    { ...rest, className: cx("kr-workshop", className) },
    WORKSHOP.map(({ key, name, href, text }) =>
      h(
        "li",
        { key },
        h(
          "a",
          { className: "kr-workshop-card kr-light", href },
          h("img", { className: "kr-workshop-logo", src: logos[key], alt: name }),
          h("span", null, texts?.[key] ?? text),
        ),
      ),
    ),
  )
}

const url = (src) => `url(${JSON.stringify(src)})`

/**
 * A page's opening band: a Band with the hero's spacing. Its first child is a HeroHeader.
 * `wrap={false}` leaves the content at full width, for a site with its own content container.
 */
export function Hero({ className, ...rest }) {
  return h(Band, { ...rest, className: cx("kr-hero", className) })
}

/**
 * The opening of a page, in one of two compositions. `side` (the default) sets kicker,
 * headline, lede, and actions at the left, with the photogravure `photo` fading in at the right
 * edge on wide screens in the light scheme. `center` sets the product's `mark` on its paper
 * disc, the name (`title`), and one line (`lede`) over the photogravure, the same in both
 * schemes. `level` is the headline's level, 1 by default; `children` follow the actions.
 */
export function HeroHeader({
  as,
  composition = "side",
  kicker,
  title,
  lede,
  actions,
  photo,
  mark,
  level = 1,
  className,
  style,
  children,
  ...rest
}) {
  const custom = { ...style }
  if (photo !== undefined) custom["--kr-hero-photo"] = url(photo)
  const row = actions ? h("div", { className: "kr-hero-actions" }, actions) : null
  if (composition === "center") {
    if (mark !== undefined) custom["--kr-hero-mark"] = url(mark)
    return h(
      as ?? "header",
      { ...rest, className: cx("kr-hero-center kr-light", className), style: custom },
      mark !== undefined ? h("span", { className: "kr-hero-mark", "aria-hidden": "true" }) : null,
      h(`h${level}`, { className: "kr-hero-name" }, title),
      lede ? h("p", { className: "kr-hero-line" }, lede) : null,
      row,
      children,
    )
  }
  return h(
    as ?? "div",
    { ...rest, className: cx("kr-hero-header", className), style: custom },
    kicker ? h(Eyebrow, null, kicker) : null,
    h(Headline, { level, size: "display", className: "kr-hero-title" }, title),
    lede ? h(Lede, { className: "kr-hero-lede" }, lede) : null,
    row,
    children,
  )
}

/**
 * A photograph with its intrinsic `width` and `height`, loaded lazily, with an optional
 * `caption`. With `href` the image links to the full-size file; the link is named by `label`,
 * or by the caption followed by "View full image". `wide` spans a gallery's full width. Without
 * `src` it renders nothing, so a gallery closes up around a photograph that is missing.
 */
export function Photo({
  src,
  alt = "",
  width,
  height,
  caption,
  href,
  label,
  wide = false,
  loading = "lazy",
  className,
  ...rest
}) {
  if (!src) return null
  const image = h("img", { className: "kr-photo-image", src, alt, width, height, loading, decoding: "async" })
  const name = label ?? (typeof caption === "string" ? `${caption}. View full image` : undefined)
  return h(
    "figure",
    { ...rest, className: cx("kr-photo", wide && "kr-photo-wide", className) },
    href ? h("a", { className: "kr-photo-link", href, "aria-label": name }, image) : image,
    caption ? h("figcaption", { className: "kr-photo-caption" }, caption) : null,
  )
}

/** Photographs in two columns. The first leads across the full width, as does a wide one. */
export function Gallery({ as = "div", className, ...rest }) {
  return h(as, { ...rest, className: cx("kr-gallery", className) })
}

/** Media beside text on wide screens: the text first, then the media with `className="kr-split-media"`. */
export function Split({ as = "div", className, ...rest }) {
  return h(as, { ...rest, className: cx("kr-split", className) })
}

/** Numbered points between rules: each item has a `title` and a `text`. */
export function Ledger({ items, className, ...rest }) {
  return h(
    "ol",
    { ...rest, className: cx("kr-ledger", className) },
    items.map((item, index) =>
      h(
        "li",
        { key: item.key ?? index, className: "kr-ledger-item" },
        h("span", { className: "kr-nums kr-ledger-number", "aria-hidden": "true" }, String(index + 1).padStart(2, "0")),
        h("strong", { className: "kr-ledger-title" }, item.title),
        h("span", { className: "kr-ledger-text" }, item.text),
      ),
    ),
  )
}

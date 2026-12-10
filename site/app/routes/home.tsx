import type { CSSProperties, ReactNode } from "ardo/react"
import type { ArdoMetaFunction } from "ardo/runtime"
import { ArdoContentContainer } from "ardo/ui"
import {
  Action,
  Badge,
  Band,
  BandHeader,
  Eyebrow,
  Grid,
  Headline,
  Lede,
  Listing,
  Lockup,
  Rail,
  Workshop,
} from "kerameikos/react"

import ideaPhoto from "../assets/homepage/idee-figur-bei-der-arbeit.webp"
import { Mark } from "../components/Mark"
import { ProductPlate } from "../components/Product"
import { palette, products } from "../family"

// The page owns its width: full-width bands with Ardo's content column inside.
export const handle = { layout: "bare" }

const SITE = "https://kerameikos.design/"
const DESCRIPTION =
  "The marks, lockups, typeface, palette, and building blocks of Sebastian Software's products with ancient-Greek names."

// What a shared link shows. The picture is rendered by tools/build-og.mjs.
export const meta: ArdoMetaFunction = () => [
  { title: "Kerameikos: the Greek product family" },
  { name: "description", content: DESCRIPTION },
  { tagName: "link", rel: "canonical", href: SITE },
  { property: "og:type", content: "website" },
  { property: "og:title", content: "Kerameikos" },
  { property: "og:description", content: DESCRIPTION },
  { property: "og:url", content: SITE },
  { property: "og:image", content: `${SITE}og-image.png` },
  { property: "og:image:width", content: "1200" },
  { property: "og:image:height", content: "630" },
  { property: "og:image:alt", content: "The marks of the family, each a figure in navy inside a bronze ring" },
  { name: "twitter:card", content: "summary_large_image" },
]

const NUMBERS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"]
const count = NUMBERS[products.length] ?? String(products.length)
const featured = products[0]

// What the marks have taught so far, from the README.
const LESSONS = [
  {
    title: "A figure or a scene carries a mark",
    text: "A trumpet, a bowl, a scroll on its own stayed a prop. The herald sounding the trumpet worked at once.",
  },
  {
    title: "A mark must not point the wrong way",
    text: "Nobody reads translation from a youth writing on a tablet, and that is fine. A winged runner for a booking tool reads as delivery, and that is not.",
  },
  {
    title: "Bronze marks the one thing the picture is about",
    text: "The flame, the trumpet, the new spoke. Where there is no such thing, it sits in a few small fittings.",
  },
  {
    title: "Marks are made for large uses",
    text: "Websites, marketing, and documents show them large, and their details count there. At favicon size the figure only has to remain recognizable.",
  },
]

const FRAME = [
  ["Gold ring", "Center line at radius 112, ten units wide. It is drawn last, on top of everything."],
  ["Paper ring", "Radius 97 to 107, and always empty: navy never touches gold."],
  ["Window", "Radius 97. The motif lives inside it, stands on its base, and is cut by the lower edge."],
  ["Small version", "Below 192 pixels the paper ring goes and the figure is redrawn with less detail."],
]

const MARK_COLORS = [
  ["Navy", "mark-navy", "The mass of every motif, and the ink of every page."],
  ["Bronze", "mark-bronze", "The ring, and the one thing a picture is about."],
  ["Paper", "mark-paper", "The ground, skin, and the lines cut into the navy."],
] as const

const INSTALL = `pnpm add github:sebastian-software/kerameikos

// tokens, typeface, and building blocks
import "kerameikos/theme.css"
// the theme for sites built with Ardo, and its headings
import { KERAMEIKOS_ARDO_THEME } from "kerameikos/ardo"
import "kerameikos/ardo.css"
// the building blocks as React components
import { Band, BandHeader, Action, Lockup } from "kerameikos/react"`

function Specimen({ title, code, children }: { title: string; code: string; children: ReactNode }) {
  return (
    <div className="ks-specimen">
      <h3 className="kr-label">{title}</h3>
      <div className="ks-specimen-shown">{children}</div>
      <Listing label={`${title} in React`} code={code} />
    </div>
  )
}

export default function HomePage() {
  const token = (name: string) => palette.find((entry) => entry.name === name)

  return (
    <div className="kr-page ks-home">
      <Band as="div" wrap={false} className="ks-hero">
        <ArdoContentContainer>
          <div className="ks-hero-grid">
            <div className="ks-hero-text">
              <Eyebrow>Sebastian Software · The Greek product family</Eyebrow>
              <Headline level={1} size="display">
                {count} products, one potters’ quarter
              </Headline>
              <Lede>
                Each of our products with an ancient-Greek name carries a figure from the Greek world at work, drawn
                like the painting on a vase: navy on paper, one bronze accent, one shared ring. The Kerameikos was
                the quarter of Athens where those vases were made. This is ours: the marks, the typeface, the
                palette, and the building blocks of the family’s websites.
              </Lede>
              <p className="ks-actions">
                <Action href="#family">Meet the family</Action>
                <Action variant="quiet" href="/guide/theme/">
                  Use the theme
                </Action>
              </p>
            </div>
            <figure className="ks-hero-figure">
              <a href={`#${featured.slug}`} aria-label={`${featured.name}, the first of the family`}>
                <Mark slug={featured.slug} eager />
              </a>
              <figcaption>
                <span className="kr-label">{featured.name}</span> {featured.motif}: {featured.stands}.
              </figcaption>
            </figure>
          </div>
          <nav className="ks-frieze" aria-label="Products" style={{ "--ks-count": products.length } as CSSProperties}>
            {products.map((product) => (
              <a key={product.slug} href={`#${product.slug}`}>
                <Mark slug={product.slug} small eager />
                <span>{product.name}</span>
              </a>
            ))}
          </nav>
        </ArdoContentContainer>
      </Band>

      <Band tone="parchment" wrap={false} aria-labelledby="idea">
        <ArdoContentContainer>
          <div className="ks-idea-intro">
            <BandHeader
              id="idea"
              kicker="The idea"
              title="A figure at work, older than software"
              lede="Each product is named after a figure or a word from the ancient Greek world. Its mark shows that figure, or a scene from its story: something that stands for what the product does."
            />
            <img
              className="ks-idea-photo"
              src={ideaPhoto}
              alt="A vase painter brushes the figure of a craftsperson onto a dark clay vessel."
              width={1440}
              height={960}
              loading="lazy"
              decoding="async"
            />
          </div>
          <ol className="ks-ledger">
            {LESSONS.map((lesson, index) => (
              <li key={lesson.title}>
                <span className="kr-nums ks-ledger-number">{String(index + 1).padStart(2, "0")}</span>
                <strong>{lesson.title}</strong>
                <span>{lesson.text}</span>
              </li>
            ))}
          </ol>
        </ArdoContentContainer>
      </Band>

      <Band wrap={false} id="family" aria-labelledby="family-title">
        <ArdoContentContainer>
          <BandHeader
            id="family-title"
            kicker="The family"
            title={`${count} figures, one ring`}
            lede="Every member with its mark, what it does, and where it lives. A brand package holds all files of one product; single files are one click further."
          />
          <Grid columns={2} className="ks-plates">
            {products.map((product) => (
              <ProductPlate key={product.slug} product={product} />
            ))}
          </Grid>
        </ArdoContentContainer>
      </Band>

      <Band tone="mist" wrap={false} aria-labelledby="frame">
        <ArdoContentContainer>
          <div className="ks-split">
            <a className="ks-frame kr-light" href="/frame/ring-template.svg" download>
              <img src="/frame/ring-template.svg" alt="The ring frame with its guides" loading="lazy" />
            </a>
            <div>
              <BandHeader
                id="frame"
                kicker="The frame"
                title="One ring, one number"
                lede="Everything is measured on a 240-unit square. One number sets the rest: the ring is ten units wide."
              />
              <dl className="ks-rules">
                {FRAME.map(([term, rule]) => (
                  <div key={term}>
                    <dt className="kr-label">{term}</dt>
                    <dd>{rule}</dd>
                  </div>
                ))}
              </dl>
              <p className="ks-actions">
                <Action variant="quiet" href="/guide/frame/">
                  Read the frame rule
                </Action>
                <a href="/frame/ring-blank.svg" download>
                  Empty frame (.svg)
                </a>
              </p>
            </div>
          </div>
          <div className="ks-sizes" aria-label={`The ${featured.name} mark and its small version`}>
            <figure>
              <img src={`/marks/${featured.slug}/mark.svg`} alt="" loading="lazy" className="kr-only-light ks-size-full" />
              <img src={`/marks/${featured.slug}/mark-on-dark.svg`} alt="" loading="lazy" className="kr-only-dark ks-size-full" />
              <figcaption>
                <span className="kr-label">Mark</span> From 192 pixels, where its details count.
              </figcaption>
            </figure>
            <figure>
              <span className="ks-size-row">
                {["4rem", "2rem", "1rem"].map((size) => (
                  <span key={size} style={{ width: size, height: size }}>
                    <Mark slug={featured.slug} small />
                  </span>
                ))}
              </span>
              <figcaption>
                <span className="kr-label">Small</span> Below 192 pixels: the same figure with less detail, down to a
                favicon.
              </figcaption>
            </figure>
          </div>
        </ArdoContentContainer>
      </Band>

      <Band wrap={false} aria-labelledby="palette">
        <ArdoContentContainer>
          <BandHeader
            id="palette"
            kicker="Palette"
            title="Navy, bronze, paper"
            lede="The marks use three colors, and they never change. Pages add a darker bronze that can carry text, and a night palette for dark mode."
          />
          <ul className="ks-colors">
            {MARK_COLORS.map(([name, key, use]) => (
              <li key={key}>
                <span className="ks-color" style={{ background: token(key)?.light }} />
                <strong>{name}</strong>
                <code>{token(key)?.light}</code>
                <span>{use}</span>
              </li>
            ))}
          </ul>
          <details className="ks-tokens">
            <summary>
              <span className="kr-label">All {palette.length} tokens, light and dark</span>
            </summary>
            <div className="ks-scroll" tabIndex={0} role="region" aria-label="All tokens, light and dark">
              <table>
                <thead>
                  <tr>
                    {["Token", "Light", "Dark", "Use"].map((column) => (
                      <th key={column} scope="col" className="kr-label">
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {palette.map((entry) => (
                    <tr key={entry.name}>
                      <th scope="row">
                        <code>--kr-{entry.name}</code>
                      </th>
                      {[entry.light, entry.dark].map((value, index) => (
                        <td key={index}>
                          <span className="ks-chip" style={{ background: value }} />
                          <code>{value}</code>
                        </td>
                      ))}
                      <td>{entry.use}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </ArdoContentContainer>
      </Band>

      <Band scheme="dark" wrap={false} aria-labelledby="typeface" className="ks-type">
        <ArdoContentContainer>
          <Eyebrow tone="accent" id="typeface" as="h2">
            Typeface
          </Eyebrow>
          <p className="ks-type-specimen" aria-hidden="true">
            ΑΒΓΔΕ
          </p>
          <p className="ks-type-names">{products.map((product) => product.name).join(" · ")}</p>
          <div className="ks-type-note">
            <Lede>
              Cinzel Hellenic is Cinzel with a restrained Greek tint, such as an A without its crossbar. It sets
              product names and headlines, in capitals. Everything that is read stays in the reader’s own system
              face.
            </Lede>
            <p className="ks-downloads">
              <a href="/CinzelHellenic-Regular.woff2" download>
                CinzelHellenic-Regular.woff2
              </a>
              <a href="/CinzelHellenic-Regular.ttf" download>
                CinzelHellenic-Regular.ttf
              </a>
              <a href="/OFL.txt">SIL Open Font License</a>
            </p>
          </div>
        </ArdoContentContainer>
      </Band>

      <Band tone="parchment" wrap={false} aria-labelledby="blocks">
        <ArdoContentContainer>
          <BandHeader
            id="blocks"
            kicker="For the family’s websites"
            title="Building blocks"
            lede="The page style as classes and React components, colored and sized by the tokens only. This page is built from them."
          />
          <Grid columns={3} className="ks-specimens">
            <Specimen
              title="Lockup"
              code={`<Lockup href="/" name="${featured.name}"\n  mark={mark} markOnDark={markOnDark} />`}
            >
              <Lockup
                href={`#${featured.slug}`}
                name={featured.name}
                mark={`/marks/${featured.slug}/mark-small.svg`}
                markOnDark={`/marks/${featured.slug}/mark-small-on-dark.svg`}
              />
            </Specimen>
            <Specimen
              title="Band header"
              code={`<BandHeader kicker="Proof"\n  title="Measured, not claimed"\n  lede="Every number …" />`}
            >
              <BandHeader
                kicker="Proof"
                title="Measured, not claimed"
                level={4}
                lede="Every number on the page comes from a checked-in run."
              />
            </Specimen>
            <Specimen
              title="Actions"
              code={`<Action href="/start">Get started</Action>\n<Action variant="quiet" href="/docs">\n  Read the docs\n</Action>`}
            >
              <p className="ks-actions">
                <Action href="/guide/theme/">Get started</Action>
                <Action variant="quiet" href="/guide/style-guide/">
                  Read the docs
                </Action>
              </p>
            </Specimen>
            <Specimen
              title="Badges and figures"
              code={`<Badge tone="accent">Open source · MIT</Badge>\n<Badge>Commercial</Badge>\n<span className="kr-nums">v2.2.0</span>`}
            >
              <p className="ks-actions">
                <Badge tone="accent">Open source · MIT</Badge>
                <Badge>Commercial</Badge>
                <span className="kr-nums">v2.2.0 · 47,091 a month</span>
              </p>
            </Specimen>
            <Specimen title="Rail" code={`<Rail tone="emphasis">\n  <p className="kr-label">In plain words</p>\n  <p>An aside stands beside …</p>\n</Rail>`}>
              <Rail tone="emphasis">
                <p className="kr-label">In plain words</p>
                <p>An aside stands beside what it explains, set off by one rule.</p>
              </Rail>
            </Specimen>
            <Specimen title="Hairline grid" code={`<Grid columns={3}>\n  <div>Extract</div>\n  <div>Translate</div>\n  <div>Ship</div>\n</Grid>`}>
              <Grid columns={3} className="ks-cells">
                <div>Extract</div>
                <div>Translate</div>
                <div>Ship</div>
              </Grid>
            </Specimen>
          </Grid>
          <div className="ks-install">
            <Listing label="Installing and importing the theme" code={INSTALL} />
            <p className="ks-actions">
              <Action href="/guide/theme/">Using the theme</Action>
              <Action variant="quiet" href="/guide/style-guide/">
                Style guide
              </Action>
            </p>
            <p className="ks-downloads">
              {["theme.css", "tokens.css", "font.css", "components.css", "tailwind.css", "ardo.js", "ardo.css", "tokens.json"].map(
                (file) => (
                  <a key={file} href={`/theme/${file}`} download>
                    {file}
                  </a>
                ),
              )}
            </p>
          </div>
        </ArdoContentContainer>
      </Band>

      <Band wrap={false} aria-labelledby="workshop">
        <ArdoContentContainer>
          <Eyebrow id="workshop" as="h2" className="ks-section-title">
            The workshop
          </Eyebrow>
          <Workshop
            className="ks-workshop"
            software="/brands/sebastian-software.svg"
            consulting="/brands/sebastian-consulting.svg"
          />
        </ArdoContentContainer>
      </Band>
    </div>
  )
}

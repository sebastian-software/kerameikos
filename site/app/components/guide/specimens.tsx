// The specimens of the Components page (site/app/pages/guide/components.mdx). Each renders the
// real component from react/index.js with the family's own copy; Specimen shows its HTML.
import {
  Action,
  Badge,
  Band,
  BandHeader,
  Eyebrow,
  Gallery,
  Grid,
  Headline,
  Hero,
  HeroHeader,
  Lede,
  Ledger,
  Listing,
  Lockup,
  Photo,
  Rail,
  Scheme,
  Split,
  Workshop,
  Wordmark,
} from "../../../../react/index.js"
import captions from "../../../../marks/photography.json"
import sizes from "../../assets/photo-sizes.json"
import { products } from "../../family"
import { Specimen } from "./Specimen"

const product = (slug: string) => products.find((entry) => entry.slug === slug)!
const tereon = product("tereon")
const curano = product("curano")
const gramano = product("gramano")
const hermogen = product("hermogen")
const terminaro = product("terminaro")

const photoCaptions: Record<string, Record<string, string>> = captions
const photoSizes: Record<string, number[]> = sizes.primary
/** A mark's photograph by role, with its caption and intrinsic size. */
const photo = (slug: string, role: string) => {
  const [width, height] = photoSizes[role] ?? photoSizes.default
  const src = `/marks/${slug}/photos/${role}.webp`
  return { src, href: src, width, height, caption: photoCaptions[slug][role] }
}
const small = (slug: string) => `/marks/${slug}/mark-small.svg`
const smallOnDark = (slug: string) => `/marks/${slug}/mark-small-on-dark.svg`

const NUMBERS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"]
const count = NUMBERS[products.length] ?? String(products.length)

const HOME_LEDE =
  "Each of our products with an ancient-Greek name carries a figure from the Greek world at work, drawn like the painting on a vase: navy on paper, one bronze accent, one shared ring."

export function WordmarkSpecimens() {
  return (
    <Specimen
      name="Wordmark"
      title="Product names"
      react={`<Wordmark>${tereon.name}</Wordmark>\n<Wordmark as="h3">${terminaro.name}</Wordmark>`}
    >
      <p className="ks-gs-row">
        {products.slice(0, 6).map((entry) => (
          <Wordmark key={entry.slug}>{entry.name}</Wordmark>
        ))}
      </p>
    </Specimen>
  )
}

export function LockupSpecimens() {
  return (
    <>
      <Specimen
        name="Lockup"
        title="In a header, and larger"
        react={`<Lockup href="/" name="${tereon.name}"\n  mark={markSmall} markOnDark={markSmallOnDark} />\n<Lockup name="${tereon.name}" mark={markSmall} size="3rem" />`}
      >
        <div className="ks-gs-row">
          <Lockup href="#lockup" name={tereon.name} mark={small("tereon")} markOnDark={smallOnDark("tereon")} />
          <Lockup name={tereon.name} mark={small("tereon")} markOnDark={smallOnDark("tereon")} size="3rem" />
        </div>
      </Specimen>
      <Specimen
        name="Lockup"
        title="Keyboard focus, drawn statically"
        react={`<Lockup href="/" name="${curano.name}" mark={markSmall} />`}
        note="Tab to the lockup above to see the same ring live."
      >
        <Lockup href="#lockup" name={curano.name} mark={small("curano")} markOnDark={smallOnDark("curano")} className="ks-gs-focus" />
      </Specimen>
    </>
  )
}

export function EyebrowSpecimens() {
  return (
    <Specimen
      name="Eyebrow"
      title="Quiet and accent"
      react={`<Eyebrow>Sebastian Software · The Greek product family</Eyebrow>\n<Eyebrow tone="accent">The idea</Eyebrow>`}
    >
      <div className="ks-gs-stack">
        <Eyebrow>Sebastian Software · The Greek product family</Eyebrow>
        <Eyebrow tone="accent">The idea</Eyebrow>
      </div>
    </Specimen>
  )
}

export function HeadlineSpecimens() {
  return (
    <Specimen
      name="Headline"
      title="Display and headline"
      react={`<Headline level={1} size="display">${count} products, one potters’ quarter</Headline>\n<Headline level={2}>A figure at work, older than software</Headline>`}
      note="The specimens use levels 3 and 4, because this page already has its h1."
    >
      <div className="ks-gs-stack">
        <Headline level={3} size="display">
          {count} products, one potters’ quarter
        </Headline>
        <Headline level={4}>A figure at work, older than software</Headline>
      </div>
    </Specimen>
  )
}

export function LedeSpecimens() {
  return (
    <Specimen name="Lede" title="Under a headline" react={`<Lede>${gramano.what}</Lede>`}>
      <Lede>{gramano.what}</Lede>
    </Specimen>
  )
}

export function BandSpecimens() {
  return (
    <Specimen
      name="Band"
      title="Paper, parchment, mist"
      react={`<Band aria-labelledby="family">…</Band>\n<Band tone="parchment" aria-labelledby="idea">…</Band>\n<Band tone="mist" aria-labelledby="frame">…</Band>`}
    >
      <div>
        {(["paper", "parchment", "mist"] as const).map((tone) => (
          <Band key={tone} tone={tone} aria-label={`A ${tone} band`}>
            <Eyebrow tone="accent">{tone}</Eyebrow>
          </Band>
        ))}
      </div>
    </Specimen>
  )
}

export function BandHeaderSpecimens() {
  return (
    <>
      <Specimen
        name="BandHeader"
        title="Kicker, headline, lede"
        react={`<BandHeader id="proof" kicker="Proof" title="Measured, not claimed"\n  lede="Every number on the page comes from a checked-in run." />`}
      >
        <BandHeader
          kicker="Proof"
          title="Measured, not claimed"
          level={3}
          lede="Every number on the page comes from a checked-in run."
        />
      </Specimen>
      <Specimen
        name="BandHeader"
        title="Centered"
        react={`<BandHeader center kicker="The family" title="${count} figures, one ring" />`}
      >
        <BandHeader center kicker="The family" title={`${count} figures, one ring`} level={3} />
      </Specimen>
    </>
  )
}

export function HeroSpecimens() {
  return (
    <>
      <Specimen
        name="Hero"
        title="Beside the text, with the photogravure"
        react={`<Hero aria-labelledby="start">\n  <HeroHeader\n    photo="/hero.webp"\n    kicker="Sebastian Software · The Greek product family"\n    title="${count} products, one potters’ quarter"\n    lede="Each of our products …"\n    actions={<>\n      <Action href="#family">Meet the family</Action>\n      <Action variant="quiet" href="/guide/theme/">Use the theme</Action>\n    </>}\n  />\n</Hero>`}
        note="The photograph appears from a 60rem wide window, in the light scheme only."
      >
        <Hero aria-label="The home page's hero">
          <HeroHeader
            level={3}
            photo="/homepage/hero-toepferviertel.webp"
            kicker="Sebastian Software · The Greek product family"
            title={`${count} products, one potters’ quarter`}
            lede={HOME_LEDE}
            actions={
              <>
                <Action href="#hero">Meet the family</Action>
                <Action variant="quiet" href="/guide/theme/">
                  Use the theme
                </Action>
              </>
            }
          />
        </Hero>
      </Specimen>
      <Specimen
        name="Hero"
        title="A German headline, without a photograph"
        react={`<Hero>\n  <HeroHeader kicker="${curano.name}" title="Tägliche Abhängigkeitspflege …" lede="…" />\n</Hero>`}
      >
        <Hero aria-label="A hero without a photograph">
          <HeroHeader
            level={3}
            kicker={`${curano.name} · Abhängigkeitspflege`}
            title="Tägliche Abhängigkeitspflege: Aktualisierungsvorschläge als geprüfte, projektbewusste Pull-Requests"
            lede="Curano hält Repositories aktuell, indem es findet, was sich zu aktualisieren lohnt, und daraus geprüfte Pull-Requests macht."
          />
        </Hero>
      </Specimen>
    </>
  )
}

export function HeroHeaderSpecimens() {
  return (
    <>
      <Specimen
        name="HeroHeader"
        title="Centered: mark, name, one line"
        react={`<HeroHeader composition="center"\n  photo="/marks/hermogen/hero.webp" mark="/marks/hermogen/mark.svg"\n  title="${hermogen.name}" lede="${hermogen.what}" />`}
        note="Light in both schemes, like the photograph under it. Ardo pages get the same composition with kr-hero-doc on a wrapper."
      >
        <HeroHeader
          composition="center"
          level={3}
          photo="/marks/hermogen/hero.webp"
          mark="/marks/hermogen/mark.svg"
          title={hermogen.name}
          lede={hermogen.what}
        />
      </Specimen>
      <Specimen
        name="HeroHeader"
        title="A long name and a German line"
        react={`<HeroHeader composition="center" photo={hero} mark={mark}\n  title="Hermogenes von Priene" lede="…" />`}
      >
        <HeroHeader
          composition="center"
          level={3}
          photo="/marks/hermogen/hero.webp"
          mark="/marks/hermogen/mark.svg"
          title="Hermogenes von Priene"
          lede="Eine native Engine, die gerasterte Zeichen, Symbole und Schriftzüge in saubere, bearbeitbare geometrische SVG-Dateien zurückverwandelt."
          actions={
            <Action size="small" href="/packages/hermogen.zip" download>
              Markenpaket (.zip)
            </Action>
          }
        />
      </Specimen>
    </>
  )
}

export function SplitSpecimens() {
  return (
    <Specimen
      name="Split"
      title="Text, then a photograph"
      react={`<Split>\n  <BandHeader kicker="The idea" title="…" lede="…" />\n  <Photo className="kr-split-media" src="/lead.webp" alt="…" width={1440} height={960} />\n</Split>`}
      note="Side by side from 54rem; below that the photograph follows the text."
    >
      <Split>
        <BandHeader kicker={curano.name} title={curano.motif} level={3} lede={`It stands for ${curano.stands}.`} />
        <Photo
          className="kr-split-media"
          src="/marks/curano/photos/lead.webp"
          alt={photoCaptions.curano.lead}
          width={1440}
          height={960}
        />
      </Split>
    </Specimen>
  )
}

export function PhotoSpecimens() {
  return (
    <>
      <Specimen
        name="Photo"
        title="With a caption and a link to the full size"
        react={`<Photo src="/action.webp" href="/action.webp" width={1440} height={960}\n  caption="${photoCaptions.stentaro.action}" />`}
      >
        <div className="ks-gs-narrow">
          <Photo {...photo("stentaro", "action")} />
        </div>
      </Specimen>
      <Specimen
        name="Photo"
        title="Keyboard focus, drawn statically, and no caption"
        react={`<Photo src="/detail.webp" alt="${photoCaptions.stentaro.detail}" width={1440} height={1080} />`}
        note="Without a caption the photograph needs its alt text."
      >
        <div className="ks-gs-row">
          <div className="ks-gs-narrow">
            <figure className="kr-photo">
              <a className="kr-photo-link ks-gs-focus" href="/marks/stentaro/photos/detail.webp" aria-label={`${photoCaptions.stentaro.detail}. View full image`}>
                <img className="kr-photo-image" src="/marks/stentaro/photos/detail.webp" alt="" width={1440} height={1080} loading="lazy" />
              </a>
            </figure>
          </div>
          <div className="ks-gs-narrow">
            <Photo src="/marks/stentaro/photos/detail.webp" alt={photoCaptions.stentaro.detail} width={1440} height={1080} />
          </div>
        </div>
      </Specimen>
    </>
  )
}

export function GallerySpecimens() {
  return (
    <>
      <Specimen
        name="Gallery"
        title="The first photograph leads, a wide one spans"
        react={`<Gallery>\n  <Photo {...lead} />\n  <Photo {...action} />\n  <Photo {...detail} />\n  <Photo {...chapter} wide />\n</Gallery>`}
      >
        <Gallery>
          <Photo {...photo("tereon", "lead")} />
          <Photo {...photo("tereon", "action")} />
          <Photo {...photo("tereon", "detail")} />
          <Photo {...photo("tereon", "chapter")} wide />
        </Gallery>
      </Specimen>
      <Specimen
        name="Gallery"
        title="One photograph, and one missing"
        react={`<Gallery>\n  <Photo {...history} />\n  <Photo src={photos.missing} width={1440} height={960} />\n</Gallery>`}
        note="A Photo without src renders nothing, so the gallery closes up around it."
      >
        <Gallery>
          <Photo {...photo("tereon", "history")} />
          <Photo src={undefined} width={1440} height={960} caption="A photograph that has not been made yet" />
        </Gallery>
      </Specimen>
    </>
  )
}

const DOS = [
  { title: "One bronze accent per view", text: "Spend it on the one thing that matters on the screen, never as decoration." },
  { title: "Names in Cinzel Hellenic capitals", text: "Everything that is read stays in the reader’s own system face." },
  { title: "Real output, with its source", text: "Show what the product does, and say where every number comes from." },
]

export function LedgerSpecimens() {
  return (
    <Specimen
      name="Ledger"
      title="Numbered points"
      react={`<Ledger items={[\n  { title: "One bronze accent per view", text: "Spend it on …" },\n  …\n]} />`}
      note="Below 48rem the text moves under its title."
    >
      <Ledger items={DOS} />
    </Specimen>
  )
}

export function GridSpecimens() {
  const three = [tereon, curano, gramano]
  return (
    <>
      <Specimen
        name="Grid"
        title="Three columns"
        react={`<Grid columns={3}>\n  <div>${three[0].name}</div>\n  <div>${three[1].name}</div>\n  <div>${three[2].name}</div>\n</Grid>`}
      >
        <Grid columns={3} className="ks-gs-cells">
          {three.map((entry) => (
            <div key={entry.slug}>
              <Wordmark>{entry.name}</Wordmark>
            </div>
          ))}
        </Grid>
      </Specimen>
      <Specimen name="Grid" title="A single cell" react={`<Grid>\n  <div>${terminaro.what}</div>\n</Grid>`}>
        <Grid className="ks-gs-cells">
          <div>{terminaro.what}</div>
        </Grid>
      </Specimen>
    </>
  )
}

export function RailSpecimens() {
  return (
    <Specimen
      name="Rail"
      title="Structural and emphasis"
      react={`<Rail>…</Rail>\n<Rail tone="emphasis">\n  <p className="kr-label">In plain words</p>\n  <p>…</p>\n</Rail>`}
    >
      <div className="ks-gs-stack">
        <Rail>
          <p>{tereon.name} counts what people read, not who they are.</p>
        </Rail>
        <Rail tone="emphasis">
          <p className="kr-label">In plain words</p>
          <p>An aside stands beside what it explains, set off by one rule.</p>
        </Rail>
      </div>
    </Specimen>
  )
}

export function ActionSpecimens() {
  return (
    <>
      <Specimen
        name="Action"
        title="Primary, quiet, small"
        react={`<Action href="/start">Get started</Action>\n<Action variant="quiet" href="/docs">Read the docs</Action>\n<Action size="small" href="/packages/tereon.zip" download>Brand package (.zip)</Action>`}
        note="Hover darkens the bronze; the quiet action turns bronze."
      >
        <div className="ks-gs-row">
          <Action href="/guide/theme/">Get started</Action>
          <Action variant="quiet" href="/guide/style-guide/">
            Read the docs
          </Action>
          <Action size="small" href="/packages/tereon.zip" download>
            Brand package (.zip)
          </Action>
        </div>
      </Specimen>
      <Specimen
        name="Action"
        title="A button, with keyboard focus drawn statically"
        react={`<Action onClick={copy}>Copy the install line</Action>`}
      >
        <div className="ks-gs-row">
          <Action>Copy the install line</Action>
          <Action variant="quiet" className="ks-gs-focus">
            Copy the install line
          </Action>
        </div>
      </Specimen>
    </>
  )
}

export function BadgeSpecimens() {
  return (
    <Specimen
      name="Badge"
      title="Accent and quiet"
      react={`<Badge tone="accent">Open source · MIT</Badge>\n<Badge>Commercial</Badge>`}
    >
      <p className="ks-gs-row">
        <Badge tone="accent">Open source · MIT OR Apache-2.0</Badge>
        <Badge>Commercial</Badge>
      </p>
    </Specimen>
  )
}

export function ListingSpecimens() {
  return (
    <Specimen
      name="Listing"
      title="A labeled listing"
      react={`<Listing label="Installing the theme" code={install} />`}
      note="With a label it is a region the keyboard can reach and scroll."
    >
      <Listing label="Installing the theme" code={`pnpm add github:sebastian-software/kerameikos\n\nimport "kerameikos/theme.css"`} />
    </Specimen>
  )
}

export function SchemeSpecimens() {
  return (
    <Specimen
      name="Scheme"
      title="Light and dark, whatever the page is in"
      react={`<Scheme scheme="light">…</Scheme>\n<Scheme scheme="dark">…</Scheme>`}
    >
      <Grid columns={2}>
        {(["light", "dark"] as const).map((scheme) => (
          <Scheme key={scheme} scheme={scheme} className="kr-page ks-gs-cells">
            <div className="ks-gs-stack">
              <Eyebrow tone="accent">{`kr-${scheme}`}</Eyebrow>
              <Lockup name={tereon.name} mark={small("tereon")} markOnDark={smallOnDark("tereon")} />
              <p>
                <Action size="small" href="#scheme">
                  Get started
                </Action>
              </p>
            </div>
          </Scheme>
        ))}
      </Grid>
    </Specimen>
  )
}

export function WorkshopSpecimens() {
  return (
    <Specimen
      name="Workshop"
      title="At a page's foot"
      react={`<Workshop software={softwareLogo} consulting={consultingLogo} />`}
    >
      <Workshop software="/brands/sebastian-software.svg" consulting="/brands/sebastian-consulting.svg" />
    </Specimen>
  )
}

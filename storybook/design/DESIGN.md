# Inschrift

Inschrift is the light-theme landing-page exploration for Palamedes. Use the
[first Inschrift concept](references/runde-1-inschrift.webp) as the compositional
reference and [the Kerameikos style guide](../../DESIGN.md) for shared brand
assets and tokens. The full sequence and individual sections live in Storybook.

## Scale and spacing

The primary review viewport is 1,400 CSS pixels. At that width the hero mark
is 228 px, the product title tops out at 125 px, the italic lead at 52 px and
chapter headlines at 47 px. The forest diagram uses icons up to 77 px. This is
approximately two thirds of the first implementation. Body text, code and
controls keep their own readable minimum sizes.

Use the section spacing and group spacing custom properties in
[`stories.css`](../stories.css). A heading stays close to its explanation, a
diagram to its labels and a paragraph to its link. The extra vertical distance
belongs at changes of subject. Keep the 1,400 px reading rhythm when adding
sections and check narrower widths for legibility and horizontal overflow.

## Composition

- Open with the actual Palamedes mark over the pale blue Attic relief, centered
  Cinzel Hellenic capitals and a short italic lead. Kerameikos appears as a
  secondary family link.
- Pair a framed TypeScript example with its rendered result. The sample uses
  Palamedes’s actual `Trans` macro. Keep the example and the result on a common
  baseline and let the display copy reflow as the language changes.
- Introduce the forest chapter with the Greek-key edge and the olive motif.
  Use a single aligned flow from first view to lazy navigation and reuse. The
  10,000+ figure describes the size of an example application’s catalog.
- Carry through to the technical chapters with parchment, paper and a muted
  terracotta comparison. Use rules at structural joins. The first column of
  a table aligns with the surrounding copy. Reserve frames for examples or
  genuinely contained tools.
- Keep product illustrations, framework marks and the shared icon set
  distinct. Use [the Ultimate Light registry](../product-icons.json) for the
  recurring concepts. Locally licensed SVGs are loaded through
  [the Storybook setup](../../README.md#storybook).

## Content and evidence

The long-form sequence is product introduction, live translation, catalog
workflow, browser delivery, catalog delivery and runtime cost, framework
integrations and demo matrix, authoring-model comparison, then adoption FAQ
and next steps. The forest chapter follows Inschrift.

- The code sample and translated strings are based on
  [the Palamedes journey](https://github.com/sebastian-software/palamedes/blob/main/site/app/data/journey.ts).
- The delivery comparison illustrates a large application with 10,000+
  strings in its active-language catalog. Upfront delivery requests the whole
  catalog. Graph delivery waits for the compiled message fragments required
  by the entry modules and loads more with lazy views. Fragments can be
  separate ESM dependencies. Framework prefetch and eager imports can bring
  a module and its fragments forward.
- The forest chapter plays a short Overview–Billing–Overview session when it
  scrolls into view. A gold outline marks the active page and the illustrative
  network log shows its code and messages loading. The return adds no new
  requests. With reduced motion, the complete log is visible immediately.
- The [live fragment demo](https://palamedes.dev/message-splitting) and the
  [Next.js adapter documentation](https://github.com/sebastian-software/palamedes/blob/main/docs/api/next-plugin.md#app-router-catalog-delivery)
  describe browser delivery. Browser runtime size and retained heap are
  separate [measurements](https://github.com/sebastian-software/palamedes/tree/main/benchmarks).
  The number of messages in a catalog supports the scenario, and the bytes
  saved depend on the app’s actual module and message graph.
- The demo matrix follows
  [Palamedes’s deployment manifest](https://github.com/sebastian-software/palamedes/blob/main/site/app/data/matrix.ts).
  The official framework marks come from the Palamedes site’s framework assets.
- Preserve the documented scope when carrying performance data into another
  product page and use the original reports for updates.

The [ImageGen archive](IMAGEGEN.md) contains the six mockup prompts, the desktop
asset prompts and the three reconstruction prompts. The reconstruction artwork
used by Storybook lives in [`art/`](../art/).

## Visuelle Fortsetzung nach dem Waldgrün

Diese vier Bildentwürfe waren die Vorlage für die unteren Storybook-Kapitel.
Die Auslieferungswege stehen in einer gemeinsamen Grafik mit einer Randspalte
für den separaten Heap-Messwert. Die Sprachwahl erscheint als Adressvergleich
neben der Stadtgravur. Auf die bündige Demo-Matrix folgt das Terrakotta-Kapitel
mit der Vergleichstabelle. Der FAQ-Abschluss greift die blaue Landschaft aus
dem Auftakt wieder auf. Die Hintergründe liegen in [`art/`](../art/) und ihre
Prompts im [Bildarchiv](IMAGEGEN.md#inschrift--bildschichten-für-die-unteren-kapitel).

[Message splitting und Messwerte](references/unterhalb-waldgruen/01-message-splitting.webp) ·
[Integrationen und Sprachwahl](references/unterhalb-waldgruen/02-integrationen.webp) ·
[Demo-Matrix und Vergleich](references/unterhalb-waldgruen/03-demos-vergleich.webp) ·
[FAQ und Abschluss](references/unterhalb-waldgruen/04-abschluss.webp)

Die Bildentwürfe zeigen beispielhafte Tabellenzeilen. Die vollständigen
Messreihen, Framework-Zuordnungen und Demo-Links kommen aus den strukturierten
Daten der Seite.

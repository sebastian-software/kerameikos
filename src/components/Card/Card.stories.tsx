import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, within } from "storybook/test"
import { laptop, phone, tablet, wide } from "../../stories/viewports"
import { Card, Cards } from "./Card"

// The draft's eight comparison cards, as sample content.
const samples = [
  ["Lingui", "The closest relative: macros in components, source strings as identity, native PO catalogs. Also React Native and a published Vue adapter.", true],
  ["i18next", "A modular core and plugins for a wide range of runtimes, backends and detectors. Angular and jQuery too.", true],
  ["next-intl", "Deep App Router and Server Components integration. Treats localized routing as part of the product.", false],
  ["React Intl", "The reference implementation of ICU MessageFormat in JavaScript, with Intl polyfills.", true],
  ["fbtee", "A grammar-first message model: plurals, gendered pronouns, enums, lists. Documents a path for Expo.", true],
  ["Paraglide", "No runtime at all: messages become plain functions and unused ones are tree-shaken. Wins on bundle size by construction.", false],
  ["Tolgee JS SDK", "A framework-independent core with React, Vue, Angular and Svelte bindings. Explicit keys, data configured at runtime.", false],
  ["Intlayer", "No extraction step at all, and a wide matrix of adapters.", false],
] as const

const german = [
  ["Lingui", "Der engste Verwandte: Makros in Komponenten, Quelltexte als Schlüssel, native PO-Kataloge. Dazu React Native und ein veröffentlichter Vue-Adapter."],
  ["i18next", "Ein modularer Kern mit Plugins für eine große Zahl von Laufzeitumgebungen, Backends und Spracherkennungen. Auch Angular und jQuery."],
  ["next-intl", "Tiefe Integration in App Router und Server Components. Behandelt lokalisierte Routen als Teil des Produkts."],
  ["React Intl", "Die Referenzimplementierung von ICU MessageFormat in JavaScript, mit Intl-Polyfills."],
] as const

const meta = {
  title: "Content/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: [
          "The paper slips of the draft's stop XI: a name, a sentence or two, an optional marker with a clay dot. They lie on the stone in a grid of four, two on phones, each tilted by -0.9°, 0.7° or 1.3°.",
          "",
          "**Screen readers.** `Cards` is a list; each card's name is a heading (level 3 by default, `level` changes it) and a link where it has `href`.",
          "",
          "**Motion.** None.",
        ].join("\n"),
      },
    },
  },
  args: { title: "Lingui", href: "#lingui", children: samples[0][1] },
  render: () => (
    <Cards>
      {samples.map(([name, text, timed]) => (
        <Card key={name} title={name} href={`#${name}`} marker={timed ? { label: "timed at stop II", href: "#collected" } : undefined}>
          {text}
        </Card>
      ))}
    </Cards>
  ),
  decorators: [(Story) => <div style={{ padding: "2rem 1.5rem" }}>{Story()}</div>],
  globals: laptop,
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: "Design width, 1400",
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getAllByRole("listitem")).toHaveLength(8)
    await expect(canvas.getByRole("heading", { level: 3, name: "Lingui" })).toBeInTheDocument()
  },
}

export const Wide: Story = { name: "Wide, 1920", globals: wide }

export const Tablet: Story = { name: "Tablet, 1024", globals: tablet }

export const Phone: Story = { globals: phone }

export const LongText: Story = {
  name: "Long text: German, 1024",
  globals: tablet,
  render: () => (
    <Cards>
      {german.map(([name, text]) => (
        <Card key={name} title={name} href={`#${name}`} marker={{ label: "gemessen an Station II", href: "#collected" }}>
          {text}
        </Card>
      ))}
    </Cards>
  ),
}

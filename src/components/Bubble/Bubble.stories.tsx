import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, userEvent, waitFor, within } from "storybook/test"
import { laptop, phone, still } from "../../stories/viewports"
import { Sign } from "../Sign/Sign"
import { Surface } from "../Surface/Surface"
import { Bubble, Term } from "./Bubble"

const text = { maxWidth: "32rem", margin: "0 0 1rem", lineHeight: 1.62 }

function Sample({ suffix = "" }: { suffix?: string }) {
  return (
    <div style={{ padding: "2rem 1.5rem 18rem" }}>
      <p style={text}>
        <code>&lt;Trans&gt;</code> is a <Term bubble={`macro${suffix}`}>macro</Term>. It looks like a component, but
        your build rewrites it. This step is called <Term bubble={`extraction${suffix}`}>extraction</Term>.
      </p>
      <Bubble id={`macro${suffix}`} title="Macro">
        Code that is rewritten while your app is built. <code>&lt;Trans&gt;</code> looks like a normal component, but it
        never ships as written: the build swaps it for something smaller.
      </Bubble>
      <Bubble id={`extraction${suffix}`} title="Extraction">
        <p>
          The way text leaves your code for translation. A tool scans the code and writes down everything that needs
          translating, together with the file each sentence came from.
        </p>
        <p>
          <Sign href="#collected">How extraction works</Sign>
        </p>
      </Bubble>
    </div>
  )
}

const meta = {
  title: "Content/Bubble",
  component: Term,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: [
          "Terms a newcomer may not know: a word in the text with a dotted underline and a \"?\" disc. Its `Bubble`, a slip of note paper, opens beside it: on hover after 120 ms (with a mouse), on keyboard focus, and on tap. A click pins it open and shows Close. Leaving the trigger for the bubble keeps it open, since bubbles hold links; leaving both closes it after 200 ms. One is open at a time; Escape, a click elsewhere, scrolling, and resizing close it.",
          "",
          "`Term` names its bubble by `id`; put the `Bubble` outside the paragraph, such as at the end of the section, because it is a block. It opens in the top layer.",
          "",
          "**Keyboard and screen readers.** The term is a button with `aria-expanded` and `aria-controls`. Tab from an open term moves into its bubble, Tab past the bubble's last link returns to the term. Escape closes and returns focus to the term. The bubble is a `note` named by its title. Without script, the term opens the bubble as a native popover at the bottom of the window, with Close focused; where popovers are not supported, the explanations stay on the page as text.",
          "",
          "**Motion.** The bubble fades in over 0.14 s at its trigger (0.22 s from below as a popover); the disc grows on hover over 0.15 s. With reduced motion, or in the still state, both change at once.",
        ].join("\n"),
      },
    },
  },
  args: { bubble: "macro", children: "macro" },
  render: () => <Sample />,
  globals: laptop,
} satisfies Meta<typeof Term>

export default meta
type Story = StoryObj<typeof meta>

export const Closed: Story = {}

export const Pinned: Story = {
  name: "Clicked: pinned open",
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const term = canvas.getByRole("button", { name: "macro" })
    await userEvent.click(term)
    await expect(term).toHaveAttribute("aria-expanded", "true")
    const bubble = canvasElement.ownerDocument.getElementById("macro") as HTMLElement
    await waitFor(() => expect(bubble.matches(":popover-open")).toBe(true))
    // Visible once it has faded in.
    await waitFor(() => expect(within(bubble).getByRole("button", { name: "Close" })).toBeVisible())
  },
}

export const Keyboard: Story = {
  name: "Keyboard: focus opens, Tab enters, Escape closes",
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const term = canvas.getByRole("button", { name: "extraction" })
    const bubble = canvasElement.ownerDocument.getElementById("extraction") as HTMLElement
    await step("Tab to the second term opens its bubble", async () => {
      await userEvent.tab()
      await userEvent.tab()
      await expect(term).toHaveFocus()
      await waitFor(() => expect(bubble.matches(":popover-open")).toBe(true))
      await expect(term).toHaveAttribute("aria-expanded", "true")
    })
    await step("Tab moves into the bubble, to its link", async () => {
      await userEvent.tab()
      await expect(within(bubble).getByRole("link", { name: "How extraction works" })).toHaveFocus()
    })
    await step("Escape closes it and returns to the term", async () => {
      await userEvent.keyboard("{Escape}")
      await waitFor(() => expect(bubble.matches(":popover-open")).toBe(false))
      await expect(term).toHaveFocus()
      await expect(term).toHaveAttribute("aria-expanded", "false")
    })
  },
}

export const OneAtATime: Story = {
  name: "One at a time",
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const doc = canvasElement.ownerDocument
    await userEvent.click(canvas.getByRole("button", { name: "macro" }))
    await userEvent.click(canvas.getByRole("button", { name: "extraction" }))
    await waitFor(() => expect(doc.getElementById("extraction")?.matches(":popover-open")).toBe(true))
    await expect(doc.getElementById("macro")?.matches(":popover-open")).toBe(false)
  },
}

export const Phone: Story = { name: "Phone, tapped", globals: phone, play: Pinned.play }

export const OnGrounds: Story = {
  name: "On every ground",
  render: () => (
    <div style={{ display: "grid", gap: "1px" }}>
      {(["stone", "clay", "forest", "forestDark", "wax"] as const).map((tone) => (
        <Surface tone={tone} key={tone} style={{ padding: "1rem 1.5rem" }}>
          <p style={{ margin: 0 }}>
            A <Term bubble={`po-${tone}`}>.po file</Term> on {tone}.
          </p>
          <Bubble id={`po-${tone}`} title=".po file">
            The gettext format: the original sentence, its translation, and the file it came from.
          </Bubble>
        </Surface>
      ))}
    </div>
  ),
}

export const LongText: Story = {
  name: "Long text: German, wide bubble",
  render: () => (
    <div style={{ padding: "2rem 1.5rem 22rem" }}>
      <p style={text}>
        Jede Sprache ist eine einfache <Term bubble="po-de">Katalogdatei im gettext-Format</Term> in Ihrem Repository.
      </p>
      <Bubble id="po-de" title="Katalogdatei" wide closeLabel="Schließen">
        <p>
          Das gettext-Format ist seit den 1990er-Jahren im Einsatz: der Ausgangssatz, seine Übersetzung und die Datei,
          aus der er stammt. Übersetzerinnen und Übersetzer füllen sie von Hand aus, in einem gettext-Editor oder über
          den Import und Export des Übersetzungswerkzeugs, das Ihr Team bereits verwendet.
        </p>
      </Bubble>
    </div>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: /Katalogdatei/ }))
  },
}

export const Still: Story = { name: "Still", globals: still, play: Pinned.play }

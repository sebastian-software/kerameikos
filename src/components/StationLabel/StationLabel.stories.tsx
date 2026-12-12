import type { Meta, StoryObj } from "@storybook/react-vite"
import { useState, type ReactNode } from "react"
import { expect, within } from "storybook/test"
import { vars } from "../../tokens/vars.css"
import { laptop, phone, still } from "../../stories/viewports"
import { Surface } from "../Surface/Surface"
import { StationLabel } from "./StationLabel"

/** A text column with a line running down 2.4 rem to its left, as the thread does in the draft. */
function Line({ children, color = vars.color.clayLine }: { children: ReactNode; color?: string }) {
  return (
    <div style={{ position: "relative", padding: "2rem 1.5rem 1.5rem 4rem" }}>
      <div aria-hidden="true" style={{ position: "absolute", top: 0, bottom: 0, left: "calc(1.6rem - 1px)", width: 2, background: color }} />
      {children}
    </div>
  )
}

const meta = {
  title: "Content/StationLabel",
  component: StationLabel,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: [
          "The stop label of the draft: numeral and name in one Cinzel tag, docked on a line that runs past the text. `dock` says where the line runs, from the label's left edge; the numeral's cell is centered on it. The line itself is the page's: the draft's thread is a Palamedes motif and stays out of the family components.",
          "",
          "A label not reached yet is hollow, drawn in the line's color; reached, it fills in 0.45 s. `tone=\"light\"` is the version on the green.",
          "",
          "**Screen readers.** The numeral is hidden; `spoken` stands in for it, so the label reads \"Stop 1: Written\".",
          "",
          "**Motion.** The fill is a 0.45 s transition of color and shadow. With reduced motion, or in the still state, it changes at once.",
        ].join("\n"),
      },
    },
  },
  args: { numeral: "I", name: "Written", spoken: "Stop 1: ", dock: "-2.4rem" },
  decorators: [(Story) => <Line>{Story()}</Line>],
  globals: laptop,
} satisfies Meta<typeof StationLabel>

export default meta
type Story = StoryObj<typeof meta>

export const Reached: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText("Stop 1:", { exact: false })).toBeInTheDocument()
    await expect(canvas.getByText("I")).toHaveAttribute("aria-hidden", "true")
  },
}

export const NotReached: Story = { name: "Not reached yet", args: { reached: false } }

export const OnGreen: Story = {
  name: "On the green",
  args: { tone: "light", numeral: "VI", name: "Arrived", spoken: "Stop 6: " },
  decorators: [
    (Story) => (
      <Surface tone="forest">
        <Line color={vars.color.clayLight}>{Story()}</Line>
      </Surface>
    ),
  ],
}

export const OnGreenNotReached: Story = { ...OnGreen, name: "On the green, not reached yet", args: { ...OnGreen.args, reached: false } }

export const Phone: Story = { globals: phone, args: { numeral: "XII", name: "Shipped", spoken: "Stop 12: " } }

export const LongText: Story = {
  name: "Long text: German and Greek",
  render: (args) => (
    <>
      <StationLabel {...args} numeral="IV" name="Übersetzt und geprüft" spoken="Station 4: " />
      <StationLabel {...args} numeral="V" name="Μεταφρασμένο" spoken="Σταθμός 5: " lang="el" />
    </>
  ),
}

/** Click to fill the label, as the reader's arrival does on the page. */
function Toggle(args: Parameters<typeof StationLabel>[0]) {
  const [reached, setReached] = useState(false)
  return (
    <>
      <StationLabel {...args} reached={reached} />
      <button type="button" onClick={() => setReached(!reached)}>
        {reached ? "Leave" : "Arrive"}
      </button>
    </>
  )
}

export const Arriving: Story = { name: "Arriving (click)", render: (args) => <Toggle {...args} /> }

export const Still: Story = { name: "Arriving, still", globals: still, render: (args) => <Toggle {...args} /> }

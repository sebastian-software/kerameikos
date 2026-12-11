import type { Meta, StoryObj } from "@storybook/react-vite"
import { vars } from "../../tokens/vars.css"
import { Surface } from "./Surface"

const meta = {
  title: "Foundations/Surface",
  component: Surface,
  args: { tone: "forest", as: "section" },
  argTypes: { tone: { control: "inline-radio", options: ["stone", "clay", "forest", "forestDark", "wax"] } },
  render: (args) => (
    <Surface {...args} aria-labelledby="surface-title">
      <div style={{ padding: "3rem 6%", maxWidth: vars.layout.page, marginInline: "auto" }}>
        <h2 id="surface-title" style={{ font: `${vars.step["4"]}/1.2 ${vars.font.voice}`, margin: "0 0 1rem" }}>
          Watch it speak German
        </h2>
        <p style={{ maxWidth: "32rem", margin: 0 }}>
          A chapter on its own ground. Text, <a href="#next">links</a>, labels, and the focus ring take their colors from
          the ground.
        </p>
      </div>
    </Surface>
  ),
} satisfies Meta<typeof Surface>

export default meta
type Story = StoryObj<typeof meta>

export const Forest: Story = {}
export const Clay: Story = { args: { tone: "clay" } }
export const Stone: Story = { args: { tone: "stone" } }

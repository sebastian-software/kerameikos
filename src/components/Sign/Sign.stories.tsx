import type { Meta, StoryObj } from "@storybook/react-vite"
import { Surface } from "../Surface/Surface"
import { Sign, Signs } from "./Sign"

const meta = {
  title: "Content/Sign",
  component: Sign,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The draft's signpost: a link at the spot where the question comes up, led by an arrow for where it goes: on (→), out to another site (↗), back up (↑). The arrow is decoration and is not read. Its color follows the ground.\n\n**Motion.** None.",
      },
    },
  },
  args: { href: "#guides", children: "Read the guide" },
} satisfies Meta<typeof Sign>

export default meta
type Story = StoryObj<typeof meta>

export const On: Story = {}

export const Out: Story = { args: { direction: "out", href: "https://sebastian-consulting.com/", children: "Work with us" } }

export const Back: Story = { args: { direction: "back", href: "#top", children: "Back to the start" } }

export const OnGrounds: Story = {
  name: "On every ground",
  render: () => (
    <div style={{ display: "grid", gap: "1px" }}>
      {(["stone", "clay", "forest", "forestDark", "wax"] as const).map((tone) => (
        <Surface tone={tone} key={tone} style={{ padding: "1.2rem 1.5rem" }}>
          <Signs>
            <Sign href="#guides">Read the guide ({tone})</Sign>
            <Sign href="https://example.com" direction="out">
              Another site
            </Sign>
            <Sign href="#top" direction="back">
              Back up
            </Sign>
          </Signs>
        </Surface>
      ))}
    </div>
  ),
}

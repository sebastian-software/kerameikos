import type { Meta, StoryObj } from "@storybook/react-vite"
import { emblems, wordmarks } from "../../stories/content"
import { phone } from "../../stories/viewports"
import { Surface } from "../Surface/Surface"
import { Lockup } from "./Lockup"

const meta = {
  title: "Frame/Lockup",
  component: Lockup,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Emblem and wordmark as one unit. The emblem is the mark with its paper disc; the name is live text in Cinzel Hellenic at the lockup's proportions, or an outlined wordmark image. As a link it carries one accessible name (`label`, such as \"Palamedes, home\") and the emblem and the name inside are hidden from screen readers, so the link is read once.",
      },
    },
  },
  args: { name: "Palamedes", emblem: emblems.palamedes, size: "header", href: "#home", label: "Palamedes, home" },
} satisfies Meta<typeof Lockup>

export default meta
type Story = StoryObj<typeof meta>

export const Header: Story = {}

export const WordmarkImage: Story = {
  name: "Outlined wordmark",
  args: { wordmark: wordmarks.palamedes },
}

export const Footer: Story = {
  args: { size: "footer", wordmark: wordmarks.palamedesOnDark },
  render: (args) => (
    <Surface tone="forestDark" style={{ padding: "2rem" }}>
      <Lockup {...args} />
    </Surface>
  ),
}

export const OtherProduct: Story = {
  name: "Another product, the longest name",
  args: { name: "Terminaro", emblem: emblems.terminaro, label: "Terminaro, home" },
}

export const NotALink: Story = { args: { href: undefined, label: undefined } }

export const Phone: Story = { globals: phone }

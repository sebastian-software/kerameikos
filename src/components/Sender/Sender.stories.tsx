import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, within } from "storybook/test"
import { sender, senderGerman } from "../../stories/content"
import { laptop, phone, tablet, wide } from "../../stories/viewports"
import { Sender } from "./Sender"

const meta = {
  title: "Frame/Sender",
  component: Sender,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: [
          "The sender band of the draft's rounds 8 and 9, on light stone before the footer: who makes the product, in the voice serif, beside Sebastian Software and Sebastian Consulting. The logos ship with the component and are used unchanged, each on a white plate as the brand files ask. The sentence, the notes, and the signposts are the page's.",
          "",
          "**Keyboard and screen readers.** The band is a region named by its sentence. Each logo is a link named by the company; each signpost's arrow is decoration and is not read.",
          "",
          "**Motion.** None.",
        ].join("\n"),
      },
    },
  },
  args: sender,
  globals: laptop,
} satisfies Meta<typeof Sender>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: "Design width, 1400",
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole("region", { name: /built and maintained/ })).toBeInTheDocument()
    await expect(canvas.getByRole("link", { name: "Sebastian Software GmbH" })).toHaveAttribute("href", "https://sebastian-software.com")
    await expect(canvas.getByRole("link", { name: "Work with us" })).toBeInTheDocument()
  },
}

export const Wide: Story = { name: "Wide, 1920", globals: wide }

export const Phone: Story = { globals: phone }

export const Bare: Story = { name: "Logos only", args: { software: {}, consulting: {} } }

export const LongText: Story = { name: "Long text: German, 1024", globals: tablet, args: senderGerman }

export const LongTextPhone: Story = { name: "Long text: German, phone", globals: phone, args: senderGerman }

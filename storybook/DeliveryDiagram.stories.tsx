import type { Meta, StoryObj } from "@storybook/react-vite"
import { DeliveryDiagram } from "./DeliveryDiagram"

const meta = {
  title: "Components/Delivery diagram",
  component: DeliveryDiagram,
  decorators: [(Story) => <div className="ins-component ins-forest"><Story /></div>],
} satisfies Meta<typeof DeliveryDiagram>
export default meta

type Story = StoryObj<typeof meta>

export const SourceToBrowser: Story = {}

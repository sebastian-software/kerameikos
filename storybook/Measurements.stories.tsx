import type { Meta, StoryObj } from "@storybook/react-vite"
import { Measurements } from "./editorial"
import { runtimeSizeMeasurement } from "./examples"

const meta = {
  title: "Components/Measurements",
  component: Measurements,
  decorators: [(Story) => <div className="ins-component"><Story /></div>],
} satisfies Meta<typeof Measurements>
export default meta

type Story = StoryObj<typeof meta>

export const RuntimeSizes: Story = {
  args: runtimeSizeMeasurement,
}

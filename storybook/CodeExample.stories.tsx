import type { Meta, StoryObj } from "@storybook/react-vite"
import { CodeExample } from "./editorial"
import { tripCode } from "./examples"

const meta = {
  title: "Components/Code example",
  component: CodeExample,
  decorators: [(Story) => <div className="ins-component"><Story /></div>],
} satisfies Meta<typeof CodeExample>
export default meta

type Story = StoryObj<typeof meta>

export const TypeScript: Story = {
  args: { filename: "TripCard.tsx", code: tripCode },
}

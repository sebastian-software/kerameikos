import type { Meta, StoryObj } from "@storybook/react-vite"
import { Adoption, CatalogWorkflow, DemoMatrix, Integrations, ModelComparison } from "./longform"
import { MessageWorkflow, ProductIntroduction, RuntimeDelivery, RuntimeEvidence } from "./sections"

const meta = { title: "Sections/Palamedes" } satisfies Meta
export default meta

type Story = StoryObj<typeof meta>

export const Introduction: Story = { render: () => <ProductIntroduction /> }
export const Workflow: Story = { render: () => <MessageWorkflow /> }
export const Delivery: Story = { render: () => <RuntimeDelivery /> }
export const Evidence: Story = { render: () => <RuntimeEvidence /> }

export const Catalog: Story = { render: () => <CatalogWorkflow /> }
export const Frameworks: Story = { render: () => <Integrations /> }
export const Demos: Story = { render: () => <DemoMatrix /> }
export const Comparison: Story = { render: () => <ModelComparison /> }
export const Questions: Story = { render: () => <Adoption /> }

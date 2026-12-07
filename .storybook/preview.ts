import { createElement } from "react"
import type { Preview } from "@storybook/react-vite"
import "../theme/theme.css"
import "../storybook/stories.css"
import "../storybook/lower-chapters.css"

export default {
  decorators: [
    (Story) => createElement("main", { className: "kr-page kr-light sb-kerameikos" }, createElement(Story)),
  ],
  parameters: {
    layout: "fullscreen",
    options: { storySort: { order: ["Designs", "Sections", "Components", "Foundations"] } },
  },
} satisfies Preview

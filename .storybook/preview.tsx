import type { Decorator, Preview } from "@storybook/react-vite"
import "../src/page.css"
import "../src/tokens/fonts.css"

/**
 * "Still" stands for the reader's reduced-motion setting, which Storybook cannot switch: every
 * component treats `data-kr-motion="still"` on an ancestor like `prefers-reduced-motion: reduce`.
 */
const motion: Decorator = (Story, { globals }) => {
  const root = document.documentElement
  if (globals.motion === "still") root.dataset.krMotion = "still"
  else delete root.dataset.krMotion
  return <Story />
}

/** Long text: about a third longer than English, as German runs. Stories read it from `globals`. */
export default {
  decorators: [motion],
  globalTypes: {
    motion: {
      description: "Motion, or the still state of prefers-reduced-motion",
      toolbar: {
        title: "Motion",
        icon: "transfer",
        items: [
          { value: "normal", title: "Motion" },
          { value: "still", title: "Still (reduced motion)" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { motion: "normal" },
  parameters: {
    layout: "fullscreen",
    backgrounds: { disable: true },
    a11y: { test: "error" },
    controls: { expanded: true },
    viewport: {
      options: {
        phone: { name: "Phone, 390", styles: { width: "390px", height: "844px" }, type: "mobile" },
        tablet: { name: "Tablet, 1024", styles: { width: "1024px", height: "768px" }, type: "tablet" },
        laptop: { name: "Design width, 1400", styles: { width: "1400px", height: "900px" }, type: "desktop" },
        wide: { name: "Wide, 1920", styles: { width: "1920px", height: "1080px" }, type: "desktop" },
      },
    },
    options: {
      storySort: { order: ["Introduction", "Foundations", "Frame", "Content"] },
    },
  },
} satisfies Preview

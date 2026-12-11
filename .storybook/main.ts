import type { StorybookConfig } from "@storybook/react-vite"
import { vanillaExtractPlugin } from "@vanilla-extract/vite-plugin"
import { identifiers } from "../tools/ui-identifiers.mjs"

// The stories live beside the components in src/. The top-level storybook/ folder is older and
// holds photography briefs and art, not stories.
export default {
  framework: "@storybook/react-vite",
  stories: ["../src/**/*.mdx", "../src/**/*.stories.tsx"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
  core: { disableTelemetry: true },
  async viteFinal(config) {
    config.plugins = [...(config.plugins ?? []), vanillaExtractPlugin({ identifiers })]
    return config
  },
} satisfies StorybookConfig

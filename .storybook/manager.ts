import { addons } from "storybook/manager-api"
import { create } from "storybook/theming/create"

addons.setConfig({
  theme: create({
    base: "light",
    brandTitle: "Kerameikos components",
    brandUrl: "https://kerameikos.design/",
    colorPrimary: "#a94b29",
    colorSecondary: "#8a3d22",
    appBg: "#f3eee3",
    appContentBg: "#faf6ee",
    fontBase: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  }),
})

import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, userEvent, within } from "storybook/test"
import { emblems, germanLabels, languages, languagesGerman, links, linksLong, wordmarks } from "../../stories/content"
import { laptop, phone, still, tablet, wide } from "../../stories/viewports"
import { Lockup } from "../Lockup/Lockup"
import { Header } from "./Header"

const meta = {
  title: "Frame/Header",
  component: Header,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: [
          "The page header of the draft's round 10: lockup left; pages, GitHub with its mark, and a language menu with a globe right. No bar and no shadow. Below 1024 px the pages and GitHub move into a menu, which on phones shows its icon alone.",
          "",
          "**Keyboard and screen readers.** Both menus are native `<details>`: Tab reaches the summary, Enter or Space opens it, Tab walks its links. Escape closes the open menu and returns focus to its summary; a click outside closes it; opening one closes the other. The language summary is read as \"EN, Language: English\", starting with what it shows; every language is marked with its own `lang`, the current one with `aria-current`, the ones without a page as unavailable. The menu keeps its word \"Menu\" for screen readers where it shows only its icon. Without JavaScript both menus still open and close.",
          "",
          "**Motion.** None; the still state is the same.",
        ].join("\n"),
      },
    },
  },
  args: {
    lockup: <Lockup name="Palamedes" emblem={emblems.palamedes} size="header" href="#home" label="Palamedes, home" />,
    links,
    github: { href: "https://github.com/sebastian-software/palamedes" },
    languages,
    navLabel: "Palamedes",
  },
  globals: laptop,
} satisfies Meta<typeof Header>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: "Design width, 1400" }

export const Wide: Story = { name: "Wide, 1920", globals: wide }

export const Compact: Story = { name: "Tablet, 1024: links in a menu", globals: tablet }

export const Phone: Story = { globals: phone }

export const LanguageMenu: Story = {
  name: "Language menu open",
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByText("EN").closest("summary") as HTMLElement)
    await expect(canvas.getByText("Ελληνικά")).toBeVisible()
    await expect(canvas.getByText("Ελληνικά")).toHaveAttribute("lang", "el")
  },
}

export const PhoneMenu: Story = {
  name: "Phone, menu open",
  globals: phone,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByText("Menu"))
    await expect(canvas.getByRole("link", { name: "Guides" })).toBeVisible()
  },
}

export const Keyboard: Story = {
  name: "Keyboard: open, walk, Escape",
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const summary = canvas.getByText("EN").closest("summary") as HTMLElement
    await step("Tab reaches the pages, GitHub, then the language menu", async () => {
      for (let i = 0; i < 6; i++) await userEvent.tab()
      await expect(canvas.getByRole("link", { name: "GitHub" })).toHaveFocus()
      await userEvent.tab()
      await expect(summary).toHaveFocus()
    })
    await step("Enter or Space opens it (the browser's own <details>; a script cannot press it, so a click stands in)", async () => {
      summary.click()
      summary.focus()
      await expect(summary.closest("details")).toHaveAttribute("open")
    })
    await step("Escape closes it and returns focus", async () => {
      await userEvent.keyboard("{Escape}")
      await expect(summary.closest("details")).not.toHaveAttribute("open")
      await expect(summary).toHaveFocus()
    })
  },
}

export const LongText: Story = {
  name: "Long text, German, 1024",
  globals: { viewport: { value: "laptop1024", isRotated: false } },
  args: { links: linksLong, languages: languagesGerman, labels: germanLabels, navLabel: "Palamedes" },
  parameters: {
    viewport: {
      options: { laptop1024: { name: "Laptop, 1024", styles: { width: "1024px", height: "700px" }, type: "desktop" } },
    },
  },
}

export const LongTextWide: Story = {
  name: "Long text, German, 1400, language menu open",
  args: { links: linksLong, languages: languagesGerman, labels: germanLabels },
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByText("DE"))
  },
}

export const LongTextPhone: Story = {
  name: "Long text, German, phone, menu open",
  globals: phone,
  args: { links: linksLong, languages: languagesGerman, labels: germanLabels },
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByText("Menü"))
  },
}

export const OutlinedWordmark: Story = {
  args: {
    lockup: (
      <Lockup name="Palamedes" emblem={emblems.palamedes} wordmark={wordmarks.palamedes} href="#home" label="Palamedes, home" />
    ),
  },
}

export const Still: Story = { name: "Still (reduced motion)", globals: { ...laptop, ...still } }

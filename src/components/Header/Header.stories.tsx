import type { Decorator, Meta, StoryObj } from "@storybook/react-vite"
import { expect, userEvent, within } from "storybook/test"
import { emblems, germanLabels, languages, languagesGerman, links, linksLong, wordmarks } from "../../stories/content"
import { laptop, phone, still, tablet, wide } from "../../stories/viewports"
import { vars } from "../../tokens/vars.css"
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
          "**Island.** `island=\"compact\"` floats the header as an island of lightened paper, fixed at the top, as wide as the page column, with the logo on the text line (`layout.inset`); it is for every page but a product's home page, with the small mark. `island=\"bold\"` is the home page's: taller, with the medallion, shrinking to the compact island over the first 80 px of scrolling, tied to the scroll position. The island takes no room; the page keeps `layout.islandRoom` (or `islandRoomBold`) clear above itself. Under `prefers-reduced-transparency` the paper is solid.",
          "",
          "**Motion.** The standing header has none. The bold island follows the scroll position, never a timer, so it grows back along the same path; in the still state it switches between the two sizes halfway.",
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

/**
 * A page under the island, as DESIGN.md describes it: room below the island, then the eyebrow and
 * the carved title on the text line (`layout.inset`), and running text on the same line. Tall
 * enough to scroll, so the bold island can shrink.
 */
const page = (room: string): Decorator =>
  function Page(Story) {
    return (
      <>
        {Story()}
        <main style={{ maxWidth: vars.layout.page, marginInline: "auto", containerType: "inline-size", paddingTop: room }}>
          <div style={{ paddingInline: `max(${vars.layout.edge}, ${vars.layout.inset})`, paddingTop: "clamp(2.4rem, 5.6vw, 5rem)", minHeight: "250vh" }}>
            <p style={{ margin: 0, font: `${vars.weight.semibold} ${vars.step["-2"]}/1.3 ${vars.font.information}`, letterSpacing: vars.caps.label, textTransform: "uppercase", color: vars.surface.label }}>
              Frameworks
            </p>
            <h1 style={{ margin: "0.4rem 0 1.2rem", font: `${vars.weight.regular} ${vars.step["6"]}/1.15 ${vars.font.inscription}`, letterSpacing: vars.caps.inscription, textTransform: "uppercase" }}>
              One sentence, followed
            </h1>
            {Array.from({ length: 8 }, (_, index) => (
              <p key={index} style={{ maxWidth: "38rem" }}>
                The text starts on the line where the header&apos;s logo starts. Nothing hangs further left than the island; on a
                phone the text keeps the page edge on both sides.
              </p>
            ))}
          </div>
        </main>
      </>
    )
  }

const compactLockup = (
  <Lockup name="Palamedes" emblem={emblems.palamedesSmall} wordmark={wordmarks.palamedes} size="footer" href="#home" label="Palamedes, home" />
)
const boldLockup = (
  <Lockup name="Palamedes" emblem={emblems.palamedes} wordmark={wordmarks.palamedes} size="footer" href="#home" label="Palamedes, home" />
)

export const Island: Story = {
  name: "Island, compact: every page but the home page",
  args: { island: "compact", lockup: compactLockup },
  decorators: [page(vars.layout.islandRoom)],
}

export const IslandBold: Story = {
  name: "Island, bold: the home page, shrinking as it scrolls",
  args: { island: "bold", lockup: boldLockup },
  decorators: [page(vars.layout.islandRoomBold)],
  play: async ({ canvasElement }) => {
    const header = canvasElement.querySelector("header") as HTMLElement
    const height = () => header.getBoundingClientRect().height
    window.scrollTo(0, 0)
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
    const opened = height()
    window.scrollTo(0, 200)
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
    await expect(height()).toBeLessThan(opened)
    window.scrollTo(0, 0)
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
    await expect(height()).toBe(opened)
  },
}

export const IslandWide: Story = {
  name: "Island, compact, wide 1920",
  globals: wide,
  args: { island: "compact", lockup: compactLockup },
  decorators: [page(vars.layout.islandRoom)],
}

export const IslandPhone: Story = {
  name: "Island, bold, phone",
  globals: phone,
  args: { island: "bold", lockup: boldLockup },
  decorators: [page(vars.layout.islandRoomBold)],
}

export const IslandLongText: Story = {
  name: "Island, compact, German, 1024",
  globals: tablet,
  args: { island: "compact", lockup: compactLockup, links: linksLong, languages: languagesGerman, labels: germanLabels },
  decorators: [page(vars.layout.islandRoom)],
}

export const IslandStill: Story = {
  name: "Island, bold, still (reduced motion)",
  globals: { ...laptop, ...still },
  args: { island: "bold", lockup: boldLockup },
  decorators: [page(vars.layout.islandRoomBold)],
}

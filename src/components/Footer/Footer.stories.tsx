import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, userEvent, within } from "storybook/test"
import { emblems, footer, footerGerman, signUp, signUpGerman, wordmarks } from "../../stories/content"
import { laptop, phone, tablet, wide } from "../../stories/viewports"
import { GitHubMark } from "../Header/icons"
import { Lockup } from "../Lockup/Lockup"
import { Footer, type FooterColumn } from "./Footer"
import { SignUpForm } from "./SignUpForm"

type SampleColumn = { title: string; links: Array<FooterColumn["links"][number] & { github?: boolean }> }

/** The sample columns, with GitHub's mark where they ask for it. */
const columns = (sample: SampleColumn[]): FooterColumn[] =>
  sample.map((column) => ({
    title: column.title,
    links: column.links.map(({ github, ...link }) => (github ? { ...link, icon: <GitHubMark /> } : link)),
  }))

/** The family line, with its link. */
const family = ([before, link, after]: string[]) => (
  <>
    {before}
    <a href="https://kerameikos.design/">{link}</a>
    {after}
  </>
)

const lockup = <Lockup name="Palamedes" emblem={emblems.palamedes} size="footer" href="#top" label="Palamedes, start of page" />

const meta = {
  title: "Frame/Footer",
  component: Footer,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: [
          "The footer of the draft's rounds 9 and 12, in two zones. Above, on the dark green: lockup, one line about the product, a smaller family line, a slot for a sign-up form, and link columns. Below, set off on wax brown: copyright, legal links, and the build stamp. On phones everything stacks; the stamp takes a line of its own.",
          "",
          "The brand takes 46 parts of the width, each column 20 and the last 24. Any number of columns works; the draft has two.",
          "",
          "**Keyboard and screen readers.** Each column is a `<nav>` named by its head. Links come in reading order: lockup, family link, form, columns, base. The sign-up form has a visible label; its status line is a live region, and a repeated message is announced again. Without script the form is hidden and the closed note shows instead.",
          "",
          "**Motion.** None.",
        ].join("\n"),
      },
    },
  },
  args: {
    lockup,
    line: footer.line,
    family: family(footer.family),
    signUp: <SignUpForm {...signUp} />,
    columns: columns(footer.columns),
    copyright: (
      <>
        © 2025–2026 <a href="https://oss.sebastian-software.com/">Sebastian Software GmbH</a>
      </>
    ),
    legal: footer.legal,
    built: footer.built,
  },
  globals: laptop,
} satisfies Meta<typeof Footer>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: "Design width, 1400" }

export const Wide: Story = { name: "Wide, 1920", globals: wide }

export const Tablet: Story = { name: "Tablet, 1024", globals: tablet }

export const Phone: Story = { globals: phone }

export const WithoutSignUp: Story = { name: "Without a sign-up form", args: { signUp: undefined } }

export const OutlinedWordmark: Story = {
  name: "Outlined wordmark",
  args: {
    lockup: (
      <Lockup
        name="Palamedes"
        emblem={emblems.palamedes}
        wordmark={wordmarks.palamedesOnDark}
        size="footer"
        href="#top"
        label="Palamedes, start of page"
      />
    ),
  },
}

const german = {
  line: footerGerman.line,
  family: family(footerGerman.family),
  signUp: <SignUpForm {...signUpGerman} />,
  columns: columns(footerGerman.columns),
  copyright: footerGerman.copyright,
  legal: footerGerman.legal,
  built: footerGerman.built,
}

export const LongText: Story = { name: "Long text: German, 1024", globals: tablet, args: german }

export const LongTextPhone: Story = { name: "Long text: German, phone", globals: phone, args: german }

export const SignUpMessages: Story = {
  name: "Sign-up: empty, invalid, sent",
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const field = canvas.getByLabelText("Email address")
    const button = canvas.getByRole("button", { name: "Sign up" })
    const status = canvas.getByRole("status")
    await step("An empty field is refused and keeps the focus", async () => {
      await userEvent.click(button)
      await expect(await within(status).findByText("Enter an email address first.")).toBeVisible()
      await expect(field).toHaveAttribute("aria-invalid", "true")
      await expect(field).toHaveFocus()
    })
    await step("Typing clears the error", async () => {
      await userEvent.type(field, "not an address")
      await expect(field).not.toHaveAttribute("aria-invalid")
      await userEvent.click(button)
      await expect(await within(status).findByText("That does not look like an email address.")).toBeVisible()
    })
    await step("A valid address is taken; the placeholder says nothing was saved", async () => {
      await userEvent.clear(field)
      await userEvent.type(field, "ada@example.com{Enter}")
      await expect(await within(status).findByText(/nothing was saved/)).toBeVisible()
      await expect(field).toHaveValue("")
    })
  },
}

export const Landmarks: Story = {
  name: "Screen readers: one navigation per column",
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole("navigation", { name: "Product" })).toBeInTheDocument()
    await expect(canvas.getByRole("navigation", { name: "Project" })).toBeInTheDocument()
    await expect(canvas.getByRole("link", { name: "Palamedes, start of page" })).toBeInTheDocument()
    await expect(canvas.getByRole("contentinfo")).toBeInTheDocument()
  },
}

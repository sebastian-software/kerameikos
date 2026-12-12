import type { Meta, StoryObj } from "@storybook/react-vite"
import type { CSSProperties, ReactNode } from "react"
import { Surface } from "../components/Surface/Surface"
import { surfaceValues, type SurfaceTone } from "../tokens/surface.css"
import { palette } from "../tokens/values"
import { vars } from "../tokens/vars.css"

const frame: CSSProperties = { padding: "2.5rem 6%", maxWidth: vars.layout.page, marginInline: "auto" }
const label: CSSProperties = {
  font: `${vars.weight.medium} ${vars.step["-2"]}/1.3 ${vars.font.information}`,
  letterSpacing: vars.caps.label,
  textTransform: "uppercase",
  color: vars.surface.label,
}
const code: CSSProperties = { font: `${vars.step["-2"]}/1.4 ${vars.font.code}`, color: vars.surface.inkSoft }

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section style={frame}>
      <h2 style={{ font: `${vars.step["3"]}/1.2 ${vars.font.voice}`, margin: "0 0 1.5rem" }}>{title}</h2>
      {children}
    </section>
  )
}

const kebab = (name: string) => name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)

function Colors() {
  return (
    <Section title="Palette">
      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "1rem", gridTemplateColumns: "repeat(auto-fill, minmax(10rem, 1fr))" }}>
        {Object.entries(palette).map(([name, value]) => (
          <li key={name}>
            <div style={{ height: "3.5rem", background: value, boxShadow: "inset 0 0 0 1px rgba(22, 36, 47, 0.14)" }} />
            <p style={{ margin: "0.4rem 0 0", fontWeight: 600 }}>{name}</p>
            <p style={{ ...code, margin: 0 }}>
              --kr-color-{kebab(name)} · {value}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

function Surfaces() {
  return (
    <div>
      {(Object.keys(surfaceValues) as SurfaceTone[]).map((tone) => (
        <Surface key={tone} tone={tone} as="section">
          <div style={frame}>
            <p style={label}>Surface · {tone}</p>
            <p style={{ font: `italic ${vars.step["2"]}/1.3 ${vars.font.voice}`, margin: "0.5rem 0" }}>
              One sentence, followed from the editor to the reader.
            </p>
            <p style={{ margin: 0, color: vars.surface.inkSoft }}>
              Secondary text, a <a href="#surface">link</a>, and a{" "}
              <span style={{ background: vars.surface.accent, color: vars.surface.onAccent, padding: "0.1em 0.5em" }}>marker</span>{" "}
              on the {tone} ground.
            </p>
          </div>
        </Surface>
      ))}
    </div>
  )
}

const roles = [
  { name: "Inscription", token: "font.inscription", font: vars.font.inscription, upper: true, sample: "Palamedes · Παλαμήδης", note: "Cinzel Hellenic, always in capitals: h1, the closing headline, stop labels, large numerals." },
  { name: "Voice", token: "font.voice", font: vars.font.voice, sample: "Your trip starts tomorrow.", italic: true, note: "Elena, regular and italic, from the asset host; Greek falls to Georgia. Stop headlines, questions, hand-overs, quotes." },
  { name: "Information", token: "font.information", font: vars.font.information, sample: "Extraction reads all your source files in parallel.", note: "The system face: body 400, emphasis 600, labels 500, nothing above 600." },
  { name: "Code", token: "font.code", font: vars.font.code, sample: "pmds extract --clean", note: "The system monospace face." },
]

function Type() {
  return (
    <Section title="Type roles and scale">
      <div style={{ display: "grid", gap: "2rem" }}>
        {roles.map((role) => (
          <div key={role.name}>
            <p style={label}>
              {role.name} · <code>vars.{role.token}</code>
            </p>
            <p
              style={{
                margin: "0.3rem 0",
                font: `${role.italic ? "italic " : ""}400 ${vars.step["4"]}/1.25 ${role.font}`,
                textTransform: role.upper ? "uppercase" : undefined,
                letterSpacing: role.upper ? vars.caps.inscription : undefined,
              }}
            >
              {role.sample}
            </p>
            <p style={{ margin: 0, fontSize: vars.step["-1"], color: vars.surface.inkSoft }}>{role.note}</p>
          </div>
        ))}
      </div>
      <h3 style={{ ...label, margin: "3rem 0 1rem" }}>Steps</h3>
      <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {(["9", "8", "7", "6", "5", "4", "3", "2", "1", "0", "-1", "-2"] as const).map((step) => (
          <li key={step} style={{ display: "grid", gridTemplateColumns: "7rem 1fr", alignItems: "baseline", gap: "1rem", padding: "0.2rem 0" }}>
            <span style={code}>--kr-step-{step}</span>
            <span style={{ fontSize: vars.step[step], lineHeight: 1.2, fontFamily: vars.font.voice, whiteSpace: "nowrap", overflow: "hidden" }}>
              Written, collected
            </span>
          </li>
        ))}
      </ol>
    </Section>
  )
}

function Measures() {
  const box = (style: CSSProperties, name: string, value: string) => (
    <li key={name} style={{ display: "grid", gap: "0.5rem" }}>
      <div style={{ height: "4rem", ...style }} />
      <span style={code}>
        {name} · {value}
      </span>
    </li>
  )
  const grid: CSSProperties = { listStyle: "none", padding: 0, margin: "0 0 2.5rem", display: "grid", gap: "1.5rem 2rem", gridTemplateColumns: "repeat(auto-fill, minmax(11rem, 1fr))" }
  return (
    <>
      <Section title="Space">
        <ul style={grid}>
          {(["xs", "s", "m", "l", "xl", "xxl"] as const).map((size) =>
            box({ width: vars.space[size], background: palette.clayLight }, `space.${size}`, `var(--kr-space-${size})`),
          )}
        </ul>
      </Section>
      <Section title="Radii, shadows, textures">
        <ul style={grid}>
          {(["hair", "chip", "plate", "tag"] as const).map((radius) =>
            box({ borderRadius: vars.radius[radius], background: vars.texture.clay }, `radius.${radius}`, `var(--kr-radius-${radius})`),
          )}
        </ul>
        <ul style={grid}>
          {(["paper", "card", "menu", "bubble", "tag", "plate"] as const).map((shadow) =>
            box({ boxShadow: vars.shadow[shadow], background: vars.texture.paper }, `shadow.${shadow}`, `var(--kr-shadow-${shadow})`),
          )}
        </ul>
        <ul style={grid}>
          {(["paper", "note", "clay", "clayDeep", "wax"] as const).map((texture) =>
            box({ background: vars.texture[texture] }, `texture.${texture}`, `var(--kr-texture-${kebab(texture)})`),
          )}
        </ul>
      </Section>
    </>
  )
}

function Motion() {
  const rows: Array<[string, string]> = [
    ["motion.quick", "0.14s, a tooltip appearing at its trigger"],
    ["motion.nudge", "0.15s, a marker answering the pointer"],
    ["motion.open", "0.22s, a popover opening"],
    ["motion.reach", "0.45s, a stop label turning solid"],
    ["motion.arrive", "0.5s, a card arriving with an 18 px shift"],
    ["motion.easeArrive", "cubic-bezier(0.2, 0.7, 0.2, 1)"],
    ["motion.hoverDelay", "120 ms before a bubble opens under the pointer"],
    ["motion.leaveDelay", "200 ms before it closes after the pointer left"],
    ["motion.stagger", "50 ms between cards arriving in one row"],
  ]
  return (
    <Section title="Motion">
      <p style={{ maxWidth: "38rem" }}>
        Motion is small and optional. Under <code>prefers-reduced-motion: reduce</code>, and inside an element with{" "}
        <code>data-kr-motion="still"</code>, every component shows its final state without transitions.
      </p>
      <dl style={{ margin: 0 }}>
        {rows.map(([name, value]) => (
          <div key={name} style={{ display: "grid", gridTemplateColumns: "12rem 1fr", gap: "1rem", padding: "0.3rem 0", borderBottom: `1px solid ${vars.surface.rule}` }}>
            <dt style={code}>{name}</dt>
            <dd style={{ margin: 0 }}>{value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

const meta = {
  title: "Foundations/Tokens",
  parameters: { a11y: { test: "todo" } },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Palette: Story = { render: () => <Colors /> }
export const Grounds: Story = { render: () => <Surfaces /> }
export const TypeRoles: Story = { name: "Type roles and scale", render: () => <Type /> }
export const Measures_: Story = { name: "Space, radii, shadows, textures", render: () => <Measures /> }
export const MotionTokens: Story = { name: "Motion", render: () => <Motion /> }

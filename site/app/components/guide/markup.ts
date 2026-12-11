import { Fragment, isValidElement, type ReactElement, type ReactNode } from "react"

// The HTML a specimen renders, one element per line, so that the class form shown beside a
// specimen is the markup of the specimen itself and cannot drift from it. The family's
// components are plain functions of their props, so this calls them and prints the elements
// they return, without pulling React's server renderer into the page's bundle.

const VOID = new Set(["img", "br", "hr", "input", "meta", "link", "source"])
const NAMES: Record<string, string> = { className: "class", htmlFor: "for", tabIndex: "tabindex" }

const escape = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

function style(value: Record<string, unknown>): string {
  return Object.entries(value)
    .filter(([, entry]) => entry !== undefined && entry !== null)
    .map(([name, entry]) => `${name.startsWith("--") ? name : name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}:${entry}`)
    .join(";")
}

function attributes(props: Record<string, unknown>): string {
  let out = ""
  for (const [key, value] of Object.entries(props)) {
    if (key === "children" || key === "key" || typeof value === "function") continue
    if (value === undefined || value === null || value === false) continue
    const name = NAMES[key] ?? key
    if (key === "style") {
      const css = style(value as Record<string, unknown>)
      if (css) out += ` style="${escape(css)}"`
    }
    else out += value === true ? ` ${name}=""` : ` ${name}="${escape(String(value))}"`
  }
  return out
}

/** Lines of HTML for a node, indented by depth. */
function lines(node: ReactNode, depth: number): string[] {
  if (node === null || node === undefined || typeof node === "boolean") return []
  if (typeof node === "string" || typeof node === "number") {
    const text = String(node).trim()
    return text ? ["  ".repeat(depth) + escape(text)] : []
  }
  if (Array.isArray(node)) {
    // Neighboring text, such as "{count} products", is one text.
    const merged: ReactNode[] = []
    for (const child of node) {
      const last = merged.at(-1)
      if ((typeof child === "string" || typeof child === "number") && (typeof last === "string" || typeof last === "number")) {
        merged[merged.length - 1] = `${last}${child}`
      } else merged.push(child)
    }
    return merged.flatMap((child) => lines(child, depth))
  }
  if (!isValidElement(node)) return []
  const { type } = node
  const props = node.props as Record<string, unknown> & { children?: ReactNode }
  if (type === Fragment) return lines(props.children, depth)
  if (typeof type === "function") return lines((type as (p: unknown) => ReactNode)(props), depth)
  if (typeof type !== "string") return []
  const pad = "  ".repeat(depth)
  const open = `<${type}${attributes(props)}`
  if (VOID.has(type)) return [`${pad}${open}/>`]
  const inner = lines(props.children, depth + 1)
  if (inner.length === 0) return [`${pad}${open}></${type}>`]
  const flat = inner.map((line) => line.trim()).join(" ")
  if (inner.length === 1 || (!flat.includes("<") && flat.length < 100)) return [`${pad}${open}>${flat}</${type}>`]
  return [`${pad}${open}>`, ...inner, `${pad}</${type}>`]
}

export function markup(element: ReactElement): string {
  return lines(element, 0).join("\n")
}

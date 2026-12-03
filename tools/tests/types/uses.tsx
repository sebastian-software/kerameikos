// Compiled, never run: the uses the types of react/index.d.ts must accept, and below them the
// ones they must reject. tools/tests/react.test.mjs runs tsc on it.
import type { ReactNode } from "react"
import { Action, Badge, Band, BandHeader, Eyebrow, Grid, Headline, Listing, Lockup, Rail, Scheme, Workshop, Wordmark } from "../../../react/index.js"

function RouterLink(props: { to: string; className?: string; children?: ReactNode }) {
  return <a href={props.to} className={props.className}>{props.children}</a>
}

export const uses = (
  <Band tone="parchment" scheme="dark" aria-labelledby="start" id="band">
    <BandHeader id="start" kicker="Start" title="Three steps" lede="One paragraph." center level={2} />
    <Lockup href="/" name="Tereon" mark="/mark-small.svg" markOnDark="/mark-small-on-dark.svg" size="2.5rem" />
    <Lockup as={RouterLink} to="/" name="Naos" mark="/mark-small.svg" />
    <Wordmark>Naos</Wordmark>
    <Eyebrow tone="accent" as="span">Proof</Eyebrow>
    <Headline level={1} size="display">Title</Headline>
    <Grid columns={3} min="10rem"><div /></Grid>
    <Rail tone="emphasis">In plain words</Rail>
    <Action href="/docs" target="_blank">Docs</Action>
    <Action as={RouterLink} to="/docs" variant="quiet" size="small">Docs</Action>
    <Action type="submit" disabled onClick={() => {}}>Send</Action>
    <Badge tone="accent">MIT</Badge>
    <Listing label="Install" code="pnpm add kerameikos" />
    <Scheme scheme="light" as="footer">x</Scheme>
    <Workshop software="/s.svg" consulting="/c.svg" texts={{ software: "…" }} />
  </Band>
)

export const rejected = (
  <>
    {/* @ts-expect-error a band has three grounds */}
    <Band tone="gold" />
    {/* @ts-expect-error a lockup needs its mark */}
    <Lockup name="Tereon" />
    {/* @ts-expect-error the router link needs its target */}
    <Action as={RouterLink}>Docs</Action>
    {/* @ts-expect-error an action has two variants */}
    <Action variant="ghost" href="/">Docs</Action>
    {/* @ts-expect-error the workshop shows both logos */}
    <Workshop software="/s.svg" />
    {/* @ts-expect-error a scheme is light or dark */}
    <Scheme scheme="sepia" />
  </>
)

"""Build the asset overview page for GitHub Pages, with one brand package per product.

usage: python3 tools/build-site.py [outdir]   (default: _site)

Writes one static index.html that shows every product's marks, small versions, and lockups with
download links, the palette, the building blocks, the theme, the typeface, and the frame, and
copies the files it links to. The page is built from the classes of theme/components.css, and its
palette comes from theme/tokens.json and the token table of DESIGN.md. Each product also gets a zip file with everything a site or document needs. The
products and their motifs come from the members table in README.md, so a new member appears here
once it is listed there; their links and status come from products.json. Live numbers for open-source
products are fetched in the browser from oss-metrics. Needs only the Python standard library.
"""
import html
import json
import os
import re
import secrets
import shutil
import sys
import tempfile
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = Path(os.path.abspath(sys.argv[1])) if len(sys.argv) > 1 else ROOT / "_site"
SITE_MARKER = ".kerameikos-site"
GENERATED_TOP_LEVEL = {
    SITE_MARKER,
    ".nojekyll",
    "index.html",
    "og-image.png",
    "CinzelHellenic-Regular.woff2",
    "CinzelHellenic-Regular.ttf",
    "OFL.txt",
    "products.json",
    "frame",
    "theme",
    "brands",
    "marks",
    "packages",
}
REPO = "https://github.com/sebastian-software/kerameikos"
SITE = "https://kerameikos.design/"
SITE_DESCRIPTION = "Marks, small versions, lockups, palette, and typeface of the products with ancient-Greek names."
YEAR = __import__("datetime").date.today().year

readme = (ROOT / "README.md").read_text()
members = re.findall(
    r"^\| \[(\w+)\]\(marks/(\w+)/README\.md\)\s*\|\s*(.+?)\s*\|\s*(.+?)\s*\|$", readme, re.M
)
if not members:
    sys.exit("no members found in README.md")

products = json.loads((ROOT / "products.json").read_text())
missing = [slug for _, slug, _, _ in members if slug not in products]
if missing:
    sys.exit("products.json lacks: " + ", ".join(missing))

METRICS = "https://metrics.sebastian-software.com/v1/metrics.json"

design = (ROOT / "DESIGN.md").read_text()
tokens = json.loads((ROOT / "theme" / "tokens.json").read_text())
light_paper, dark_paper = tokens["light"]["paper"], tokens["dark"]["paper"]

# Each file is shown on the background it is made for.
FILES = [
    ("mark.svg", "Mark", "light"),
    ("mark-on-dark.svg", "On dark", "dark"),
    ("mark-mono.svg", "One color", "light"),
    ("mark-small.svg", "Small", "light"),
    ("mark-small-on-dark.svg", "Small on dark", "dark"),
    ("mark-small-mono.svg", "Small one color", "light"),
]
LOCKUPS = [("lockup.svg", "Lockup", "light"), ("lockup-on-dark.svg", "Lockup on dark", "dark")]

# The three mark colors are no page colors, so DESIGN.md's token table does not list them.
MARK_USES = {
    "mark-navy": "The mass of every motif; the same in light and dark",
    "mark-bronze": "The ring and the accents in the marks; never for text",
    "mark-paper": "The paper disc under a mark on dark surfaces",
}

e = html.escape


def palette_rows():
    """Every token with its light and dark value and the use DESIGN.md's token table gives it."""
    uses = dict(MARK_USES)
    for names, use in re.findall(r"^\| ((?:`[a-z0-9-]+`(?:, )?)+)\s*\|[^|]*\|[^|]*\|\s*(.+?)\s*\|$", design, re.M):
        for name in re.findall(r"`([a-z0-9-]+)`", names):
            uses[name] = use
    missing = [name for name in tokens["light"] if name not in uses]
    if missing:
        sys.exit("DESIGN.md's token table lacks: " + ", ".join(missing))

    def value(hexv):
        return f'<span class="chip" style="background:{hexv}"></span><code>{hexv}</code>'

    return "".join(
        f'<tr><th scope="row"><code>--kr-{name}</code></th><td>{value(light)}</td>'
        f'<td>{value(tokens["dark"].get(name, light))}</td><td>{e(uses[name])}</td></tr>'
        for name, light in tokens["light"].items()
    )


def tile(product, name, file, label, scheme, cls=""):
    """One file as a download link, on the ground it is made for, whatever the page is in."""
    path = f"marks/{product}/{file}"
    if not (ROOT / path).exists():
        return ""
    # Small versions are shown at the size they are made for, so their purpose is visible.
    if "small" in file:
        cls += " small"
    return (
        f'<a class="tile kr-{scheme}{cls}" href="{path}" download aria-label="{e(label)}: {e(name)}, {file}">'
        f'<img src="{path}" alt="" loading="lazy"><span class="kr-label">{e(label)}</span></a>'
    )


def mark_img(slug, cls="", file="mark"):
    """A mark that gets its paper disc when the page is dark. Only the one shown is loaded."""
    c = f" {cls}" if cls else ""
    return (
        f'<img class="kr-only-light{c}" src="marks/{slug}/{file}.svg" alt="" loading="lazy">'
        f'<img class="kr-only-dark{c}" src="marks/{slug}/{file}-on-dark.svg" alt="" loading="lazy">'
    )


def lockup(name, slug, href=None):
    """The lockup as live text, as a product's site sets it in its header."""
    tag, target = ("a", f' href="{href}"') if href else ("span", "")
    return (
        f'<{tag} class="kr-lockup"{target}>{mark_img(slug, "kr-lockup-mark", "mark-small")}'
        f'<span class="kr-lockup-name">{e(name)}</span></{tag}>'
    )


# Rendered by tools/build-icons.mjs; offered as plain downloads beside the tiles.
RASTERS = [
    ("icons/favicon.ico", "favicon.ico"),
    ("icons/apple-touch-icon.png", "apple-touch-icon.png"),
    ("icons/icon-192.png", "icon-192.png"),
    ("icons/icon-512.png", "icon-512.png"),
    ("icons/github-avatar.png", "github-avatar.png"),
    ("png/mark.png", "mark.png"),
    ("png/mark-on-dark.png", "mark-on-dark.png"),
    ("png/lockup.png", "lockup.png"),
    ("png/lockup-on-dark.png", "lockup-on-dark.png"),
]


def rasters(product):
    links = [
        f'<a href="marks/{product}/{path}" download>{e(label)}</a>'
        for path, label in RASTERS
        if (ROOT / "marks" / product / path).exists()
    ]
    return f'<p class="files">{"".join(links)}</p>' if links else ""


PACKAGE_README = """{name} brand package
{rule}

From Kerameikos, the brand of Sebastian Software's products with ancient-Greek names:
{site}

Files
-----

mark.svg, mark-on-dark.svg, mark-mono.svg
    The full mark, from 192 pixels up. "On dark" has a paper disc under the mark for dark
    surfaces; "mono" is for one-color print.
mark-small.svg, mark-small-on-dark.svg, mark-small-mono.svg
    The small version, below 192 pixels and beside the name.
lockup.svg, lockup-on-dark.svg, png/lockup*.png
    Mark and name, for emails, slides, and documents. On websites set the name as live text.
png/mark.png, png/mark-on-dark.png
    The full mark at 1024 pixels, for tools that do not take SVG.
icons/
    favicon.ico (16, 32, 48), apple-touch-icon.png (180), icon-192.png and icon-512.png for a
    web app manifest.
fonts/
    Cinzel Hellenic, for the product name as live text. SIL Open Font License, see OFL.txt.

In the <head> of a website
--------------------------

<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/mark-small-on-dark.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">

In a web app manifest
---------------------

"icons": [
  {{ "src": "/icon-192.png", "sizes": "192x192", "type": "image/png" }},
  {{ "src": "/icon-512.png", "sizes": "512x512", "type": "image/png" }}
]

Rules
-----

Clear space of half the mark's height on every side. Never recolor, stretch, rotate, crop,
or outline the mark, and put it on photographs only with its paper disc. The full style guide:
{repo}/blob/main/DESIGN.md

The marks, lockups, and icons are the brand of Sebastian Software and are not licensed for use
outside its products. The typeface is licensed under the SIL Open Font License (OFL.txt).
"""


def package(name, slug, out_dir):
    """A zip with every file of one product, a short guide, and the typeface."""
    src = ROOT / "marks" / slug
    path = out_dir / "packages" / f"{slug}.zip"
    path.parent.mkdir(exist_ok=True)
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as z:
        for f in sorted(src.glob("*.svg")):
            z.write(f, f"{slug}/{f.name}")
        for sub in ("icons", "png"):
            for f in sorted((src / sub).glob("*")):
                z.write(f, f"{slug}/{sub}/{f.name}")
        for font in ("CinzelHellenic-Regular.woff2", "CinzelHellenic-Regular.ttf"):
            z.write(ROOT / font, f"{slug}/fonts/{font}")
        z.write(ROOT / "OFL.txt", f"{slug}/fonts/OFL.txt")
        guide = PACKAGE_README.format(
            name=name, rule="=" * (len(name) + 14), site=f"{SITE}#{slug}", repo=REPO
        )
        z.writestr(f"{slug}/README.txt", guide)




def facts(slug):
    """Status badge and links to the product's homepage and repository."""
    p = products[slug]
    if p["status"] == "open-source":
        badge = f'<span class="kr-badge kr-badge-accent">Open source · {e(p["license"])}</span>'
    else:
        badge = '<span class="kr-badge">Commercial</span>'
    links = [badge]
    if p.get("homepage"):
        host = re.sub(r"^https?://|/$", "", p["homepage"])
        links.append(f'<a href="{e(p["homepage"])}">{e(host)}</a>')
    if p.get("repository"):
        links.append(f'<a href="{e(p["repository"])}">GitHub</a>')
    if not p.get("homepage") and not p.get("repository"):
        links.append('<span class="quiet">No public page yet</span>')
    live = (
        f'<p class="metrics kr-nums" data-repo="{e(p["metrics"])}" hidden></p>' if p.get("metrics") else ""
    )
    return f'<p class="facts">{"".join(links)}</p>{live}'


def description(slug):
    """The product line of a mark's page: what the product is, without notes about the mark."""
    text = (ROOT / "marks" / slug / "README.md").read_text()
    m = re.search(r"\*\*Product:\*\*\s*(.+?)\n\n", text, re.S)
    if not m:
        return ""
    line = " ".join(m.group(1).split())
    sentences = [x for x in re.split(r"(?<=\.)\s+", line) if not re.search(r"\bmark\b", x, re.I)]
    line = " ".join(sentences)
    line = e(line[0].upper() + line[1:])
    return re.sub(r"`([^`]+)`", r"<code>\1</code>", line)

sections = []
for name, slug, motif, stands in members:
    sections.append(
        f"""
<section class="kr-band product" id="{slug}" aria-labelledby="{slug}-name"><div class="kr-wrap">
  <header class="product-head">
    {mark_img(slug, "lead", "mark-small")}
    <div>
      <h2 class="kr-wordmark" id="{slug}-name">{e(name)}</h2>
      <p class="what">{description(slug)}</p>
      {facts(slug)}
      <p class="motif"><span class="kr-label">Mark</span> {e(motif)}: {e(stands[0].lower() + stands[1:])}.</p>
      <p class="links"><a class="kr-action kr-action-small" href="packages/{slug}.zip" download>Brand package (.zip)</a>
      <a href="{REPO}/blob/main/marks/{slug}/README.md">Idea and history<span class="visually-hidden"> of the {e(name)} mark</span></a></p>
    </div>
  </header>
  <div class="kr-grid kr-grid-columns tiles">{''.join(tile(slug, name, *f) for f in FILES)}</div>
  <div class="kr-grid kr-grid-columns tiles lockups">{''.join(tile(slug, name, *f, cls=" wide") for f in LOCKUPS)}</div>
  {rasters(slug)}
</div></section>"""
    )

family = "".join(
    f'<a href="#{slug}">{mark_img(slug, "full")}{mark_img(slug, "small", "mark-small")}<span>{e(name)}</span></a>'
    for name, slug, _, _ in members
)
first_name, first = members[0][0], members[0][1]

SPECIMEN_LOCKUP = f"""<a class="kr-lockup" href="/">
  <img class="kr-lockup-mark kr-only-light" src="mark-small.svg" alt="">
  <img class="kr-lockup-mark kr-only-dark" src="mark-small-on-dark.svg" alt="">
  <span class="kr-lockup-name">{first_name}</span>
</a>"""
SPECIMEN_HEADER = """<header class="kr-band-header">
  <p class="kr-kicker">Proof</p>
  <h2 class="kr-headline">Measured, not claimed</h2>
  <p class="kr-lede">Every number on the page comes from a checked-in run.</p>
</header>"""
SPECIMEN_ACTIONS = """<a class="kr-action" href="/start">Get started</a>
<a class="kr-action kr-action-quiet" href="/docs">Read the docs</a>
<a class="kr-action kr-action-small" href="/x.zip">Download</a>"""
SPECIMEN_BADGES = """<span class="kr-badge kr-badge-accent">Open source · MIT</span>
<span class="kr-badge">Commercial</span>
<span class="kr-nums">v2.2.0 · 47,091 a month</span>"""
SPECIMEN_RAIL = """<aside class="kr-rail kr-rail-emphasis">
  <p class="kr-label">In plain words</p>
  <p>An aside stands beside what it explains, set off by one rule.</p>
</aside>"""
SPECIMEN_GRID = """<div class="kr-grid kr-grid-columns" style="--kr-grid-columns: 3">
  <div>Extract</div><div>Translate</div><div>Ship</div>
</div>"""


def specimen(title, markup, classes="", shown=None):
    """A building block as it renders, above the HTML that makes it."""
    return (
        f'<div class="specimen"><h3 class="kr-label">{e(title)}</h3>'
        f'<div class="shown{classes}">{shown or markup}</div>'
        f'<pre class="kr-listing" tabindex="0" role="region" aria-label="HTML of {e(title)}"><code>{e(markup)}</code></pre></div>'
    )


specimens = "".join(
    (
        specimen("Lockup", SPECIMEN_LOCKUP, shown=lockup(first_name, first, f"#{first}")),
        specimen("Band header", SPECIMEN_HEADER),
        specimen("Actions", SPECIMEN_ACTIONS, " row"),
        specimen("Badges and figures", SPECIMEN_BADGES, " row"),
        specimen("Rail", SPECIMEN_RAIL),
        specimen("Hairline grid", SPECIMEN_GRID, " cells"),
    )
)

STYLE = """
* { box-sizing: border-box; }
body { margin: 0; }
.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.skip { position: absolute; left: -999rem; }
.skip:focus { left: 1rem; top: 1rem; z-index: 10; padding: 0.5rem 0.75rem; background: var(--kr-paper); }
.kr-eyebrow a { color: inherit; text-decoration: none; }
.kr-eyebrow a:hover { color: var(--kr-accent); }
.title { margin-top: 0.75rem; letter-spacing: var(--kr-tracking-wordmark); text-transform: uppercase; }
.top .kr-lede { margin-top: 1.25rem; }
.section-title { margin-bottom: 1.5rem; }
.family { display: grid; grid-template-columns: repeat(5, 1fr); gap: 2rem 1.5rem; margin-top: 2.5rem; }
.family a { display: block; color: var(--kr-ink); text-align: center; text-decoration: none; }
.family a:hover span { color: var(--kr-accent); text-decoration: underline; }
.family img { width: 100%; aspect-ratio: 1; margin-bottom: 0.6rem; }
.product-head { display: flex; gap: 1.5rem; align-items: center; margin-bottom: 1.75rem; }
.product-head .lead { flex: none; width: 6rem; height: 6rem; }
.product-head h2 { margin: 0; font-size: 1.6rem; }
.what { max-width: 46rem; margin: 0.6rem 0 0; font-size: 1.0625rem; }
.facts { display: flex; flex-wrap: wrap; gap: 0.3rem 1.25rem; align-items: center; margin: 0.6rem 0 0; font-size: 0.9375rem; }
.quiet { color: var(--kr-ink-3); }
.metrics { margin: 0.45rem 0 0; color: var(--kr-ink-2); font-size: 0.8125rem; }
.motif { max-width: 46rem; margin: 0.5rem 0 0; color: var(--kr-ink-2); }
.motif .kr-label { margin-right: 0.35rem; color: var(--kr-accent); }
.links { display: flex; flex-wrap: wrap; gap: 0.4rem 1.25rem; align-items: center; margin: 0.75rem 0 0; font-size: 0.875rem; }
.tiles { --kr-grid-columns: 6; }
.tiles.lockups { --kr-grid-columns: 2; margin-top: 1rem; }
.tile { display: flex; flex-direction: column; align-items: center; gap: 0.6rem; padding: 1rem; text-decoration: none; }
.tile:hover .kr-label { text-decoration: underline; }
.tile img { width: 100%; max-width: 12rem; aspect-ratio: 1; }
.tile.small { justify-content: flex-end; }
.tile.small img { width: 4rem; margin-block: auto; }
.tile.wide img { width: auto; max-width: 100%; height: 3.5rem; aspect-ratio: auto; }
.files { display: flex; flex-wrap: wrap; gap: 0.25rem 1.5rem; margin: 1rem 0 0; }
.files a, .links a, .foot a { display: inline-flex; align-items: center; min-height: 1.5rem; }
.product .files { font: 0.75rem/1.4 var(--kr-font-mono); }
.usage { display: grid; grid-template-columns: 9rem 1fr; gap: 0.75rem 1.5rem; max-width: 56rem; margin: 0; }
.usage dt { color: var(--kr-accent); line-height: 1.9; }
.usage dd { margin: 0; color: var(--kr-ink-2); }
.scroll { overflow-x: auto; }
.palette { width: 100%; min-width: 44rem; border-collapse: collapse; font-size: 0.9375rem; }
.palette th, .palette td { padding: 0.5rem 1.5rem 0.5rem 0; border-bottom: 1px solid var(--kr-hair-2); text-align: left; font-weight: 400; white-space: nowrap; }
.palette td:last-child { padding-right: 0; color: var(--kr-ink-2); white-space: normal; }
.palette thead th { border-bottom: var(--kr-rule); color: var(--kr-ink-3); }
.palette code { font-size: 0.8125rem; }
.chip { display: inline-block; width: 1.5rem; height: 1.5rem; margin-right: 0.6rem; border: var(--kr-rule); vertical-align: middle; }
.specimens { --kr-grid-columns: 3; }
.specimen { display: flex; flex-direction: column; gap: 1.25rem; padding: 1.5rem; }
.specimen h3 { margin: 0; color: var(--kr-ink-3); font-weight: 400; }
.specimen .shown { flex: 1; }
.specimen .shown p { margin: 0.4rem 0 0; }
.specimen .row { display: flex; flex-wrap: wrap; gap: 0.75rem; align-items: center; align-content: flex-start; }
.specimen .cells .kr-grid > * { padding: 0.75rem 1rem; }
.specimen .kr-listing { font-size: 0.75rem; }
.files-note { max-width: 56rem; }
.type { margin: 0 0 1rem; font-family: var(--kr-font-display); font-size: clamp(1.75rem, 5vw, 3rem); letter-spacing: var(--kr-tracking-wordmark); line-height: 1.2; }
.frame { display: flex; flex-wrap: wrap; gap: 2rem; align-items: center; }
.frame img { display: block; width: 12rem; height: 12rem; }
.frame a { background: var(--kr-paper); }
.frame p { flex: 1 1 18rem; max-width: 36rem; margin: 0; }
.workshop { max-width: 52rem; }
.foot { padding: 2rem 0 3rem; color: var(--kr-ink-3); font-size: 0.875rem; }
.foot .kr-wrap { display: flex; flex-wrap: wrap; gap: 0.5rem 1.5rem; align-items: baseline; }
.foot .copy { margin-left: auto; }
/* Full marks need room: from 64rem a column is about 192 pixels wide, below it the small version. */
@media (min-width: 64.0625rem) { .family .small { display: none; } }
@media (max-width: 64rem) {
  .family .full { display: none; }
  .tiles { --kr-grid-columns: 3; }
  .specimens { --kr-grid-columns: 2; }
}
@media (max-width: 40rem) {
  .family { grid-template-columns: 1fr 1fr; gap: 0.75rem 1rem; }
  .family a { display: flex; gap: 0.6rem; align-items: center; text-align: left; }
  .family img { flex: none; width: 2.75rem; margin: 0; }
  .product-head { align-items: flex-start; }
  .product-head .lead { width: 4rem; height: 4rem; }
  .tiles { --kr-grid-columns: 2; }
  .tiles.lockups, .specimens { --kr-grid-columns: 1; }
  .tile.wide img { height: 2.75rem; }
  .usage { grid-template-columns: 1fr; gap: 0.2rem; }
  .usage dd { margin-bottom: 0.75rem; }
  .foot .copy { margin-left: 0; }
}
"""

ICONS = f"marks/{first}/icons"
page = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Kerameikos</title>
<meta name="description" content="{SITE_DESCRIPTION}">
<link rel="canonical" href="{SITE}">
<meta property="og:type" content="website">
<meta property="og:title" content="Kerameikos">
<meta property="og:description" content="{SITE_DESCRIPTION}">
<meta property="og:url" content="{SITE}">
<meta property="og:image" content="{SITE}og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="The marks of the ten products, each a figure in navy inside a bronze ring">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="{light_paper}" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="{dark_paper}" media="(prefers-color-scheme: dark)">
<link rel="icon" href="{ICONS}/favicon.ico" sizes="48x48">
<link rel="icon" href="marks/{first}/mark-small-on-dark.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="{ICONS}/apple-touch-icon.png">
<link rel="stylesheet" href="theme/theme.css">
<style>{STYLE}</style>
</head>
<body class="kr-page">
<a class="skip" href="#main">Skip to the products</a>
<header class="kr-band top"><div class="kr-wrap">
  <p class="kr-eyebrow"><a href="https://sebastian-software.com">Sebastian Software</a> · Brand assets</p>
  <h1 class="kr-headline title">Kerameikos</h1>
  <p class="kr-lede">The brand assets of our products with ancient-Greek names: marks, small versions,
  lockups, icons, palette, typeface, and theme, and a brand package per product. We make these
  products at <a href="https://sebastian-software.com">Sebastian Software</a> in Mainz. The Kerameikos was the potters' quarter of Athens, where the
  painted vases were made whose style the marks follow. Click any file to download it. The rules are in the
  <a href="{REPO}/blob/main/DESIGN.md">style guide</a> and the
  <a href="{REPO}/blob/main/README.md">frame rule</a>.</p>
  <nav class="family" aria-label="Products">{family}</nav>
</div></header>

<main id="main">
<section class="kr-band kr-band-parchment" aria-labelledby="which"><div class="kr-wrap">
  <h2 class="kr-eyebrow section-title" id="which">Which file to use</h2>
  <dl class="usage">
    <dt class="kr-label">Mark</dt>
    <dd>For 192 pixels and more, on paper or another light surface. Inside the ring the file is
    transparent: sky, skin, and the paper ring are not drawn, the page shows through.</dd>
    <dt class="kr-label">On dark</dt>
    <dd>For dark surfaces. It looks the same as the mark but has a paper disc under it. Without
    the disc the dark page would show through those transparent parts, and the navy figure
    would vanish into it.</dd>
    <dt class="kr-label">One color</dt>
    <dd>Where only one color can be printed or embossed.</dd>
    <dt class="kr-label">Small</dt>
    <dd>Below 192 pixels: favicons, app icons, avatars. The same figure redrawn with less detail
    and without the paper ring, so it stays readable at 32 to 64 pixels. Also on dark and in
    one color.</dd>
    <dt class="kr-label">Lockup</dt>
    <dd>The small mark beside the name in Cinzel Hellenic, for headers, emails, and slides. On
    websites set the name as live text instead and use the small mark beside it.</dd>
  </dl>
</div></section>

{''.join(sections)}

<section class="kr-band kr-band-parchment" aria-labelledby="palette"><div class="kr-wrap">
  <h2 class="kr-eyebrow section-title" id="palette">Palette</h2>
  <div class="scroll" tabindex="0" role="region" aria-labelledby="palette">
  <table class="palette">
    <thead><tr><th scope="col" class="kr-label">Token</th><th scope="col" class="kr-label">Light</th>
    <th scope="col" class="kr-label">Dark</th><th scope="col" class="kr-label">Use</th></tr></thead>
    <tbody>{palette_rows()}</tbody>
  </table>
  </div>
</div></section>

<section class="kr-band" aria-labelledby="blocks"><div class="kr-wrap">
  <h2 class="kr-eyebrow section-title" id="blocks">Building blocks</h2>
  <p class="files-note">The page style as classes, one per block, colored and sized by the tokens only. This page is
  built from them. <code>kr-light</code> and <code>kr-dark</code> set any part of a page in one scheme, as the
  tiles above do; <code>kr-only-light</code> and <code>kr-only-dark</code> show an element in one scheme only.</p>
  <div class="kr-grid kr-grid-columns specimens">{specimens}</div>
</div></section>

<section class="kr-band kr-band-parchment" aria-labelledby="theme"><div class="kr-wrap">
  <h2 class="kr-eyebrow section-title" id="theme">Theme</h2>
  <p class="files-note">Tokens, typeface, and building blocks as code, generated from the style guide, for the websites
  of the family. <code>theme.css</code> holds all three; they also come apart.</p>
  <p class="files"><a href="theme/theme.css" download>theme.css</a>
  <a href="theme/tokens.css" download>tokens.css</a>
  <a href="theme/font.css" download>font.css</a>
  <a href="theme/components.css" download>components.css</a>
  <a href="theme/tailwind.css" download>tailwind.css</a>
  <a href="theme/ardo.js" download>ardo.js</a>
  <a href="theme/tokens.json" download>tokens.json</a></p>
  <pre class="kr-listing" tabindex="0" role="region" aria-label="Installing and importing the theme">pnpm add github:sebastian-software/kerameikos

// tokens, typeface, and building blocks
import "kerameikos/theme.css"
// the theme for sites built with Ardo
import {{ KERAMEIKOS_ARDO_THEME }} from "kerameikos/ardo"
// the building blocks as React components
import {{ Band, BandHeader, Action, Lockup }} from "kerameikos/react"
// a mark, as a URL for an image
import mark from "kerameikos/marks/{first}/mark-small.svg"</pre>
</div></section>

<section class="kr-band" aria-labelledby="typeface"><div class="kr-wrap">
  <h2 class="kr-eyebrow section-title" id="typeface">Typeface</h2>
  <p class="type">ΑΒΓΔ PALAMEDES TEREON</p>
  <p>Cinzel Hellenic, for product names and headlines only, in capitals with 0.16 em spacing.
  Licensed under the SIL Open Font License.</p>
  <p class="files"><a href="CinzelHellenic-Regular.woff2" download>CinzelHellenic-Regular.woff2</a>
  <a href="CinzelHellenic-Regular.ttf" download>CinzelHellenic-Regular.ttf</a>
  <a href="OFL.txt">OFL.txt</a></p>
</div></section>

<section class="kr-band kr-band-parchment" aria-labelledby="frame"><div class="kr-wrap">
  <h2 class="kr-eyebrow section-title" id="frame">Frame</h2>
  <div class="frame">
    <a class="kr-light" href="frame/ring-template.svg" download><img src="frame/ring-template.svg" alt="Ring frame with guides" loading="lazy"></a>
    <a class="kr-light" href="frame/ring-blank.svg" download><img src="frame/ring-blank.svg" alt="Empty ring frame" loading="lazy"></a>
    <p>The frame with its guides and empty, to draw a new mark into. A mark is made from a drawn
    emblem as described in the <a href="{REPO}/blob/main/README.md#making-a-mark-from-a-drawing">README</a>.</p>
  </div>
</div></section>

<section class="kr-band" aria-labelledby="workshop"><div class="kr-wrap">
  <h2 class="kr-eyebrow section-title" id="workshop">The workshop</h2>
  <ul class="kr-workshop workshop">
    <li><a class="kr-workshop-card kr-light" href="https://sebastian-software.com"><img class="kr-workshop-logo" src="brands/sebastian-software.svg" alt="Sebastian Software" loading="lazy">
      <span>The product company behind this family, in Mainz: software we build and use ourselves.</span></a></li>
    <li><a class="kr-workshop-card kr-light" href="https://sebastian-consulting.com"><img class="kr-workshop-logo" src="brands/sebastian-consulting.svg" alt="Sebastian Consulting" loading="lazy">
      <span>The people behind the products, for hire: architecture, integration, and long-term maintenance.</span></a></li>
  </ul>
</div></section>
</main>

<footer class="foot"><div class="kr-wrap">
  <span>Kerameikos, generated from <a href="{REPO}">sebastian-software/kerameikos</a></span>
  <a href="https://sebastian-software.com/imprint">Imprint</a>
  <a href="https://sebastian-software.com/privacy-policy">Privacy</a>
  <span class="copy">© {YEAR} Sebastian Software GmbH</span>
</div></footer>
<script>
// Live numbers for the open-source products, from oss-metrics. Without them the page loses nothing.
(async () => {{
  const rows = document.querySelectorAll(".metrics[data-repo]")
  if (!rows.length) return
  let data
  try {{
    const response = await fetch("{METRICS}")
    if (!response.ok) return
    data = await response.json()
  }} catch {{
    return
  }}
  if (!data || typeof data !== "object") return
  const number = new Intl.NumberFormat("en-US")
  const date = new Intl.DateTimeFormat("en-US", {{ dateStyle: "medium" }})
  const formatDate = (value) => {{
    if (typeof value !== "string" || !value.trim()) return null
    const parsed = new Date(value)
    if (!Number.isFinite(parsed.getTime())) return null
    try {{
      return date.format(parsed)
    }} catch {{
      return null
    }}
  }}
  const sum = (map, repo, read) => {{
    if (!map || typeof map !== "object") return null
    const values = Object.values(map)
      .filter((p) => p && p.repo === repo)
      .map(read)
    if (!values.length || values.some((v) => typeof v !== "number" || !Number.isFinite(v))) return null
    return values.reduce((a, b) => a + b, 0)
  }}
  for (const row of rows) {{
    try {{
      const repo = row.dataset.repo
      const gh = data.github && typeof data.github === "object" ? data.github[repo] : null
      const parts = []
      if (gh && gh.release && typeof gh.release.version === "string" && gh.release.version.trim()) {{
        const published = formatDate(gh.release.publishedAt)
        parts.push(published ? `v${{gh.release.version}}, ${{published}}` : `v${{gh.release.version}}`)
      }}
      if (gh && typeof gh.stars === "number" && Number.isFinite(gh.stars)) {{
        parts.push(`${{number.format(gh.stars)}} ${{gh.stars === 1 ? "star" : "stars"}}`)
      }}
      const npm = sum(data.npm, repo, (p) => p.monthlyDownloads)
      if (npm !== null) parts.push(`${{number.format(npm)}} npm downloads a month`)
      const crates = sum(data.crates, repo, (p) => p.downloads30Days && p.downloads30Days.count)
      if (crates !== null) parts.push(`${{number.format(crates)}} crate downloads in 30 days`)
      if (!parts.length) continue
      row.textContent = parts.join(" · ")
      row.hidden = false
    }} catch {{
      continue
    }}
  }}
}})()
</script>
</body>
</html>
"""


def ensure_safe_destination(out):
    """Refuse to wipe a non-empty destination unless it is owned by this generator."""
    if not out.exists() and not out.is_symlink():
        return
    if out.is_symlink() or not out.is_dir():
        sys.exit(f"refusing to overwrite non-directory destination: {out}")
    entries = list(out.iterdir())
    if not entries:
        return
    unrelated = sorted(p.name for p in entries if p.name not in GENERATED_TOP_LEVEL)
    has_marker = (out / SITE_MARKER).is_file()
    is_legacy_site = (
        (out / ".nojekyll").is_file()
        and (out / "index.html").is_file()
        and "sebastian-software/kerameikos" in (out / "index.html").read_text(errors="ignore")
    )
    if unrelated or not (has_marker or is_legacy_site):
        detail = f" (unexpected entries: {', '.join(unrelated[:5])})" if unrelated else ""
        sys.exit(
            f"refusing to overwrite non-empty directory not owned by build-site.py: {out}{detail}"
        )


def populate(stage):
    """Write the complete site into an isolated staging directory."""
    (stage / "index.html").write_text(page)
    shutil.copy2(ROOT / "site" / "og-image.png", stage / "og-image.png")
    for name in ("CinzelHellenic-Regular.woff2", "CinzelHellenic-Regular.ttf", "OFL.txt", "products.json"):
        shutil.copy2(ROOT / name, stage / name)
    shutil.copytree(ROOT / "frame", stage / "frame", ignore=shutil.ignore_patterns("*.png"))
    shutil.copytree(ROOT / "theme", stage / "theme")
    shutil.copytree(ROOT / "brands", stage / "brands", ignore=shutil.ignore_patterns("*.md"))
    for name, slug, _, _ in members:
        dst = stage / "marks" / slug
        dst.mkdir(parents=True)
        for f in (ROOT / "marks" / slug).glob("*.svg"):
            shutil.copy2(f, dst / f.name)
        for sub in ("icons", "png"):
            if (ROOT / "marks" / slug / sub).exists():
                shutil.copytree(ROOT / "marks" / slug / sub, dst / sub)
        package(name, slug, stage)
    (stage / ".nojekyll").write_text("")
    (stage / SITE_MARKER).write_text("Generated by tools/build-site.py\n")


def publish(out):
    """Build into a sibling staging directory and swap it into place only on success."""
    ensure_safe_destination(out)
    out.parent.mkdir(parents=True, exist_ok=True)
    stage = Path(tempfile.mkdtemp(prefix=f".{out.name}.staging-", dir=out.parent))
    try:
        populate(stage)
    except BaseException:
        shutil.rmtree(stage, ignore_errors=True)
        raise
    stage.chmod(0o755)
    backup = None
    try:
        if out.exists():
            backup = out.parent / f".{out.name}.backup-{os.getpid()}-{secrets.token_hex(4)}"
            out.rename(backup)
        stage.rename(out)
    except BaseException:
        if backup is not None and backup.exists() and not out.exists():
            backup.rename(out)
        shutil.rmtree(stage, ignore_errors=True)
        raise
    if backup is not None and backup.exists():
        shutil.rmtree(backup)


if __name__ == "__main__":
    publish(OUT)
    print(f"{len(members)} products, written to {OUT}")

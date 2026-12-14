#!/usr/bin/env python3
"""Assembles the three Hermogen drafts from build/src/<direction>.html and the shared parts below
(head, header, "Why Hermogen?", sender band, footer). Run from anywhere: python3 build/build.py

Placeholders in a source file:
  {{why}} {{sender}}                 shared sections
  {{file:shared/data/x.svg}}         the file's text, unchanged (real Hermogen output, inlined)
  {{lines:shared/data/x.svg}}        the same, HTML-escaped, one element per line, long paths cut and marked
  {{sheets:hermogen}}                one <svg> per element of the result, in file order (the exploded stack)
  {{partlist:hermogen}}              the parts as a list: name, element, anchor points (billing count)
  {{kits}}                           the ten marks, each with its parts laid out one by one
"""
import html, json, pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGES = {
    "tesserae": ("Hermogen — pixels in, a drawing out",
                 "Hermogen rebuilds a logo that only exists as pixels: real circles, real strokes, a handful of anchor points. Leave your address to hear when the web app opens."),
    "closer": ("Hermogen — come closer, it holds",
               "Enlarge a PNG and it turns into squares. Hermogen rebuilds the logo as real shapes that stay sharp and editable. Leave your address to hear when the web app opens."),
    "apart": ("Hermogen — a picture is flat, a drawing has parts",
              "Hermogen turns the PNG of a logo into an SVG made of real parts you can lift out and change. Leave your address to hear when the web app opens."),
}
GLOBE = '<svg class="ico" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1.2"><circle cx="8" cy="8" r="6.6"/><path d="M1.4 8h13.2M8 1.4c2.2 2 2.2 11.2 0 13.2M8 1.4c-2.2 2-2.2 11.2 0 13.2"/></g></svg>'
NAV = [("#idea", "The idea"), ("#get", "What you get"), ("#price", "Pricing")]

HEAD = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{description}">
<meta name="robots" content="noindex">
<link rel="icon" href="../shared/assets/mark-small.svg" type="image/svg+xml">
<link rel="preconnect" href="https://assets.sebastian-software.com" crossorigin>
<link rel="stylesheet" href="../shared/family.css">
<link rel="stylesheet" href="page.css">
</head>
<body class="page--{name}">

<a class="skip" href="#main">Skip to the content</a>

<header class="top">
  <div class="top__inner">
    <a class="top__brand" href="#main" aria-label="Hermogen, start of page">
      <img class="top__seal" src="../shared/assets/mark-disc.svg" alt="" width="240" height="240" decoding="async">
      <img class="top__word" src="../shared/assets/wordmark.svg" alt="Hermogen" width="1061" height="111" decoding="async">
    </a>
    <nav class="top__nav" aria-label="Hermogen">
      {nav}<a class="top__cta" href="#signup">Get the launch email</a>
    </nav>
    <details class="top__drop top__lang">
      <summary aria-label="Language: English">{globe}<span aria-hidden="true">EN</span></summary>
      <ul>
        <li><span aria-current="true" lang="en">English</span></li>
        <li><span class="is-off" aria-disabled="true"><span lang="de">Deutsch</span> <small>not available yet</small></span></li>
        <li><span class="is-off" aria-disabled="true"><span lang="fr">Français</span> <small>not available yet</small></span></li>
        <li><span class="is-off" aria-disabled="true"><span lang="es">Español</span> <small>not available yet</small></span></li>
      </ul>
    </details>
    <details class="top__drop top__menu">
      <summary>Menu</summary>
      <ul>
        {menu}<li><a href="#signup">Get the launch email</a></li>
      </ul>
    </details>
  </div>
</header>
"""

WHY = """<section class="why" id="why" aria-labelledby="why-title">
  <div class="why__inner">
    <figure class="why__relief">
      <img decoding="async" src="../shared/assets/history-1100.jpg" width="1100" height="733" loading="lazy" alt="A weathered limestone slab carved with a temple ground plan: a ring of small circles for the columns around an inner rectangle.">
    </figure>
    <div class="why__text">
      <h2 id="why-title">Why Hermogen?</h2>
      <p>Hermogenes of Priene was a Greek architect of about 200 BC, admired by Vitruvius for bringing order to the plans of temples. His best-known idea, the pseudodipteros, left out an entire inner row of columns and kept the same clarity of space with fewer parts.</p>
      <p>The product does that to a picture: it keeps the fewest exact shapes that still reproduce the mark faithfully. The emblem shows him at his drafting lectern, striking an arc across a colonnade plan with dividers and a straightedge.</p>
      <p class="signs"><a class="sign sign--out" href="https://kerameikos.design/marks/hermogen" rel="noopener">The emblem and how it was drawn</a></p>
    </div>
  </div>
</section>
"""

SENDER = """<section class="sender" aria-labelledby="sender-title">
  <div class="sender__inner">
    <p class="sender__say" id="sender-title">Hermogen is built and sold by Sebastian Software GmbH. If you would like help fitting it into your own tools, Sebastian Consulting is where to ask.</p>
    <div class="sender__who">
      <div>
        <a class="company" href="https://sebastian-software.com" rel="noopener"><img src="../shared/assets/sebastian-software.svg" width="212" height="41" alt="Sebastian Software GmbH" loading="lazy"></a>
        <p><a class="sign sign--out" href="https://sebastian-software.com" rel="noopener">The company</a></p>
      </div>
      <div>
        <a class="company" href="https://sebastian-consulting.com/" rel="noopener"><img src="../shared/assets/sebastian-consulting.svg" width="212" height="40" alt="Sebastian Consulting" loading="lazy"></a>
        <p>TypeScript, React, Rust, and agentic software development.</p>
        <p><a class="sign sign--out" href="https://sebastian-consulting.com/" rel="noopener">Work with us</a></p>
      </div>
    </div>
  </div>
</section>
"""

FOOT = """
<footer class="foot">
  <div class="foot__main">
    <div class="foot__brand">
      <a class="foot__lockup" href="#main" aria-label="Hermogen, start of page">
        <img src="../shared/assets/mark-disc.svg" alt="" width="240" height="240" loading="lazy" decoding="async">
        <img src="../shared/assets/wordmark-on-dark.svg" alt="Hermogen" width="1061" height="111" loading="lazy" decoding="async">
      </a>
      <p>Pixel-to-vector reconstruction for logos, brand marks, icons and simple sketches.</p>
      <p class="foot__fam">Part of the <a href="../index.html">Kerameikos product family</a>. The photographs are generated brand images, not documentation.</p>
      <div class="foot__news on-dark">
        <p class="foot__head" id="foot-news-head">Hermogen news by email</p>
        <p class="news__closed">The list is not open yet.</p>
        <form class="news news--small" aria-labelledby="foot-news-head" novalidate hidden>
          <label for="foot-news-email">Email address</label>
          <div class="news__row">
            <input type="email" id="foot-news-email" name="email" autocomplete="email" inputmode="email" autocapitalize="off" spellcheck="false" required aria-describedby="foot-news-msg">
            <button type="submit">Sign up</button>
          </div>
          <p class="news__msg" id="foot-news-msg" role="status"></p>
        </form>
      </div>
    </div>
    <nav class="foot__col" aria-label="Product">
      <p class="foot__head">Product</p>
      <ul>
        {footnav}
        <li><a href="#signup">Get the launch email</a></li>
        <li><a href="#why">Why Hermogen?</a></li>
      </ul>
    </nav>
    <nav class="foot__col" aria-label="Company">
      <p class="foot__head">Company</p>
      <ul>
        <li><a href="https://sebastian-software.com" rel="noopener">Sebastian Software</a></li>
        <li><a href="https://sebastian-consulting.com/" rel="noopener">Sebastian Consulting</a></li>
        <li><a href="mailto:info@sebastian-software.de?subject=Hermogen%20Enterprise%20License%20Inquiry">Enterprise licence</a></li>
      </ul>
    </nav>
  </div>
  <div class="foot__base">
    <div class="foot__baseinner">
      <p>© 2026 <a href="https://sebastian-software.com" rel="noopener">Sebastian Software GmbH</a></p>
      <p class="foot__legal"><a href="https://sebastian-software.com/imprint" rel="noopener">Imprint</a><a href="https://sebastian-software.com/privacy" rel="noopener">Privacy</a></p>
      <p class="foot__built">Built on December 11, 2026</p>
    </div>
  </div>
</footer>

<nav class="draftbar" aria-label="Draft directions (not part of the design)">
  <a href="../index.html">Drafts</a>{bar}
</nav>

<script src="../shared/data/{data}"></script>
<script src="../shared/parts.js"></script>
<script src="../shared/family.js" defer></script>
<script src="page.js" defer></script>
</body>
</html>
"""


def lines(path):
    """Real output as readable source: one element per line, path data cut after 56 characters."""
    out = []
    for raw in (ROOT / path).read_text().splitlines():
        line = re.sub(r'((?:d|points)=")([^"]{56})[^"]{12,}(")', lambda m: m.group(1) + m.group(2) + " …" + m.group(3), raw)
        esc = html.escape(line, quote=False)
        esc = re.sub(r"&lt;(/?)([a-z]+)", lambda m: "&lt;" + m.group(1) + "<mark>" + m.group(2) + "</mark>", esc)
        out.append(esc)
    return "\n".join(out)


MARKS = ["hermogen", "palamedes", "naos", "stentaro", "tereon", "terminaro", "gramano", "curano", "agoros", "talros"]
# What each part of the Hermogen emblem shows. Written by looking at each element drawn alone.
NAMES = ["Straightedge, left end", "Dividers", "Straightedge, right end", "Figure and lectern", "Ring", "Board, left edge",
         "Board, top and right edge", "Speck by the dividers", "Lectern, top edge", "Shoulder clasp", "Eye and brow"]
KIND = {"Circle": "circle", "Ellipse": "ellipse", "Rect": "rectangle", "RoundedRect": "rounded rectangle", "Line": "line", "Polyline": "polyline",
        "Polygon": "polygon", "Capsule": "capsule", "CircularArc": "arc", "ArcSector": "sector", "Annulus": "ring", "SmoothCurve": "curve",
        "CompoundFill": "path with holes", "CompositePath": "path"}


def elements(mark):
    """The result's elements as written, one string each, without the background rectangle."""
    rows, fill = [], None
    for l in (ROOT / "shared" / "data" / (mark + "-128.svg")).read_text().splitlines()[1:-1]:
        l = l.strip()
        g = re.match(r'<g fill="([^"]+)">$', l)
        if g: fill = g.group(1); continue          # the exporter groups neighbours of one colour;
        if l == "</g>": fill = None; continue      # shown one by one, each part carries the colour itself
        rows.append(re.sub(r"(\s*/>)$", ' fill="%s"\\1' % fill, l) if fill else l)
    billing = json.loads((ROOT / "shared" / "data" / (mark + "-128.billing.json")).read_text())
    assert len(rows) - 1 == len(billing["elements"]), mark
    return rows[0], rows[1:], billing


def sheets(mark):
    bg, els, _ = elements(mark)
    # The base of the stack is the picture itself: the PNG Hermogen was given.
    out = ['<img class="sheet sheet--base px" src="../shared/data/%s-128.png" width="128" height="128" style="--i:0" alt="">' % mark]
    for i, e in enumerate(els, 1):
        out.append('<svg class="sheet" viewBox="0 0 128 128" style="--i:%d" data-part="%d" aria-hidden="true">%s</svg>' % (i, i, e))
    return "\n        ".join(out)


def partlist(mark):
    _, els, billing = elements(mark)
    out = []
    for i, (e, b) in enumerate(zip(els, billing["elements"]), 1):
        tag = re.match(r"<([a-z]+)", e).group(1)
        extra = ""
        m = re.search(r'stroke-width="([\d.]+)"', e)
        if m: extra = ' <span class="part__w">stroke %s</span>' % m.group(1)
        out.append('<li><button type="button" class="part" data-part="%d"><span class="part__no num">%d</span><span class="part__name">%s</span>'
                   '<span class="part__kind"><code>&lt;%s&gt;</code>%s</span><span class="part__n num">%d</span></button></li>' % (i, i, NAMES[i - 1], tag, extra, b["billing_nodes"]))
    return "\n          ".join(out)


def kits():
    out = []
    for mark in MARKS:
        bg, els, billing = elements(mark)
        tiles = "".join('<svg class="bit" viewBox="0 0 128 128" role="img" aria-label="%s">%s</svg>' % (KIND.get(b["kind"], b["kind"]), e) for e, b in zip(els, billing["elements"]))
        out.append('<li class="kit-card card"><div class="kit-card__head"><img src="../shared/data/%s-128.svg" width="128" height="128" alt="" loading="lazy">'
                   '<p><b>%s</b><span class="num">%d parts · %d points</span></p></div><div class="kit-card__bits">%s</div></li>'
                   % (mark, mark.capitalize(), len(els), billing["billing"]["billable_nodes"], tiles))
    return "\n        ".join(out)


WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"]


def sample_values():
    """Figures of the sample marks that the copy quotes, so the page follows the engine when it changes."""
    data = json.loads((ROOT / "shared" / "data" / "samples.json").read_text())
    vals = {}
    for sid, m in data.items():
        key = "hero" if sid == "sun-sea" else sid
        vals.update({
            key + ".pixels": "{:,}".format(m["pixels"]), key + ".size": str(m["size"]), key + ".colours": "{:,}".format(m["colours"]),
            key + ".meant": WORDS[len(m["palette"])], key + ".Meant": WORDS[len(m["palette"])].capitalize(),
            key + ".soft": "{:,}".format(round(m["soft"], -2)), key + ".shapes": WORDS[m["elements"]] if m["elements"] < len(WORDS) else str(m["elements"]),
            key + ".Shapes": (WORDS[m["elements"]] if m["elements"] < len(WORDS) else str(m["elements"])).capitalize(), key + ".shapesN": str(m["elements"]),
            key + ".points": str(m["points"]), key + ".nodes": str(m["nodes"]), key + ".kb": "%.1f" % (m["bytes"] / 1000),
            key + ".cents": str(round(m["nodes"] * 9 / 1000 * 100)),
        })
    return data, vals


def floors(data):
    out = []
    for sid, m in data.items():
        out.append('<li class="floor"><span class="floor__pic"><img class="px" src="../shared/data/samples/%s.png" width="%d" height="%d" alt="" loading="lazy">'
                   '<img class="vec" src="../shared/data/samples/%s.svg" width="%d" height="%d" alt="%s, vector result" loading="lazy"></span>'
                   '<span class="floor__name">%s</span><span class="floor__num num">%s · %d %s · %d points</span></li>'
                   % (sid, m["size"], m["size"], sid, m["size"], m["size"], m["name"], m["name"], m["kind"], m["elements"], "shape" if m["elements"] == 1 else "shapes", m["points"]))
    return "\n        ".join(out)


def build(name):
    title, description = PAGES[name]
    src = (ROOT / "build" / "src" / (name + ".html")).read_text()
    src = src.replace("{{why}}", WHY).replace("{{sender}}", SENDER)
    if name == "tesserae":
        data, vals = sample_values()
        src = src.replace("{{floors}}", floors(data))
        src = re.sub(r"\{\{((?:hero|[a-z-]+)\.[A-Za-z]+)\}\}", lambda m: vals[m.group(1)], src)
    src = re.sub(r"\{\{file:([^}]+)\}\}", lambda m: (ROOT / m.group(1)).read_text().strip(), src)
    src = re.sub(r"\{\{lines:([^}]+)\}\}", lambda m: lines(m.group(1)), src)
    src = re.sub(r"\{\{sheets:([^}]+)\}\}", lambda m: sheets(m.group(1)), src)
    src = re.sub(r"\{\{partlist:([^}]+)\}\}", lambda m: partlist(m.group(1)), src)
    src = src.replace("{{kits}}", kits() if "{{kits}}" in src else "")
    nav = "".join('<a href="%s">%s</a>' % n for n in NAV)
    menu = "".join('<li><a href="%s">%s</a></li>' % n for n in NAV)
    footnav = "\n        ".join('<li><a href="%s">%s</a></li>' % n for n in NAV)
    labels = {"tesserae": "1 Tesserae", "closer": "2 Closer", "apart": "3 Apart"}
    bar = "".join('<a href="../%s/index.html"%s>%s</a>' % (k, ' aria-current="page"' if k == name else "", v) for k, v in labels.items())
    page = (HEAD.format(title=title, description=description, name=name, nav=nav, menu=menu, globe=GLOBE)
            + src + FOOT.format(footnav=footnav, bar=bar, data="samples.js" if name == "tesserae" else "data.js"))
    (ROOT / name / "index.html").write_text(page)
    print(name, len(page))


if __name__ == "__main__":
    for n in PAGES:
        if (ROOT / "build" / "src" / (n + ".html")).exists():
            build(n)

import os as _os
_HERE = _os.path.dirname(_os.path.abspath(__file__))
"""Assemble the Hermogen page draft from the template and the real specimen data."""
import json, re, html

B = _os.environ.get("HERMOGEN_BUILD_TMP", _os.path.join(_HERE, ".tmp"))
D = _os.path.join(_HERE, "..")
st = json.load(open(f"{B}/stats.json"))
IDS = list(st)
NAME = {"camera-blur": "Camera", "amodal-bars-jpeg": "Crossing bars", "fluent-rocket": "Rocket", "fluent-cityscape": "Cityscape", "streamline-astronaut": "Astronaut"}
INPUT = {"camera-blur": "a blurred 512 px PNG", "amodal-bars-jpeg": "a 512 px image saved as JPEG at quality 80", "fluent-rocket": "a clean 512 px PNG", "fluent-cityscape": "a clean 512 px PNG", "streamline-astronaut": "a clean 512 px PNG"}
TOLD = {
 "camera-blur": ("A soft, blurred icon comes back as six shapes.", "Two rounded rectangles with an outline, three circles and one short arc for the glint on the lens. The outline is a stroke on the rectangle, not a second shape around it."),
 "amodal-bars-jpeg": ("Two bars, saved as a JPEG, come back as two rectangles.", "In the picture the dark bar is cut in two by the amber one, and the JPEG has roughened every edge. Hermogen returns one whole dark rectangle with the amber one on top."),
 "fluent-rocket": ("A flat icon comes back as six elements.", "The body is one rotated ellipse, the porthole a circle with a stroke. Fins and flames, which are no simple shape, become four short paths."),
 "fluent-cityscape": ("A small illustration comes back as 28 layers.", "Nine of them are plain rectangles again, some with rounded corners for the windows. The towers that are no rectangle become short paths, stacked back to front without gaps."),
 "streamline-astronaut": ("A detailed illustration comes back as 24 elements.", "Two circles, three rectangles and six straight lines carry the helmet and suit; eleven paths and two polygons do the rest. The lines are real strokes with a width."),
}
LOOK = {
 "camera-blur": "Look at the outline of the camera body. The tracer draws it twice, as an inner and an outer edge of a filled band. Hermogen returns one rounded rectangle and gives it a stroke.",
 "amodal-bars-jpeg": "Look at the edges. The tracer follows the JPEG noise with 124 paths. Hermogen returns the two rectangles that were meant.",
 "fluent-rocket": "Look at the porthole. For the tracer it is two blobs inside each other. For Hermogen it is one circle with a stroke width.",
 "fluent-cityscape": "Look at the windows. The tracer outlines each one with a handful of curve points. Hermogen returns rectangles with a corner radius.",
 "streamline-astronaut": "Look at the round backdrop and the helmet. The tracer needs 349 points for this picture. Hermogen needs 155, and its circles are circles.",
}
CREDIT = {
 "camera-blur": "Hermogen test specimen.", "amodal-bars-jpeg": "Hermogen test specimen.",
 "fluent-rocket": "Icon: Microsoft Fluent UI Emoji (Flat), MIT License.", "fluent-cityscape": "Icon: Microsoft Fluent UI Emoji (Flat), MIT License.",
 "streamline-astronaut": "Illustration by Streamline (streamlinehq.com), CC BY 4.0.",
}
n = lambda v: f"{v:,}"
e = html.escape
def stack(fn): return "\n".join(fn(i) for i in IDS)

maxNodes = max(max(s["nodes"], s["vNodes"]) for s in st.values())
def w(val, top): return f"{max(0.5, 11 * val / top):.2f}rem"

def tag_words(tags):
    names = {"rect": "rectangle", "circle": "circle", "ellipse": "ellipse", "line": "line", "path": "path", "polygon": "polygon"}
    parts = [f"{c} {names[t]}{'s' if c != 1 else ''}" for t, c in tags.items()]
    return ", ".join(parts)

def source_h(i):
    t = open(f"{D}/assets/specimens/{i}.hermogen.svg").read()
    t = e(t)
    t = re.sub(r"&lt;(circle|rect|ellipse|line|polygon)\b", r"&lt;<b>\1</b>", t)
    t = re.sub(r"(stroke-width=&quot;[\d.]+&quot;)", r"<b>\1</b>", t)
    return t
def source_v(i):
    t = open(f"{D}/assets/specimens/{i}.vtracer.svg").read()
    head = t[:1100]
    rest = len(t.encode()) - len(head.encode())
    return e(head) + f'<span class="twin__more">… and {n(rest)} more bytes like this.</span>'

def price(nodes, eur, pack):
    billed = max(nodes, 25)
    return f"€{billed * eur / pack:.2f}"

picks = "\n".join(
    f'<label class="pick"><input type="radio" name="sp" id="sp-{i}" value="{i}"{" checked" if i == IDS[0] else ""}><span><img src="assets/specimens/{i}.png" alt="" width="64" height="64">{NAME[i]}</span></label>' for i in IDS)
chips = "\n".join(f'<label class="chip" for="sp-{i}">{NAME[i]}</label>' for i in IDS)

raster = stack(lambda i: f'<img data-sp="{i}" src="assets/specimens/{i}.png" width="512" height="512" alt="The input: {NAME[i].lower()}, {INPUT[i]}.">')
vector = stack(lambda i: f'<img data-sp="{i}" src="assets/specimens/{i}.hermogen.svg" width="512" height="512" alt="Hermogen&#39;s SVG of the same picture.">')
told = stack(lambda i: f'''<div data-sp="{i}"><h3>{TOLD[i][0]}</h3><p>{TOLD[i][1]}</p>
<ul class="dims" aria-label="This result in numbers">
<li class="dim"><span class="dim__k">Elements</span><span class="dim__v" style="--w:{max(0.5, 9 * st[i]["elements"] / 28):.2f}rem">{st[i]["elements"]}</span></li>
<li class="dim"><span class="dim__k">Anchor points</span><span class="dim__v" style="--w:{max(0.5, 9 * st[i]["nodes"] / 305):.2f}rem">{st[i]["nodes"]}</span></li>
<li class="dim"><span class="dim__k">File size</span><span class="dim__v" style="--w:{max(0.5, 9 * st[i]["bytes"] / 6823):.2f}rem">{n(st[i]["bytes"])} B</span></li>
</ul>
<p class="small">Input: {INPUT[i]}. {CREDIT[i]}</p></div>''')

def twin_stage(tool):
    out = []
    for i in IDS:
        if tool == "v":
            out.append(f'<div class="pic" data-spv="{i} picture"><img loading="lazy" src="assets/specimens/{i}.vtracer.svg" width="512" height="512" alt="The tracer&#39;s SVG, rendered."></div>')
            out.append(f'<div data-spv="{i} points"><img loading="lazy" src="assets/specimens/{i}.vtracer.wire.svg" width="512" height="512" alt="The tracer&#39;s SVG as outlines with every anchor point marked: {n(st[i]["vNodes"])} points."></div>')
            out.append(f'<pre data-spv="{i} source" tabindex="0" aria-label="Beginning of the tracer&#39;s SVG source"><code>{source_v(i)}</code></pre>')
        else:
            out.append(f'<div class="pic" data-spv="{i} picture"><img loading="lazy" src="assets/specimens/{i}.hermogen.svg" width="512" height="512" alt="Hermogen&#39;s SVG, rendered."></div>')
            out.append(f'<div data-spv="{i} points"><img loading="lazy" src="assets/specimens/{i}.hermogen.wire.svg" width="512" height="512" alt="Hermogen&#39;s SVG as outlines with every anchor point marked: {st[i]["nodes"]} points."></div>')
            out.append(f'<pre data-spv="{i} source" tabindex="0" aria-label="Hermogen&#39;s complete SVG source"><code>{source_h(i)}</code></pre>')
    return "\n".join(out)

def twin_dims(tool):
    def one(i):
        s = st[i]
        if tool == "v":
            return f'''<ul class="dims" data-sp="{i}"><li class="dim"><span class="dim__k">Paths</span><span class="dim__v" style="--w:{w(s["vPaths"], 124)}">{s["vPaths"]}</span></li>
<li class="dim"><span class="dim__k">Anchor points</span><span class="dim__v" style="--w:{w(s["vNodes"], 981)}">{n(s["vNodes"])}</span></li>
<li class="dim"><span class="dim__k">File size</span><span class="dim__v" style="--w:{w(s["vBytes"], 27300)}">{n(s["vBytes"])} B</span></li></ul>'''
        return f'''<ul class="dims" data-sp="{i}"><li class="dim"><span class="dim__k">Elements</span><span class="dim__v" style="--w:{w(s["elements"], 124)}">{s["elements"]}</span></li>
<li class="dim"><span class="dim__k">Anchor points</span><span class="dim__v" style="--w:{w(s["nodes"], 981)}">{s["nodes"]}</span></li>
<li class="dim"><span class="dim__k">File size</span><span class="dim__v" style="--w:{w(s["bytes"], 27300)}">{n(s["bytes"])} B</span></li></ul>'''
    return stack(one)

look = stack(lambda i: f'<p data-sp="{i}">{LOOK[i]}</p>')
calc_art = stack(lambda i: f'<img data-sp="{i}" loading="lazy" src="assets/specimens/{i}.hermogen.svg" width="512" height="512" alt="">')
def calc_line(i):
    s = st[i]; nd = s["nodes"]; billed = max(nd, 25)
    minimum = f" That is under the minimum, so the export counts as <b>25</b>." if nd < 25 else ""
    return (f'<p class="calc__line" data-sp="{i}">The {NAME[i].lower()} has <b>{nd}</b> anchor points ({tag_words(s["tags"]) if i != "amodal-bars-jpeg" else "2 rectangles"}).{minimum} '
            f'Exported from a Starter pack that is <b>{price(nd, 9, 1000)}</b>, from a Studio pack <b>{price(nd, 29, 5000)}</b>, on the Pro plan <b>{price(nd, 19, 7500)}</b>.</p>')
calc = stack(calc_line)

cam = open(f"{D}/assets/specimens/camera-blur.hermogen.svg").read()
rects = re.findall(r"<rect [^>]*/>", cam)
body_rect = max(rects, key=lambda r: float(re.search(r'width="([\d.]+)"', r).group(1)))
cam_inline = cam.replace('<svg ', '<svg id="cam" role="img" aria-label="The camera icon as Hermogen returned it. The controls below change its outline width and corner radius." ', 1)
cam_inline = re.sub(r'<rect ([^>]*stroke-width="14"[^>]*)/>', r'<rect data-outline \1/>', cam_inline)
cam_inline = cam_inline.replace(body_rect.replace("<rect ", "<rect data-outline "), body_rect.replace("<rect ", "<rect data-outline data-body "))
assert "data-body" in cam_inline
bx = dict(re.findall(r'([\w-]+)="([^"]*)"', body_rect))
code_line = (f'&lt;rect x="{bx["x"]}" y="{bx["y"]}" width="{bx["width"]}" height="{bx["height"]}"\n      rx="<b id="v-rx">{bx["rx"]}</b>" fill="{bx["fill"]}"\n      stroke="{bx["stroke"]}" stroke-width="<b id="v-sw">{bx["stroke-width"]}</b>"/&gt;')

bars = open(f"{D}/assets/specimens/amodal-bars-jpeg.hermogen.svg").read()
brects = re.findall(r"\s*<rect [^>]*/>", bars)
bars_inline = bars.replace(brects[-1], f'\n  <g class="lift">{brects[-1].strip()}</g>')
bars_inline = bars_inline.replace('<svg ', '<svg role="img" aria-label="Two crossing bars as Hermogen returned them: two whole rectangles." ', 1)

t = open(f"{B}/template.html").read()
for k, v in dict(PICKS=picks, CHIPS=chips, RASTER=raster, VECTOR=vector, TOLD=told, TWIN_V=twin_stage("v"), TWIN_H=twin_stage("h"), DIMS_V=twin_dims("v"), DIMS_H=twin_dims("h"),
                 LOOK=look, CALC_ART=calc_art, CALC=calc, CAM=cam_inline, CODE=code_line, BARS=bars_inline, RX=bx["rx"], SW=bx["stroke-width"]).items():
    assert "{{" + k + "}}" in t, k
    t = t.replace("{{" + k + "}}", v)
assert "{{" not in t, re.findall(r"\{\{\w+\}\}", t)
open(f"{D}/index.html", "w").write(t)

# the rules that show the chosen example and view
sel = []
vis = " { visibility: visible; opacity: 1; }"
sel.append(",\n".join(f'body:has(#sp-{i}:checked) [data-sp="{i}"]' for i in IDS) + vis)
sel.append(",\n".join(f'body:has(#sp-{i}:checked):has(#view-{v}:checked) [data-spv="{i} {v}"]' for i in IDS for v in ("picture", "points", "source")) + vis)
sel.append(",\n".join(f'body:has(#sp-{i}:checked) .chip[for="sp-{i}"]' for i in IDS) + " { background: var(--slate); color: #fbf8f1; border-color: var(--slate); }")
sel.append(",\n".join(f'.file:has(#sp-{i}:checked) .chip[for="sp-{i}"], body:has(#sp-{i}:checked) .file .chip[for="sp-{i}"]' for i in IDS) + " { background: #f4ecdc; color: var(--slate-darker); border-color: #f4ecdc; }")
sel.append('@supports not selector(:has(*)) {\n  [data-sp="camera-blur"], [data-spv="camera-blur points"] { visibility: visible; opacity: 1; }\n}')
css = open(f"{D}/draft.css").read()
mark = "/* ── generated: which example and which view is shown ── */"
css = css.split(mark)[0].rstrip() + "\n\n" + mark + "\n" + "\n".join(sel) + "\n"
open(f"{D}/draft.css", "w").write(css)
print("ok", len(t), "bytes html")

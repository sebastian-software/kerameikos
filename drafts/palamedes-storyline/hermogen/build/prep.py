import os as _os
_HERE = _os.path.dirname(_os.path.abspath(__file__))
"""Prepare real specimen material for the Hermogen page draft.
Inputs: the product site's specimen data (real, unmodified Hermogen outputs) and VTracer 1.0.0
outputs produced locally from the same PNG inputs. Writes SVG files and a stats JSON."""
import re, json, math, os, sys
import xml.etree.ElementTree as ET

SITE = _os.environ["HERMOGEN_SITE_APP"]  # path to site/app in a Hermogen checkout
OUT = _os.path.join(_HERE, "..", "assets", "specimens")
BUILD = _os.environ.get("HERMOGEN_BUILD_TMP", _os.path.join(_HERE, ".tmp"))
IDS = ["camera-blur", "amodal-bars-jpeg", "fluent-rocket", "fluent-cityscape", "streamline-astronaut"]
NS = "{http://www.w3.org/2000/svg}"
ET.register_namespace("", "http://www.w3.org/2000/svg")

def load_specimens():
    s = open(f"{SITE}/data/specimens.ts").read()
    i = s.index("export const DEMO_SPECIMENS"); i = s.index("[", s.index("=", i))
    d = 0
    for j, c in enumerate(s[i:]):
        d += (c == "[") - (c == "]")
        if d == 0: break
    body = re.sub(r'"rasterSrc":\s*([A-Za-z0-9_]+)', r'"rasterSrc": "\1"', s[i:i + j + 1])
    return {sp["id"]: sp for sp in json.loads(re.sub(r",(\s*[\]}])", r"\1", body))}

TOK = re.compile(r"[MmLlHhVvCcSsQqTtAaZz]|-?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?")
ARGS = dict(M=2, L=2, H=1, V=1, C=6, S=4, Q=4, T=2, A=7, Z=0)

def path_points(d):
    """Anchor points (segment end points) and number of drawing segments of a path."""
    toks = TOK.findall(d); i = 0; cmd = None; x = y = sx = sy = 0.0; pts = []; segs = 0
    while i < len(toks):
        if re.fullmatch(r"[A-Za-z]", toks[i]): cmd = toks[i]; i += 1
        up = cmd.upper(); rel = cmd != up; n = ARGS[up]
        if up == "Z":
            if (x, y) != (sx, sy): segs += 1
            x, y = sx, sy; continue
        a = [float(t) for t in toks[i:i + n]]; i += n
        if up == "H": nx, ny = (x + a[0] if rel else a[0]), y
        elif up == "V": nx, ny = x, (y + a[0] if rel else a[0])
        else:
            nx, ny = a[-2], a[-1]
            if rel: nx, ny = x + nx, y + ny
        x, y = nx, ny
        if up == "M":
            sx, sy = x, y; pts.append((x, y)); cmd = "l" if rel else "L"
        else:
            segs += 1; pts.append((x, y))
    return pts, segs

def f(v): return ("%.2f" % v).rstrip("0").rstrip(".")

def element_nodes(el):
    """Nodes by the published billing rule: circle, ellipse, rect 4; rounded rect 8; line 2; path one per segment."""
    tag = el.tag.replace(NS, ""); g = lambda k, d=0.0: float(el.get(k, d))
    if tag == "circle":
        cx, cy, r = g("cx"), g("cy"), g("r"); return 4, [(cx + r, cy), (cx, cy + r), (cx - r, cy), (cx, cy - r)]
    if tag == "ellipse":
        cx, cy, rx, ry = g("cx"), g("cy"), g("rx"), g("ry"); return 4, [(cx + rx, cy), (cx, cy + ry), (cx - rx, cy), (cx, cy - ry)]
    if tag == "rect":
        x, y, w, h, rx = g("x"), g("y"), g("width"), g("height"), g("rx")
        if rx:
            ry = g("ry", rx)
            return 8, [(x + rx, y), (x + w - rx, y), (x + w, y + ry), (x + w, y + h - ry), (x + w - rx, y + h), (x + rx, y + h), (x, y + h - ry), (x, y + ry)]
        return 4, [(x, y), (x + w, y), (x + w, y + h), (x, y + h)]
    if tag == "line": return 2, [(g("x1"), g("y1")), (g("x2"), g("y2"))]
    if tag in ("polygon", "polyline"):
        nums = [float(t) for t in re.findall(r"-?\d+\.?\d*", el.get("points", ""))]; pts = list(zip(nums[::2], nums[1::2])); return len(pts), pts
    if tag == "path":
        pts, segs = path_points(el.get("d", "")); return segs, pts
    return 0, []

def wire(svg_text, line, dot, band, dot_r, skip_bg=True):
    root = ET.fromstring(svg_text)
    w, h = float(root.get("width")), float(root.get("height"))
    out = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {f(w)} {f(h)}" width="{f(w)}" height="{f(h)}">']
    dots = []; total = 0; count = 0
    for el in root.iter():
        tag = el.tag.replace(NS, "")
        if tag in ("svg", "g", "defs"): continue
        n, pts = element_nodes(el)
        if n == 0: continue
        is_bg = tag == "rect" and float(el.get("width", 0)) >= w and float(el.get("height", 0)) >= h
        count += 1; total += n
        if is_bg and skip_bg:
            count -= 1; total -= n; continue
        tr = el.get("transform"); tra = f' transform="{tr}"' if tr else ""
        geo = " ".join(f'{k}="{v}"' for k, v in el.attrib.items() if k in ("d", "cx", "cy", "r", "rx", "ry", "x", "y", "width", "height", "x1", "y1", "x2", "y2", "points"))
        sw = el.get("stroke-width"); has_stroke = el.get("stroke") not in (None, "none") and sw
        if has_stroke and band:
            cap = el.get("stroke-linecap", "butt"); join = el.get("stroke-linejoin", "miter")
            out.append(f'<{tag} {geo}{tra} fill="none" stroke="{band}" stroke-width="{sw}" stroke-linecap="{cap}" stroke-linejoin="{join}"/>')
        out.append(f'<{tag} {geo}{tra} fill="none" stroke="{line}" stroke-width="1.6" vector-effect="non-scaling-stroke"/>')
        ds = "".join(f'<circle cx="{f(x)}" cy="{f(y)}" r="{dot_r}"/>' for x, y in pts)
        dots.append(f'<g{tra}>{ds}</g>')
    out.append(f'<g fill="{dot}">' + "".join(dots) + "</g></svg>")
    return "\n".join(out), total, count

specs = load_specimens(); stats = {}
for sid in IDS:
    sp = specs[sid]; h = sp["svgMarkup"]
    open(f"{OUT}/{sid}.hermogen.svg", "w").write(h)
    hw, hn, hc = wire(h, "#f4ecdc", "#e9b872", "rgba(244,236,220,0.16)", 4.2)
    open(f"{OUT}/{sid}.hermogen.wire.svg", "w").write(hw)
    v = open(f"{BUILD}/{sid}.vtracer.svg").read()
    open(f"{OUT}/{sid}.vtracer.svg", "w").write(v)
    vw, vn, vc = wire(v, "#f4ecdc", "#f0926a", None, 2.6, skip_bg=False)
    open(f"{OUT}/{sid}.vtracer.wire.svg", "w").write(vw)
    tags = {}
    for el in ET.fromstring(h).iter():
        t = el.tag.replace(NS, "")
        if t not in ("svg", "g"): tags[t] = tags.get(t, 0) + 1
    stats[sid] = dict(title=sp["title"], short=sp["shortTitle"], input=sp["inputLabel"], summary=sp["summary"], attribution=sp["attribution"],
                      bytes=len(h.encode()), siteBytes=sp["bytes"], elements=sp["elementCount"], primitives=sp["primitiveCount"], strokes=sp["strokeCount"],
                      ssim2=sp["ssim2"], elapsedMs=sp["elapsedMs"], nodes=hn, tags=tags,
                      vBytes=len(v.encode()), vPaths=vc, vNodes=vn, width=sp["width"], height=sp["height"])
    print(sid, {k: stats[sid][k] for k in ("bytes", "siteBytes", "elements", "nodes", "tags", "vBytes", "vPaths", "vNodes")})
json.dump(stats, open(f"{BUILD}/stats.json", "w"), indent=1, ensure_ascii=False)

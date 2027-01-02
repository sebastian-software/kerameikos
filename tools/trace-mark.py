"""Trace a generated emblem into a clean mark in the family ring frame.

usage: clean.py <image> <outdir> <Label> <factor> [dx=0] [dy=0]
  factor: size relative to the generated ring (1.0 = as generated)
env:   CLEAN_EDIT=<python file>  run on the masks before smoothing (navy, accent, xx, yy, S)
       HERMOGEN=<executable>     trace native masks at half resolution with Hermogen and ImageMagick
       SVGO=<executable>         use a local SVGO 4 installation instead of npx
       CLEAN_MONO_CUTOUT=1       leave bronze details open in the single-ink print
       CLEAN_SIGMA (default 1.5)  smoothing in source pixels
       CLEAN_TOL   (default 1.6)  potrace curve tolerance in source pixels
       CLEAN_SMALL=1              the small version: no paper ring, the motif fills the window up to
                                  the gold ring (radius 107); scale it with the factor so that it does;
                                  writes mark-small*.svg instead of mark*.svg
       CLEAN_ARCS=<from:to,...>   navy contour along the window between two angles (degrees, 0 = right,
                                  90 = down), to close paper-colored parts that the window cuts
"""
import sys, re, os, subprocess, numpy as np
from tempfile import TemporaryDirectory
from xml.etree import ElementTree
from PIL import Image
from scipy import ndimage
src, out, label, f = sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4])
dx = float(sys.argv[5]) if len(sys.argv) > 5 else 0.0
dy = float(sys.argv[6]) if len(sys.argv) > 6 else 0.0
SIGMA = float(os.environ.get('CLEAN_SIGMA', 1.5)); TOL = float(os.environ.get('CLEAN_TOL', 1.6))
os.makedirs(out, exist_ok=True)
hermogen = os.environ.get('HERMOGEN')
S = 1 if hermogen else 4
im = Image.open(src).convert('RGB'); im = im.resize((im.width*S, im.height*S), Image.BICUBIC)
a = np.asarray(im).astype(int); r, g, b = a[..., 0], a[..., 1], a[..., 2]
h, w = r.shape; yy, xx = np.mgrid[0:h, 0:w]

# 1. classify. Bronze by its warmth; navy by the red channel, where bronze and paper lie close together.
#    Beside bronze the threshold is the navy/bronze midpoint, elsewhere the navy/paper midpoint, so a line
#    is equally thick whatever it borders.
bronze = (r-b > 55) & (r > 140) & (g < 200)
near_bronze = ndimage.binary_dilation(bronze, iterations=3*S)
navy = r < np.where(near_bronze, 101, 132)
bronze &= ~navy

if os.environ.get('CLEAN_FRAME'):
    # the source has no ring: centre and the radius that maps to 107 are given in source pixels
    cx, cy, inner = (float(v)*S for v in os.environ['CLEAN_FRAME'].split(','))
    d = np.hypot(xx-cx, yy-cy); accent = bronze
else:
    # 2. the generated ring: largest bronze area. Fit its inner edge, then drop it.
    lab, n = ndimage.label(bronze)
    sizes = ndimage.sum(bronze, lab, range(1, n+1)); ring = lab == (1+int(np.argmax(sizes)))
    ys, xs = np.nonzero(ring); sel = np.random.default_rng(1).choice(len(xs), 40000, replace=False)
    x = xs[sel].astype(float); y = ys[sel].astype(float)
    A = np.c_[2*x, 2*y, np.ones_like(x)]; sol = np.linalg.lstsq(A, x*x+y*y, rcond=None)[0]
    cx, cy = sol[0], sol[1]
    d = np.hypot(xx-cx, yy-cy)
    ang = np.arctan2(yy[ring]-cy, xx[ring]-cx); bins = ((ang+np.pi)/(2*np.pi)*360).astype(int) % 360
    dr = d[ring]; inner = float(np.median([dr[bins == i].min() for i in range(360)]))
    accent = bronze & ~ring & (d < inner)
    navy &= d < inner - 2*S

if os.environ.get('CLEAN_EDIT'): exec(open(os.environ['CLEAN_EDIT']).read())

# 3. smooth: blur each mask and cut it again at one half, which rounds off steps and nicks; then
#    remove specks and fill pinholes.
def smooth(m, sigma):
    m = ndimage.gaussian_filter(m.astype(np.float32), sigma*S) > 0.5
    def drop_small(mask, area):
        l, k = ndimage.label(mask)
        if k == 0: return mask
        sz = ndimage.sum(mask, l, range(1, k+1)); keep = np.concatenate([[False], sz >= area])
        return keep[l]
    m = drop_small(m, 30*S*S)            # specks
    m = ~drop_small(~m, 14*S*S)          # pinholes
    return m
navy = smooth(navy, SIGMA); accent = smooth(accent, SIGMA)
# bronze runs under the navy that borders it, so no paper can show between the two
accent_draw = accent | (ndimage.binary_dilation(accent, iterations=4*S) & ndimage.binary_dilation(navy, iterations=1))

# 4. placement in the frame
SMALL = bool(os.environ.get('CLEAN_SMALL')); WIN = 107.0 if SMALL else 97.0
k = 107.0/inner * f; tx = 120 + dx - k*cx; ty = 120 + dy - k*cy
m = navy | accent; ys, xs = np.nonzero(m)
free = m & (yy < cy + 0.3*inner)
print(f'{label}: x{f}; top y={ty+k*ys.min():.1f}, bottom y={ty+k*ys.max():.1f}, upper parts reach r={k*d[free].max():.1f}, all r={k*d[m].max():.1f}')

# 5. Trace each ink separately. Hermogen uses top-down coordinates and can
# emit primitives and strokes as well as paths. Preserve their winding rules.
def trace_hermogen(mask):
    with TemporaryDirectory() as tmp:
        source, scaled, result = [os.path.join(tmp, name) for name in ('mask.png', 'aa.png', 'mask.svg')]
        Image.fromarray(np.uint8(~mask) * 255).save(source)
        subprocess.run(['magick', source, '-resize', '50%', '-depth', '8', scaled], check=True)
        subprocess.run([hermogen, 'vectorize', '--background', 'auto-strip', scaled, '-o', result], check=True)
        root = ElementTree.parse(result).getroot()
        if 'data-hermogen-incomplete' in root.attrib or not len(root):
            raise ValueError(f'Incomplete Hermogen result: {root.attrib}')
        ElementTree.register_namespace('', 'http://www.w3.org/2000/svg')
        body = ''.join(ElementTree.tostring(child, encoding='unicode') for child in root)
        sx, sy = k*w/float(root.attrib['width']), k*h/float(root.attrib['height'])
        return f'<g transform="translate({tx:.4f} {ty:.4f}) scale({sx:.8f} {sy:.8f})">{body}</g>'

def trace(mask, name):
    p = f'{out}/_{name}.pbm'
    Image.fromarray(np.where(mask, 0, 255).astype('uint8')).convert('1').save(p)
    svg = subprocess.run(['potrace', '-b', 'svg', '-a', os.environ.get('CLEAN_ALPHA', '1.3'), '-O', str(TOL*S), '-t', str(20*S*S), '-u', '1', '--flat', p, '-o', '-'],
                         capture_output=True, text=True, check=True).stdout
    os.remove(p)
    return re.findall(r'<path d="([^"]+)"', svg)
T = f'transform="translate({tx:.4f} {ty:.4f}) scale({k:.7f}) translate(0 {h}) scale(1 -1)"'
if hermogen:
    navy_svg = trace_hermogen(navy)
    bronze_svg = trace_hermogen(accent_draw) if accent_draw.any() else ''
else:
    np_, ap = trace(navy, 'navy'), trace(accent_draw, 'accent')
slug = label.lower()
# Every file has its own clip-path id, so that two versions set inline into one page do not
# take each other's window: <slug>-window, -dark-window, -mono-window, and -small-... for each.
def window(variant):
    return f"{slug}-{'small-' if SMALL else ''}{variant + '-' if variant else ''}window"
def svg(navyc, bronzec, disc=False, variant=''):
    p = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" role="img" aria-label="{label}">']
    if disc: p.append('<circle cx="120" cy="120" r="117" fill="#FAF9F4"/>')
    p += [f'<clipPath id="{window(variant)}"><circle cx="120" cy="120" r="{WIN:g}"/></clipPath>', f'<g clip-path="url(#{window(variant)})">']
    print_bronze = variant != 'mono' or not os.environ.get('CLEAN_MONO_CUTOUT')
    if hermogen:
        if print_bronze:
            p.append(bronze_svg.replace('#000000', bronzec))
        p.append(navy_svg.replace('#000000', navyc))
    else:
        p += [f'<path fill="{bronzec}" fill-rule="evenodd" {T} d="{" ".join(ap)}"/>'] if ap and print_bronze else []
        p += [f'<path fill="{navyc}" fill-rule="evenodd" {T} d="{" ".join(np_)}"/>']
    for arc in filter(None, os.environ.get('CLEAN_ARCS', '').split(',')):
        a0, a1 = (np.radians(float(v)) for v in arc.split(':')); R = 96.2
        p.append(f'<path fill="none" stroke="{navyc}" stroke-width="1.6" stroke-linecap="round" d="M{120+R*np.cos(a0):.2f} {120+R*np.sin(a0):.2f}A{R} {R} 0 0 1 {120+R*np.cos(a1):.2f} {120+R*np.sin(a1):.2f}"/>')
    p += ['</g>',
          f'<circle cx="120" cy="120" r="112" fill="none" stroke="{bronzec}" stroke-width="10"/>', '</svg>']
    return '\n'.join(p)
BASE = 'mark-small' if SMALL else 'mark'
VARIANTS = ((BASE, ''), (BASE + '-on-dark', 'dark'), (BASE + '-mono', 'mono'))
for name, s in ((BASE, svg('#0E2A4D', '#BC8A45')), (BASE + '-on-dark', svg('#0E2A4D', '#BC8A45', True, 'dark')), (BASE + '-mono', svg('#0E2A4D', '#0E2A4D', variant='mono'))):
    open(f'{out}/{name}.svg', 'w').write(s)
svgo = [os.environ['SVGO']] if 'SVGO' in os.environ else ['npx', '--yes', 'svgo@4']
subprocess.run([*svgo, '--multipass', '-p', '2', *[f'{out}/{n}.svg' for n in (BASE, BASE + '-on-dark', BASE + '-mono')]], check=True, stdout=subprocess.DEVNULL)
for name, variant in VARIANTS:
    p = f'{out}/{name}.svg'; s = open(p).read()
    s = s.replace('<svg xmlns="http://www.w3.org/2000/svg"', '<svg xmlns="http://www.w3.org/2000/svg" role="img"', 1) if 'role=' not in s else s
    s = re.sub(r'id="a"', f'id="{window(variant)}"', s); s = s.replace('url(#a)', f'url(#{window(variant)})')
    open(p, 'w').write(s)
if not hermogen:
    nodes = sum(len(re.findall(r'[clm]', p)) for p in np_+ap)
    print(f'{nodes} curve segments', end=', ')
print(f'{os.path.getsize(f"{out}/{BASE}.svg")} bytes')

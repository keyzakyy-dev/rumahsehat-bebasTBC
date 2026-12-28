"""Membangun tiga konsep logo (hitam-putih) sebagai SVG murni path. Butuh fonttools + brotli."""
import math, os
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
HERE = os.path.dirname(os.path.abspath(__file__))
FONT = os.path.join(HERE, '../../Web/node_modules/@fontsource/grandstander/files/grandstander-latin-%d-normal.woff2')
n = lambda v: f'{v:.2f}'.rstrip('0').rstrip('.')

def rpoly(pts, radii):
    """Poligon dengan sudut membulat memakai busur lingkaran."""
    d = ''
    for i, (x, y) in enumerate(pts):
        (ax, ay), (bx, by) = pts[i - 1], pts[(i + 1) % len(pts)]
        r = radii[i]
        ua = (ax - x, ay - y); ub = (bx - x, by - y); la = math.hypot(*ua); lb = math.hypot(*ub)
        ua = (ua[0] / la, ua[1] / la); ub = (ub[0] / lb, ub[1] / lb)
        th = math.acos(ua[0] * ub[0] + ua[1] * ub[1]); t = r / math.tan(th / 2)
        p = (x + ua[0] * t, y + ua[1] * t); q = (x + ub[0] * t, y + ub[1] * t)
        sweep = 1 if ua[0] * ub[1] - ua[1] * ub[0] < 0 else 0
        d += f"{'M' if i == 0 else 'L'}{n(p[0])} {n(p[1])}A{r} {r} 0 0 {sweep} {n(q[0])} {n(q[1])}"
    return d + 'Z'

HOUSE = rpoly([(128, 6), (254, 116), (240, 138), (226, 138), (226, 248), (30, 248), (30, 138), (16, 138), (2, 116)], [18, 11, 8, 5, 30, 30, 5, 8, 11])

def lungs():
    # paru-paru sebagai ruang kosong: batang napas turun dari puncak atap lalu bercabang ke dua "kamar"
    L = ('M118.5 66A9.500 9.500 0 0 1 137.500 66V108C137.500 112 139 115 142.500 117L150 121.330C151 108 158 100 168 101C190 104 206 146 208 190'
         'C209 209 197 219 182 215L162 209.640C153 207 148 201 148 192V141.700L133 133C130 131.300 126 131.300 123 133L108 141.700V192'
         'C108 201 103 207 94 209.640L74 215C59 219 47 209 48 190C50 146 66 104 88 101C98 100 105 108 106 121.330L113.500 117C117 115 118.500 112 118.500 108Z')
    return L

A = f'<path fill="#000" fill-rule="evenodd" d="{HOUSE}{lungs()}"/>'

MASK_OUT = 'M66 146C104 132 152 132 190 146V176C190 204 158 220 128 220S66 204 66 176Z'
B = (f'<path fill="#000" fill-rule="evenodd" d="{HOUSE}'
     'M79 118A13 13 0 1 0 105 118A13 13 0 1 0 79 118ZM151 118A13 13 0 1 0 177 118A13 13 0 1 0 151 118Z'
     'M68 152C106 140 150 140 188 152L212 145.570A4 4 0 0 1 217 149.400V156A4 4 0 0 1 214 159.900L190 166.300V184.700L214 191.100A4 4 0 0 1 217 195V201.600A4 4 0 0 1 212 205.430L184 197.930C172 214 150 224 128 224S84 214 72 197.930L44 205.430A4 4 0 0 1 39 201.600V195A4 4 0 0 1 42 191.100L66 184.700V166.300L42 159.900A4 4 0 0 1 39 156V149.400A4 4 0 0 1 44 145.570Z"/>'
     '<path fill="#000" d="M97.500 167H158.500A5.500 5.500 0 0 1 158.500 178H97.500A5.500 5.500 0 0 1 97.500 167ZM101.500 190H154.500A5.500 5.500 0 0 1 154.500 201H101.500A5.500 5.500 0 0 1 101.500 190Z"/>')

C_ = ('<path transform="translate(-11 1)" fill="#000" fill-rule="evenodd" d="M34 42A24 24 0 0 1 58 18H138C184 18 216 48 216 90C216 118 202 140 180 152C186 176 200 190 226 192A22 22 0 0 1 226 236C176 236 146 208 138 162H86V214A26 26 0 0 1 34 214Z'
      + rpoly([(125, 48), (166, 82), (166, 124), (84, 124), (84, 82)], [7, 7, 9, 9, 7]) + '"/>')

def svg(body, w=256, h=256):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {n(w)} {n(h)}">{body}</svg>\n'

def text(s, size, x, y, wght=800, track=0.0):
    f = TTFont(FONT % wght); gs = f.getGlyphSet(); cm = f.getBestCmap(); k = size / f['head'].unitsPerEm
    d = ''
    for ch in s:
        g = cm[ord(ch)]; pen = SVGPathPen(gs, ntos=n); gs[g].draw(TransformPen(pen, (k, 0, 0, -k, x, y))); d += pen.getCommands()
        x += gs[g].width * k + track * size
    return d, x - track * size

def lockup(sym):
    d1, x1 = text('Rumah Sehat', 104, 292, 128, 800, -0.005)
    size2 = 104
    while True:
        d2, x2 = text('Bebas TBC', size2, 292, 214, 700, 0.02)
        if x2 <= x1: break
        size2 -= 1
        if size2 <= 62: d2, x2 = text('Bebas TBC', 62, 292, 210, 700, 0.03); break
    return svg(sym + f'<path fill="#000" d="{d1}"/><path fill="#000" d="{d2}"/>', max(x1, x2) + 6)

if __name__ == '__main__':
    for k, s in (('a', A), ('b', B), ('c', C_)):
        open(f'{HERE}/{k}-simbol.svg', 'w').write(svg(s)); open(f'{HERE}/{k}-lockup.svg', 'w').write(lockup(s))

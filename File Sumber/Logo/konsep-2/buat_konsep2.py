"""Konsep logo putaran 2: tema web (hijau, navy, Outfit) + setengah roda gerigi dari lambang ITG."""
import math, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '../konsep')); sys.dont_write_bytecode = True
import buat_konsep as K
from buat_konsep import rpoly, n
K.FONT = os.path.join(HERE, '../../Web/node_modules/@fontsource/outfit/files/outfit-latin-%d-normal.woff2')
GREEN, NAVY, ITG = '#00C763', '#00172F', '#252A90'

def P_(cx, cy, r, a): return cx + r * math.cos(math.radians(a)), cy - r * math.sin(math.radians(a))

def gear_arc(cx, cy, ro, ri, teeth=7, step=24, half=6.6, a0=180, a1=0):
    """Tepi luar gerigi dari kiri (180) ke kanan (0); gigi persegi seperti lambang ITG."""
    d = f'M{n(P_(cx, cy, ri, a0)[0])} {n(P_(cx, cy, ri, a0)[1])}'
    for k in range(teeth):
        c = 90 + step * (teeth - 1) / 2 - k * step
        w = half * ri / ro
        p = [P_(cx, cy, ri, c + half), P_(cx, cy, ro, c + w * 1.04), P_(cx, cy, ro, c - w * 1.04), P_(cx, cy, ri, c - half)]
        d += f'A{ri} {ri} 0 0 1 {n(p[0][0])} {n(p[0][1])}L{n(p[1][0])} {n(p[1][1])}A{ro} {ro} 0 0 1 {n(p[2][0])} {n(p[2][1])}L{n(p[3][0])} {n(p[3][1])}'
    q = P_(cx, cy, ri, a1)
    return d + f'A{ri} {ri} 0 0 1 {n(q[0])} {n(q[1])}'

def lungs(tx, ty, k):
    L = K.lungs(); import re
    out, i = '', 0
    # hanya skala seragam: aman untuk busur
    for cmd, args in re.findall(r'([MLHVCAZ])([^MLHVCAZ]*)', L):
        v = [float(x) for x in re.findall(r'-?\d+\.?\d*', args)]
        if cmd in 'MLC': v = [round(a * k + (tx if j % 2 == 0 else ty), 2) for j, a in enumerate(v)]
        elif cmd == 'H': v = [round(v[0] * k + tx, 2)]
        elif cmd == 'V': v = [round(v[0] * k + ty, 2)]
        elif cmd == 'A': v = [round(v[0] * k, 2), round(v[1] * k, 2), 0, int(v[3]), int(v[4]), round(v[5] * k + tx, 2), round(v[6] * k + ty, 2)]
        out += cmd + ' '.join(n(float(a)) for a in v)
    return out

# A. Matahari gerigi terbit di balik rumah yang bernapas
R = 41
t = math.tan(math.radians(R))
CY = 142
def roof_x(y, apex): return (y - apex) / t
ex = roof_x(CY, 47)
gearA = gear_arc(128, CY, 132, 109) + f'L{n(128 + ex)} {CY}L128 47L{n(128 - ex)} {CY}Z'
houseA = rpoly([(128, 60), (240, 60 + 112 * t), (228, 60 + 112 * t + 20), (214, 60 + 112 * t + 20), (214, 252), (42, 252), (42, 60 + 112 * t + 20), (28, 60 + 112 * t + 20), (16, 60 + 112 * t)], [16, 9, 7, 4, 26, 26, 4, 7, 9])
def A(c1=ITG, c2=GREEN):
    return f'<path fill="{c1}" d="{gearA}"/><path fill="{c2}" fill-rule="evenodd" d="{houseA}{lungs(128 - 128 * .83, 47.5, .83)}"/>'

# B. Kubah gerigi menjadi atap rumah
domeB = gear_arc(128, 132, 124, 102) + 'Z'
def B(c1=ITG, c2=GREEN):
    body = 'M26 140H230V218A30 30 0 0 1 200 248H56A30 30 0 0 1 26 218Z'
    door = 'M100 248V186A28 28 0 0 1 156 186V248Z'
    win = 'M103 92A25 25 0 0 1 153 92A25 25 0 0 1 103 92Z'  # jendela bulat; palang dihindari agar tidak terbaca sebagai rumah ibadah
    return f'<path fill="{c1}" fill-rule="evenodd" d="{domeB}{win}"/><path fill="{c2}" fill-rule="evenodd" d="{body}{door}"/>'

# C. Evolusi logo sekarang: garis rumah + embusan angin + matahari gerigi
def C(c1=ITG, c2=GREEN, c3=NAVY):
    ex2 = (142 - 40) / t
    g = gear_arc(128, 142, 132, 109) + f'L{n(128 + ex2 - 0)} 142L128 {n(142 - ex2 * t)}L{n(128 - ex2)} 142Z'
    s = f'fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="21"'
    return (f'<path fill="{c1}" d="{gearA}"/>'
            f'<path {s} stroke="{c3}" d="M24 163L128 72L232 163M208 174V216A24 24 0 0 1 184 240H84"/>'
            f'<path {s} stroke="{c2}" d="M28 194C62 194 70 162 104 162S140 172 160 168"/>'
            f'<path {s} stroke="{c2}" d="M52 226C80 226 88 202 114 202S144 210 160 207"/>')

def word(x, base, k, c1=NAVY, c2=GREEN, c3=None):
    a, x1 = K.text('Rumah ', 104 * k, x, base, 700, -.022); b, x2 = K.text('Sehat', 104 * k, x1 - .022 * 104 * k, base, 700, -.022)
    c, _ = K.text('BEBAS TBC', 47 * k, x + 2 * k, base + 73 * k, 600, .2)
    return f'<path fill="{c1}" d="{a}"/><path fill="{c2}" d="{b}"/><path fill="{c3 or c1}" d="{c}"/>', x2

def lock(sym, x, y, h, **w):
    k = h / 256; t_, e = word(x + 292 * k, y + 132 * k, k, **w)
    return f'<g transform="translate({n(x)} {n(y)}) scale({k:.4f})">{sym}</g>{t_}'

def lab(s, x, y, size=20, c='#535862', w=500): return f'<path fill="{c}" d="{K.text(s, size, x, y, w)[0]}"/>'

def sheet():
    W, H = 1650, 1120; b = f'<rect width="{W}" height="{H}" fill="#fff"/>'
    items = [('A', 'Matahari Gerigi', A, 'Gerigi ITG terbit seperti matahari', 'di balik rumah yang bernapas.'),
             ('B', 'Kubah Gerigi', B, 'Gerigi ITG menjadi atap yang', 'melindungi rumah.'),
             ('C', 'Evolusi', C, 'Logo sekarang ditebalkan, titiknya', 'berganti matahari gerigi.')]
    for i, (k, nm, f, l1, l2) in enumerate(items):
        x = 550 * i
        if i: b += f'<path d="M{x} 40V1080" stroke="#EAECF0" stroke-width="2"/>'
        b += f'<g transform="translate({x + 155} 50) scale(.94)">{f()}</g>'
        b += lab(f'{k}  {nm}', x + 50, 370, 34, NAVY, 700) + lab(l1, x + 50, 404) + lab(l2, x + 50, 430)
        b += f'<rect x="{x + 40}" y="465" width="470" height="110" rx="16" fill="#fff" stroke="#EAECF0" stroke-width="2"/>' + lock(f(), x + 66, 485, 70)
        b += f'<rect x="{x + 40}" y="597" width="470" height="130" rx="18" fill="#CF9257" stroke="#3B2314" stroke-width="5"/><rect x="{x + 54}" y="611" width="442" height="98" rx="12" fill="#FFF4D9" stroke="#3B2314" stroke-width="4"/>' + lock(f(), x + 72, 624, 72)
        wh = f(*(['#fff'] * (3 if f is C else 2)))
        b += f'<rect x="{x + 40}" y="752" width="470" height="110" rx="16" fill="{NAVY}"/>' + lock(wh, x + 66, 772, 70, c1='#fff', c2='#01EA75')
        for j, q in enumerate((96, 48, 32, 16)):
            b += f'<svg x="{x + 50 + (0, 116, 182, 232)[j]}" y="{895 + (96 - q) / 2}" width="{q}" height="{q}" viewBox="0 0 256 256">{f()}</svg>'
        blk = f(*(['#000'] * (3 if f is C else 2)))
        b += f'<svg x="{x + 330}" y="905" width="76" height="76" viewBox="0 0 256 256">{blk}</svg><rect x="{x + 425}" y="900" width="86" height="86" rx="20" fill="{NAVY}"/><svg x="{x + 440}" y="914" width="56" height="56" viewBox="0 0 256 256">{wh}</svg>'
        b += lab('96', x + 90, 1012, 15) + lab('48', x + 181, 1012, 15) + lab('32', x + 239, 1012, 15) + lab('16', x + 282, 1012, 15) + lab('1 warna', x + 338, 1012, 15) + lab('ikon', x + 455, 1012, 15)
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H - 70}" width="{W}" height="{H - 70}">{b}</svg>'

if __name__ == '__main__':
    for k, f in (('a', A), ('b', B), ('c', C)): open(f'{HERE}/{k}-simbol.svg', 'w').write(K.svg(f()))
    open(f'{HERE}/konsep-2.svg', 'w').write(sheet())

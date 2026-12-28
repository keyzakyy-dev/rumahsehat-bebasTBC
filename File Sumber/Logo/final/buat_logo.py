"""Logo final "Matahari Gerigi" - Rumah Sehat Bebas TBC. Semua berkas SVG di folder ini dibuat dari sini."""
import math, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.dont_write_bytecode = True
sys.path.insert(0, os.path.join(HERE, '../konsep-2'))
import buat_konsep2 as Q
from buat_konsep2 import K, gear_arc, lungs, rpoly, n
GREEN, NAVY, ITG, MINT = '#00C763', '#00172F', '#252A90', '#01EA75'
t = math.tan(math.radians(41))

# --- simbol utama ---
CY, AP = 138, 46
ex = (CY - AP) / t
GEAR = gear_arc(128, CY, 129, 106, step=24, half=6.8) + f'L{n(128 + ex)} {CY}L128 {AP}L{n(128 - ex)} {CY}Z'
e = 59 + 110 * t
HOUSE = rpoly([(128, 59), (238, e), (226, e + 20), (213, e + 20), (213, 251), (43, 251), (43, e + 20), (30, e + 20), (18, e)], [16, 9, 7, 4, 26, 26, 4, 7, 9]) + lungs(128 - 128 * .83, 47, .83)

# --- versi kecil (16-24 px): 5 gigi, celah lebih lebar, paru lebih sederhana ---
CYs, APs = 130, 50
exs = (CYs - APs) / t
GEAR_S = gear_arc(128, CYs, 128, 96, teeth=5, step=34, half=10.5) + f'L{n(128 + exs)} {CYs}L128 {APs}L{n(128 - exs)} {CYs}Z'
es = 70 + 116 * t
HOUSE_S = (rpoly([(128, 70), (244, es), (224, es + 22), (224, 256), (32, 256), (32, es + 22), (12, es)], [14, 10, 5, 24, 24, 5, 10])
           + 'M112 112H144V144H152C176 144 192 172 192 200V224H144V168H112V224H64V200C64 172 80 144 104 144H112Z')

def sym(c1=ITG, c2=GREEN, small=False):
    g, h = (GEAR_S, HOUSE_S) if small else (GEAR, HOUSE)
    return f'<path fill="{c1}" d="{g}"/><path fill="{c2}" fill-rule="evenodd" d="{h}"/>'
def doc(body, w, h, title='Rumah Sehat Bebas TBC'):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {n(w)} {n(h)}" role="img"><title>{title}</title>{body}</svg>\n'
def horizontal(c1, c2, t1, t2, t3):
    w, x2 = Q.word(290, 134, 1, c1=t1, c2=t2, c3=t3); return doc(sym(c1, c2) + w, x2 + 4, 256)
def stacked(c1, c2, t1, t2, t3):
    _, x2 = Q.word(0, 0, 1); a, _ = Q.word((x2 and 0), 372, 1, c1=t1, c2=t2, c3=t3)
    c, cx = K.text('BEBAS TBC', 47, 0, 0, 600, .2)
    r, rx = K.text('Rumah ', 104, 0, 372, 700, -.022); s, sx = K.text('Sehat', 104, rx - .022 * 104, 372, 700, -.022)
    b, bx = K.text('BEBAS TBC', 47, (sx - cx) / 2, 445, 600, .2)
    return doc(f'<g transform="translate({n(sx / 2 - 128)} 0)">{sym(c1, c2)}</g><path fill="{t1}" d="{r}"/><path fill="{t2}" d="{s}"/><path fill="{t3}" d="{b}"/>', sx, 456)

SCHEMES = {'warna': (ITG, GREEN, NAVY, GREEN, NAVY), 'gelap': ('#FFFFFF', MINT, '#FFFFFF', MINT, '#FFFFFF'), 'putih': ('#FFFFFF',) * 5, 'hitam': ('#000000',) * 5}
def icon(size=256, r=58, k=.7, small=False):
    o = (256 - 256 * k) / 2
    return doc(f'<rect width="256" height="256" rx="{r}" fill="#FFFFFF"/><g transform="translate({n(o)} {n(o - 1)}) scale({k})">{sym(small=small)}</g>', 256, 256)

if __name__ == '__main__':
    w = lambda f, s: open(os.path.join(HERE, f), 'w').write(s)
    for nm, c in SCHEMES.items():
        w(f'simbol-{nm}.svg', doc(sym(c[0], c[1]), 256, 256)); w(f'mendatar-{nm}.svg', horizontal(*c)); w(f'bertumpuk-{nm}.svg', stacked(*c))
    w('simbol-kecil.svg', doc(sym(small=True), 256, 256)); w('ikon-aplikasi.svg', icon()); w('ikon-maskable.svg', icon(r=0, k=.6))

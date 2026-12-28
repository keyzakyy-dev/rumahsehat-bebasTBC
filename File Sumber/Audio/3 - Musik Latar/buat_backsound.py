"""
Musik latar orisinal Tur 3D "Rumah Sehat Bebas TBC".
Seluruh bunyi disintesis dari kode ini (tanpa sampel), jadi bebas hak cipta.
Laras: pelog degung (dibulatkan ke F-E-C-B-A). Instrumen: kacapi, suling, bas, dan bantalan lembut.
Butuh: python3 + numpy + ffmpeg.   Jalankan: python3 buat_backsound.py
"""
import os, re, subprocess
import numpy as np

SR = 44100
BPM = 74
BEAT = 60 / BPM
BARS = 16
L = int(round(BARS * 4 * BEAT * SR))
LEN = L / SR
HERE = os.path.dirname(os.path.abspath(__file__))
rng = np.random.default_rng(17)
NOTE = {'F': 5, 'A': 9, 'B': 11, 'C': 0, 'E': 4}


def hz(n):
    return 440 * 2 ** ((NOTE[n[0]] + 12 * (int(n[1]) + 1) - 69) / 12)


def track():
    return np.zeros((2, L))


def put(tr, sig, t, gain=1.0, pan=0.0):
    """Ekor nada yang melewati akhir lagu dilipat ke awal, sehingga pengulangan tidak terdengar."""
    i = (int(t * SR) + np.arange(len(sig))) % L
    a = (pan + 1) * np.pi / 4
    np.add.at(tr[0], i, sig * gain * np.cos(a))
    np.add.at(tr[1], i, sig * gain * np.sin(a))


def kacapi(f, dur=3.2, bright=1.0):
    t = np.arange(int(dur * SR)) / SR
    y = np.zeros_like(t)
    for k in range(1, 15):
        fk = f * k * np.sqrt(1 + 0.00022 * k * k)
        if fk > 9000:
            break
        amp = np.sin(np.pi * k * 0.19) / k ** (1.35 / bright)
        y += amp * np.exp(-t * (1.15 + 0.32 * k + f / 900)) * np.sin(2 * np.pi * fk * t + rng.uniform(0, 0.4))
    y *= 1 - np.exp(-t / 0.0022)
    y[-2000:] *= np.linspace(1, 0, 2000)
    return y


def suling(f, dur, glide=None):
    n = int((dur + 0.35) * SR)
    t = np.arange(n) / SR
    vib = 0.0055 * np.clip((t - 0.35) / 0.5, 0, 1) * np.sin(2 * np.pi * 5.1 * t)
    f0 = np.full(n, f)
    if glide:
        f0 = glide + (f - glide) * np.clip(t / 0.11, 0, 1) ** 0.6
    ph = 2 * np.pi * np.cumsum(f0 * (1 + vib)) / SR
    env = np.clip(t / 0.13, 0, 1) ** 1.3 * np.clip((dur + 0.35 - t) / 0.4, 0, 1) ** 1.4
    return (np.sin(ph) + 0.16 * np.sin(2 * ph) + 0.05 * np.sin(3 * ph)) * env


def pad(f, dur):
    n = int((dur + 2.4) * SR)
    t = np.arange(n) / SR
    y = sum(np.sin(2 * np.pi * f * d * t + p) + 0.22 * np.sin(4 * np.pi * f * d * t + p) for d, p in ((0.9985, 0), (1.0016, 1.7), (1, 3.1)))
    return y * np.sin(np.pi * np.clip(t / (dur + 2.4), 0, 1)) ** 1.1


# dua birama per akor
CHORDS = [
    ('F2', ['F3', 'A3', 'C4', 'E4', 'A4', 'C5']),
    ('A2', ['A3', 'C4', 'E4', 'A4', 'C5', 'E5']),
    ('C3', ['C4', 'E4', 'B4', 'C5', 'E5', 'B4']),
    ('F2', ['F3', 'C4', 'E4', 'A4', 'C5', 'E5']),
    ('A2', ['A3', 'E4', 'A4', 'B4', 'C5', 'E5']),
    ('E2', ['E3', 'B3', 'E4', 'A4', 'B4', 'E5']),
    ('F2', ['F3', 'A3', 'E4', 'A4', 'C5', 'F5']),
    ('C3', ['C4', 'E4', 'A4', 'B4', 'C5', 'E5']),
]
PATTERNS = [
    [0, None, 2, 3, None, 4, 3, None, 1, None, 3, 2, 5, None, 4, None],
    [0, 2, None, 4, None, 3, 2, None, 1, None, 4, None, 3, None, 2, None],
]
MELODY = [  # (birama, ketuk, nada, lama ketuk, luncur dari)
    (4, 0, 'C5', 1.5, None), (4, 1.5, 'E5', 2.5, 'C5'), (5, 1, 'C5', 1, None), (5, 2, 'B4', 2, None),
    (6, 0, 'A4', 3, 'B4'), (7, 0, 'C5', 1, None), (7, 1, 'B4', 1, None), (7, 2, 'A4', 2, None),
    (12, 0, 'A4', 1, None), (12, 1, 'C5', 1, None), (12, 2, 'E5', 2.5, 'C5'), (13, 1, 'F5', 1, 'E5'),
    (13, 2, 'E5', 2, None), (14, 0, 'C5', 1.5, None), (14, 1.5, 'B4', 1.5, None), (15, 0, 'C5', 3, 'B4'),
]

pluck, flute, low, soft = track(), track(), track(), track()
for c, (root, notes) in enumerate(CHORDS):
    t0 = c * 8 * BEAT
    for s, idx in enumerate(PATTERNS[c % 2]):
        if idx is None:
            continue
        accent = 1.0 if s % 8 == 0 else 0.72 if s % 2 == 0 else 0.55
        put(pluck, kacapi(hz(notes[idx]), bright=0.9 + 0.12 * accent),
            t0 + s * BEAT / 2 + rng.normal(0, 0.007), accent * rng.uniform(0.86, 1.08), rng.uniform(-0.38, 0.38))
    for b, g in ((0, 1.0), (4, 0.7)):
        f = hz(root)
        t = np.arange(int(3.0 * SR)) / SR
        put(low, (np.sin(2 * np.pi * f * t) + 0.35 * np.sin(4 * np.pi * f * t)) * np.exp(-t * 1.1) * (1 - np.exp(-t / 0.012)) * np.clip((3 - t) / 0.3, 0, 1), t0 + b * BEAT, g)
    for i, nn in enumerate(notes[1:4]):
        put(soft, pad(hz(nn), 8 * BEAT), t0 - 1.0, 1.0, (-0.5, 0.0, 0.5)[i])
for bar, beat, nn, dur, gl in MELODY:
    put(flute, suling(hz(nn), dur * BEAT, hz(gl) if gl else None), (bar * 4 + beat) * BEAT, 1.0, 0.12)


def norm(tr, db):
    return tr * 10 ** (db / 20) / np.sqrt((tr ** 2).mean())


def reverb(tr, secs, damp):
    n = int(secs * SR)
    t = np.arange(n) / SR
    out = []
    for ch in tr:
        ir = rng.normal(size=n) * np.exp(-t * 6.9 / secs) * np.clip(t / 0.012, 0, 1)
        H = np.fft.rfft(ir, L)
        H *= 1 / (1 + (np.fft.rfftfreq(L, 1 / SR) / damp) ** 2)
        out.append(np.fft.irfft(np.fft.rfft(ch) * H / np.sqrt((np.abs(H) ** 2).mean()), L))  # sirkular = mulus
    return np.array(out)


dry = norm(pluck, -20) + norm(low, -27) + norm(soft, -31) + norm(flute, -28)
send = norm(pluck, -22) + norm(flute, -23)
mix = dry + norm(reverb(send, 2.3, 3200), -28)
# sisakan ruang untuk suara manusia dan buang gemuruh
fr = np.fft.rfftfreq(L, 1 / SR)
eq = (1 - 0.34 * np.exp(-(np.log2(np.maximum(fr, 1) / 2200) ** 2) / 0.9)) / (1 + (55 / np.maximum(fr, 1)) ** 4)
eq /= 1 + (fr / 9000) ** 4
mix = np.array([np.fft.irfft(np.fft.rfft(c) * eq, L) for c in mix])
mix = np.tanh(mix / np.abs(mix).max() * 1.15)
mix *= 0.7 / np.abs(mix).max()

PAD = int(0.25 * SR)  # bantalan di kedua ujung: titik ulang ada di dalam berkas, aman dari jeda MP3
full = np.concatenate([mix[:, -PAD:], mix, mix[:, :PAD]], axis=1).T.astype(np.float32)
wav, mp3 = os.path.join(HERE, 'bgm_tur_rumah.wav'), os.path.join(HERE, 'bgm_tur_rumah.mp3')
src = ['-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-']
log = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', *src, '-af', 'ebur128', '-f', 'null', '-'], input=full.tobytes(), capture_output=True).stderr.decode()
gain = -20 - float(re.search(r'I:\s+(-?[\d.]+)', log[log.rfind('Summary'):])[1])
full = np.clip(full * 10 ** (gain / 20), -0.98, 0.98)
subprocess.run(['ffmpeg', '-y', '-v', 'error', *src, '-c:a', 'pcm_s16le', wav], input=full.astype(np.float32).tobytes(), check=True)
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', wav, '-c:a', 'libmp3lame', '-b:a', '96k', mp3], check=True)
print(f'panjang ulangan {LEN:.4f} dtk, gain {gain:+.1f} dB, puncak {20*np.log10(np.abs(full).max()):.1f} dB')
j = np.abs(np.diff(np.r_[mix[0, -200:], mix[0, :200]]))
print(f'lompatan di titik ulang {j[199]:.5f} vs rata-rata sekitar {j.mean():.5f}')

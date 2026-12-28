"""Pustaka efek suara orisinal untuk video edukasi, disintesis dari kode (tanpa sampel). Butuh numpy + ffmpeg."""
import os, subprocess
import numpy as np
SR = 48000
rng = np.random.default_rng(5)
out = np.zeros(SR * 60)

def T(d): return np.arange(int(d * SR)) / SR
def add(frame, y, g=1.0):
    i = int(frame / 30 * SR); n = min(len(y), len(out) - i)
    if n > 0: out[i:i + n] += y[:n] * g
def noise(d, lo, hi):
    n = int(d * SR); X = np.fft.rfft(rng.normal(size=n)); f = np.fft.rfftfreq(n, 1 / SR)
    X *= 1 / (1 + (lo / np.maximum(f, 1)) ** 4) / (1 + (f / hi) ** 4)
    y = np.fft.irfft(X, n); return y / np.abs(y).max()
def pop(f0=520, d=.13):
    t = T(d); f = f0 * (1 + 1.1 * t / d)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 30) * np.minimum(1, t / .003)
def clack():
    t = T(.22)
    return (sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * k) for f, a, k in ((240, 1, 26), (610, .6, 42), (1130, .35, 70))) + noise(.22, 900, 5000) * np.exp(-t * 120) * .5) * .7
def thud():
    t = T(.35); return np.sin(2 * np.pi * (70 + 90 * np.exp(-t * 30)) * t) * np.exp(-t * 13) + noise(.35, 300, 2500) * np.exp(-t * 60) * .45
def whoosh(d=.7, lo=250, hi=2600):
    t = T(d); return noise(d, lo, hi) * np.sin(np.pi * t / d) ** 2
def chime(base=880, n=5, gap=.07):
    y = np.zeros(int((n * gap + 1.1) * SR))
    for k, r in enumerate((1, 1.25, 1.5, 2, 2.5, 3)[:n]):
        t = T(1.0); i = int(k * gap * SR)
        y[i:i + len(t)] += (np.sin(2 * np.pi * base * r * t) + .3 * np.sin(4 * np.pi * base * r * t)) * np.exp(-t * 5.5) * np.minimum(1, t / .004) * .45
    return y
def creak():
    t = T(.5); f = 330 + 120 * np.sin(2 * np.pi * 3 * t) + 160 * t
    return np.sign(np.sin(2 * np.pi * np.cumsum(f / 6) / SR)) * np.sin(2 * np.pi * np.cumsum(f * 2) / SR) * np.sin(np.pi * t / .5) * .4

def save(name, seconds):
    y = out[:SR * seconds] * (.5 / np.abs(out).max())
    here = os.path.dirname(os.path.abspath(__file__))
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'pcm_s16le', os.path.join(here, name)], input=y.astype(np.float32).tobytes(), check=True)

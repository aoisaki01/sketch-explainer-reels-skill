import math
import pathlib
import random
import struct
import wave

SFX_DIR = pathlib.Path(__file__).resolve().parent.parent / "public" / "sfx"
SR = 44100


def write_wav(path: pathlib.Path, samples: list[float]) -> None:
    with wave.open(str(path), "w") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        frames = bytearray()
        for s in samples:
            v = max(-1.0, min(1.0, s))
            frames.extend(struct.pack("<h", int(v * 32767)))
        wf.writeframes(bytes(frames))


def make_scribble() -> list[float]:
    # Tactile felt-tip marker scribble across paper (~0.28s)
    dur = 0.28
    n = int(SR * dur)
    rng = random.Random(42)
    out = []
    lp = 0.0
    for i in range(n):
        t = i / SR
        env = math.sin(math.pi * (t / dur)) ** 0.6
        # Band-shaped gritty noise + subtle resonant sweep
        raw = rng.uniform(-1.0, 1.0)
        lp = lp * 0.65 + raw * 0.35
        hp = raw - lp
        mod = 0.6 + 0.4 * math.sin(2 * math.pi * 24 * t)
        tone = 0.12 * math.sin(2 * math.pi * (950 + 600 * (t / dur)) * t)
        out.append((hp * 0.45 * mod + tone) * env * 0.7)
    return out


def make_paper_flip() -> list[float]:
    # Crisp paper page-turn whoosh (~0.24s)
    dur = 0.24
    n = int(SR * dur)
    rng = random.Random(99)
    out = []
    lp = 0.0
    for i in range(n):
        t = i / SR
        p = t / dur
        env = (p ** 0.5) * ((1.0 - p) ** 1.3) * 2.8
        raw = rng.uniform(-1.0, 1.0)
        alpha = 0.15 + 0.55 * p
        lp = lp * (1.0 - alpha) + raw * alpha
        snap = 0.35 * math.exp(-((t - 0.12) ** 2) / 0.00018) * math.sin(2 * math.pi * 420 * t)
        out.append((lp * 0.55 + snap) * min(1.0, env) * 0.8)
    return out


def make_tick() -> list[float]:
    # Crisp wooden/mechanical counter tick (~0.05s)
    dur = 0.05
    n = int(SR * dur)
    out = []
    for i in range(n):
        t = i / SR
        env = math.exp(-t * 95.0)
        val = (
            0.65 * math.sin(2 * math.pi * 1650 * t)
            + 0.35 * math.sin(2 * math.pi * 2900 * t)
        ) * env * 0.75
        out.append(val)
    return out


def main() -> None:
    SFX_DIR.mkdir(parents=True, exist_ok=True)
    write_wav(SFX_DIR / "scribble.wav", make_scribble())
    write_wav(SFX_DIR / "paper_flip.wav", make_paper_flip())
    write_wav(SFX_DIR / "tick.wav", make_tick())
    print("Synthesized 2D Foley SFX: scribble.wav, paper_flip.wav, tick.wav")


if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""
Reusable 1-call Gemini 3.8 Flash TTS + Whisper exact word-level subtitle sync script.
Requires: GEMINI_API_KEY env var, ffmpeg/ffprobe on PATH, and `pip install openai-whisper`.
"""

import base64
import difflib
import json
import os
import pathlib
import re
import subprocess
import urllib.error
import urllib.request
import whisper

ROOT = pathlib.Path(__file__).resolve().parent.parent
VOICE_DIR = ROOT / "voice"
AUDIO_OUT = ROOT / "public" / "audio" / "voiceover.mp3"

VOICE_NAME = os.environ.get("GEMINI_TTS_VOICE", "Puck")
TTS_MODELS = [
    "gemini-3.8-flash-tts",
    "gemini-3.1-flash-tts-preview",
    "gemini-3.8-flash-lite-tts",
    "gemini-2.5-flash-preview-tts",
]

# Customize SCENES for each new video topic (7 scenes, ~4 caption chunks each <= 34 chars/chunk)
SCENES = [
    {
        "id": "shelf_hook",
        "spoken": "Replace with Scene 1 hook narration.",
        "chunks": [
            ("Replace with Scene 1", ["Scene"]),
            ("hook narration.", ["hook"]),
        ],
    },
]


def build_acting_prompt(scenes: list[dict]) -> str:
    body = "\n\n".join(s["spoken"] for s in scenes)
    return (
        "ARAHAN AKTING VOICE-OVER (JANGAN BACA ARAHAN INI, DAN JANGAN MENAMBAH KALIMAT SENDIRI DI LUAR NASKAH):\n"
        "Kamu adalah edukator Indonesia pria yang INFORMATIF, RAPI, ENERGETIK, dan SANGAT EKSPRESIF "
        "(tanpa slang kasar, bukan nada robot).\n"
        "Aturan ketat:\n"
        "- BACAKAN PERSIS SEMUA KALIMAT PADA BAGIAN NASKAH DI BAWAH, TANPA IMPROVISASI ATAU KALIMAT TAMBAHAN!\n"
        "- Tempo bicara lincah, mengalir cepat, jeda napas pendek dan natural.\n"
        "- Mainkan kontras dinamika suara antar paragraf: penasaran/kaget ringan + tawa ramah -> halus menenangkan -> "
        "antusias tegas -> momen 'aha!' -> panduan 3 langkah bersemangat -> ceria optimis -> CTA hangat tersenyum.\n\n"
        "NASKAH YANG HARUS DIBACAKAN PERSIS:\n"
        f"{body}"
    )


def generate_full_tts(api_key: str, prompt: str) -> tuple[bytes, str]:
    payload = {
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            "speechConfig": {
                "voiceConfig": {"prebuiltVoiceConfig": {"voiceName": VOICE_NAME}}
            },
        },
    }
    data = json.dumps(payload).encode("utf-8")
    last_err = None
    for model in TTS_MODELS:
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={api_key}"
        req = urllib.request.Request(
            url, data=data, headers={"Content-Type": "application/json"}, method="POST"
        )
        try:
            print(f"Calling {model} (voice={VOICE_NAME})...")
            with urllib.request.urlopen(req, timeout=180) as resp:
                body = json.loads(resp.read().decode("utf-8"))
                part = body["candidates"][0]["content"]["parts"][0]["inlineData"]
                return base64.b64decode(part["data"]), model
        except urllib.error.HTTPError as e:
            last_err = f"{model} -> HTTP {e.code}: {e.read().decode('utf-8', errors='replace')[:300]}"
            print(f"  [Fallback] {last_err}")
        except Exception as e:
            last_err = f"{model} -> {e}"
            print(f"  [Fallback] {last_err}")
    raise RuntimeError(f"All Gemini TTS models failed: {last_err}")


def get_duration(path: pathlib.Path) -> float:
    out = subprocess.check_output(
        [
            "ffprobe", "-v", "error",
            "-show_entries", "format=duration",
            "-of", "default=noprint_wrappers=1:nokey=1",
            str(path),
        ],
        text=True,
    ).strip()
    return float(out)


def norm(w: str) -> str:
    return re.sub(r"[^a-z0-9]", "", w.lower())


def align_with_whisper(audio_path: pathlib.Path, scenes: list[dict], used_model: str) -> dict:
    total_dur = get_duration(audio_path)
    initial_prompt = " ".join(s["spoken"] for s in scenes)
    print("Running Whisper 'base' for exact acoustic word timestamps...")
    model = whisper.load_model("base")
    result = model.transcribe(
        str(audio_path),
        language="id",
        word_timestamps=True,
        initial_prompt=initial_prompt,
        condition_on_previous_text=True,
    )

    w_words = []
    for seg in result.get("segments", []):
        for w in seg.get("words", []):
            txt = w["word"].strip()
            if txt:
                w_words.append({
                    "word": txt,
                    "norm": norm(txt),
                    "start": float(w["start"]),
                    "end": float(w["end"]),
                })
    (VOICE_DIR / "whisper_words.json").write_text(
        json.dumps(w_words, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )

    target_words = []
    for s_idx, sc in enumerate(scenes):
        for c_idx, (c_text, highlights) in enumerate(sc["chunks"]):
            hl_set = set(highlights)
            for w_idx, tok in enumerate(c_text.split()):
                target_words.append({
                    "s_idx": s_idx,
                    "c_idx": c_idx,
                    "w_idx": w_idx,
                    "text": tok,
                    "norm": norm(tok),
                    "highlight": tok in hl_set,
                    "start": None,
                    "end": None,
                })

    sm = difflib.SequenceMatcher(
        None, [t["norm"] for t in target_words], [w["norm"] for w in w_words], autojunk=False
    )
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == "equal":
            for k in range(i2 - i1):
                target_words[i1 + k]["start"] = w_words[j1 + k]["start"]
                target_words[i1 + k]["end"] = w_words[j1 + k]["end"]
        elif tag == "replace" and (i2 - i1) > 0 and (j2 - j1) > 0:
            s0, s1 = w_words[j1]["start"], w_words[j2 - 1]["end"]
            n = i2 - i1
            for k in range(n):
                target_words[i1 + k]["start"] = s0 + (s1 - s0) * (k / n)
                target_words[i1 + k]["end"] = s0 + (s1 - s0) * ((k + 1) / n)

    n_t = len(target_words)
    for i in range(n_t):
        if target_words[i]["start"] is None:
            prev_i = i - 1
            while prev_i >= 0 and target_words[prev_i]["end"] is None:
                prev_i -= 1
            next_i = i + 1
            while next_i < n_t and target_words[next_i]["start"] is None:
                next_i += 1
            t0 = target_words[prev_i]["end"] if prev_i >= 0 else 0.0
            t1 = target_words[next_i]["start"] if next_i < n_t else total_dur - 0.35
            gap_n = max(1, next_i - prev_i - 1)
            pos = i - prev_i - 1
            target_words[i]["start"] = t0 + (t1 - t0) * (pos / gap_n)
            target_words[i]["end"] = t0 + (t1 - t0) * ((pos + 1) / gap_n)

    scene_raw_spans = []
    for s_idx in range(len(scenes)):
        sw = [t for t in target_words if t["s_idx"] == s_idx]
        scene_raw_spans.append((sw[0]["start"], sw[-1]["end"]))

    scene_bounds = []
    for s_idx in range(len(scenes)):
        st = 0.0 if s_idx == 0 else scene_bounds[s_idx - 1][1]
        if s_idx < len(scenes) - 1:
            en = max(st + 1.5, round((scene_raw_spans[s_idx][1] + scene_raw_spans[s_idx + 1][0]) / 2.0, 3))
        else:
            en = round(total_dur, 3)
        sp_dur = max(1.0, round(scene_raw_spans[s_idx][1] - st, 3))
        scene_bounds.append((round(st, 3), round(en, 3), sp_dur))

    alignment_scenes = []
    for s_idx, sc in enumerate(scenes):
        st, en, sp_dur = scene_bounds[s_idx]
        dur = round(en - st, 3)
        chunks_out = []
        for c_idx, (c_text, highlights) in enumerate(sc["chunks"]):
            cw = [t for t in target_words if t["s_idx"] == s_idx and t["c_idx"] == c_idx]
            c_start = max(0.0, round(cw[0]["start"] - st, 3))
            c_end = min(dur, round(cw[-1]["end"] - st + 0.12, 3))
            words_out = [
                {
                    "word": t["text"],
                    "startSec": max(0.0, round(t["start"] - st, 3)),
                    "endSec": max(max(0.0, round(t["start"] - st, 3)) + 0.05, round(t["end"] - st, 3)),
                }
                for t in cw
            ]
            chunks_out.append({
                "text": c_text,
                "highlights": highlights,
                "startSec": c_start,
                "endSec": c_end,
                "words": words_out,
            })

        for ci in range(len(chunks_out) - 1):
            if chunks_out[ci]["endSec"] > chunks_out[ci + 1]["startSec"]:
                mid = round((chunks_out[ci]["endSec"] + chunks_out[ci + 1]["startSec"]) / 2.0, 3)
                chunks_out[ci]["endSec"] = max(chunks_out[ci]["startSec"] + 0.2, mid)
                chunks_out[ci + 1]["startSec"] = chunks_out[ci]["endSec"]

        alignment_scenes.append({
            "id": sc["id"],
            "startSec": st,
            "speechDurationSec": sp_dur,
            "durationSec": dur,
            "text": sc["spoken"],
            "chunks": chunks_out,
        })

    return {
        "voice": VOICE_NAME,
        "model": used_model,
        "alignedBy": "whisper-base-word-timestamps",
        "totalDurationSec": round(total_dur, 3),
        "scenes": alignment_scenes,
    }


def main() -> None:
    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not api_key:
        raise SystemExit("Please set the GEMINI_API_KEY environment variable first.")

    VOICE_DIR.mkdir(parents=True, exist_ok=True)
    AUDIO_OUT.parent.mkdir(parents=True, exist_ok=True)

    pcm_bytes, used_model = generate_full_tts(api_key, build_acting_prompt(SCENES))
    raw_pcm = VOICE_DIR / "full_raw.pcm"
    raw_pcm.write_bytes(pcm_bytes)

    subprocess.run(
        [
            "ffmpeg", "-y",
            "-f", "s16le", "-ar", "24000", "-ac", "1",
            "-i", str(raw_pcm),
            "-af",
            "silenceremove=start_periods=1:start_silence=0.04:start_threshold=-50dB,"
            "areverse,silenceremove=start_periods=1:start_silence=0.04:start_threshold=-50dB,areverse,"
            "atempo=1.06,loudnorm=I=-16:TP=-1.5:LRA=9,apad=pad_dur=0.45",
            "-ar", "48000", "-ac", "2",
            "-c:a", "libmp3lame", "-b:a", "192k",
            str(AUDIO_OUT),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    raw_pcm.unlink(missing_ok=True)

    out_meta = align_with_whisper(AUDIO_OUT, SCENES, used_model)
    (VOICE_DIR / "beats_alignment.json").write_text(
        json.dumps(out_meta, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )
    print(f"Saved voiceover + Whisper alignment -> {AUDIO_OUT} ({out_meta['totalDurationSec']}s)")


if __name__ == "__main__":
    main()

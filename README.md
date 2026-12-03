# Sketch Explainer Reels — Agent Skill (`v3.0`)

An open **Agent Skill** for autonomously producing high-retention vertical **9:16 (`1080×1920`, `30fps`) 100% 2D hand-drawn graph-paper explainer reels** (TikTok, Instagram Reels, YouTube Shorts — zero 3D) with **Remotion**, the **v3.0 2D Motion Engine** (**Hand-Drawn Line Boil**, **X-Ray Inspect Loupe `<clipPath>` cutaway**, **Squash & Stretch + Dust Puffs**, **Highlighter Wipe**, **Comic Impact Burst**, **Live Draw-On Arrows**, **Rolling Counters**, and **2D Foley SFX**), **expressive AI voice-overs (Gemini 3.8 TTS or ElevenLabs v3)**, **Whisper word-level subtitle sync**, and matching **9:16 + 3:4 Cover Thumbnails**.

---

## Features

- **100% Self-Contained Remotion Starter Template** — includes local `.woff2` fonts (`Inter` + `Patrick Hand`), looped background music (`bgm.wav`), 7 layered 2D Foley SFX (`pop`, `ding`, `whoosh`, `slam`, `scribble`, `paper_flip`, `tick` + Python synth script), and Windows/Linux/macOS-safe dynamic port render scripts.
- **v3.0 2D Motion Engine (100% 2D, Zero 3D)**:
  - **Hand-Drawn Line Boil & 2D Parallax** — subtle ~6fps `feTurbulence` seed wobble on ink outlines + gentle drifting architect graph paper.
  - **X-Ray "Inspect Loupe" Cutaway + Targeted Zoom** — smoothly zooms in on a normal closed object (e.g. water pump or roof) and pops in a hand-drawn 2D magnifying glass (`<clipPath>`) revealing live internal physics (spinning impeller, vortex, foil reflecting heat, cross-ventilation).
  - **Squash & Stretch Landing + 2D Dust Puffs** (`SquashLand`, `DustPuffs`) for snappy physical entrances onto the wooden shelf.
  - **Highlighter Wipe + Camera Impact Shake + Comic Speed-Lines Burst** (`highlighter-wipe`, `shakeAtFrame`, `ComicImpactBurst`).
  - **Live Self-Drawing Callout Arrows & Rolling Counters** (`SketchDrawArrow`, `RollingCounter`).
- **Anti-Robot Expressive Voice-Over Pipeline**:
  - **Gemini 3.8 Flash TTS (`Puck`, `Fenrir`, `Kore`, `Zephyr`)** — 3-part acting-director prompt (persona/audience, pacing, per-paragraph emotion dynamics) in 1 single API call.
  - **ElevenLabs v3 (Optional)** — inline vocal emotion tags (`[surprised]`, `[laughs]`, `[whispers]`, `[excited]`).
- **Exact Acoustic Word-Level Subtitle Sync** — powered by local **Whisper (`word_timestamps=True`)** so captions and scene cuts lock to the actual spoken audio with zero drift.
- **Auto Cover Thumbnails** — renders full-res `1080×1920` (9:16) plus `1080×1440` (3:4 center-safe crop for TikTok/IG profile grids).
- **Built-in Visual QA Gate** — enforces zero pre-entry ghost opacity, zero caption/graphic overlap (`y >= 480px`), zero stickman in the outro, and inspects early + peak frames across all 7 scenes before final MP4 render.

---

## Install as an Agent Skill

### Option 1: Via `skills` CLI (Antigravity, Claude Code, Codex, Cursor, etc.)
```bash
npx skills add aoisaki01/sketch-explainer-reels-skill
```

### Option 2: Manual Install (Antigravity / Gemini Config)
Clone this repo and copy `skills/creating-sketch-explainer-reels` into your agent skills folder:
```bash
git clone https://github.com/aoisaki01/sketch-explainer-reels-skill.git
# Example for Antigravity on Windows:
# Copy skills/creating-sketch-explainer-reels -> %USERPROFILE%\.gemini\config\skills\creating-sketch-explainer-reels
```

---

## Prerequisites

- **Node.js 20+** and `npm`
- **Python 3.10+** with `openai-whisper` (`pip install openai-whisper`) for exact acoustic word-level subtitle sync
- **FFmpeg & FFprobe** on `PATH`
- **Chrome / Chromium** for Remotion rendering
- Environment variable:
  - `GEMINI_API_KEY` (for Gemini 3.8 / 3.1 / 2.5 Flash TTS — free tier supported), and/or
  - `ELEVENLABS_API_KEY` (optional, for ElevenLabs v3 vocal-tag TTS)

---

## Quick Usage

Once installed, simply prompt your AI agent:

> *"Bikinin video reel explainer tentang kenapa pompa air harus dipancing pakai air, jelasin mekanismenya, bikin animasi hidup + cover thumbnail!"*

The agent will automatically scaffold the project, write the 7-scene script, generate the expressive voice-over + Whisper word timestamps, craft bespoke animated SVG artwork, inspect all 14 QA stills + cover thumbnails, and render the final `1080×1920` MP4.

---

## License

MIT © [Carlos Susanto (aoisaki01)](https://github.com/aoisaki01)

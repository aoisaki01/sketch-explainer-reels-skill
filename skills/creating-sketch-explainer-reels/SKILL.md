---
name: creating-sketch-explainer-reels
description: >-
  Use when the user asks to create a new vertical 9:16 video reel, Short, or TikTok about a topic
  (including prompts like "bikinin video reel baru tentang [topik]", "buatkan reel/short baru",
  "bikinin konten lagi", or requests for 2D hand-drawn graph-paper explainer videos with kinetic
  SVG animations, expressive AI voice-over, Whisper word-level subtitle sync, and cover thumbnails).
---

# Creating Sketch Explainer Reels (v3.0 — 2D Motion Engine & X-Ray Inspect Edition)

## Overview

Produce vertical `1080×1920`, `30fps` **100% 2D hand-drawn graph-paper** explainer videos (zero 3D) by scaffolding from the bundled self-contained Remotion template (`./template`), generating expressive anti-robot voice-over audio (**Gemini 3.8 Flash TTS** or **ElevenLabs v3**), syncing every caption word and scene transition via **Whisper acoustic word timestamps**, crafting bespoke **v3.0 2D Motion Engine** artwork (**Hand-Drawn Line Boil**, **X-Ray Inspect Loupe `<clipPath>` cutaway + targeted zoom**, **Squash & Stretch + Dust Puffs**, **Highlighter Wipe**, **Comic Impact Burst**, **Live Self-Drawing Arrows**, **Rolling Counters**, and **2D Foley SFX**), and rendering both the final MP4 and matching **9:16 + 3:4 Cover Thumbnails**.

## When to Use

- User asks for a new vertical 9:16 explainer reel/Short/TikTok (`"bikinin video reel baru tentang [topik]"`, `"bikinin konten lagi"`, `"jelasin mekanisme X"`)
- User provides either a topic (generate script + VO automatically) OR their own voice-over audio + narration script
- Adding, upgrading, or re-syncing scenes in an existing sketch explainer Remotion project

**Do not use** for live-action edits, AI-generated video pipelines (`rea-video`), or dark-mode 3D/cyberpunk promos.

## Production Recipe

Follow these 5 steps in order:

### 1. Scaffold from the Bundled Self-Contained Template
Never build a Remotion project from scratch. Run the bundled cross-platform Python scaffolder:
```bash
python "<skill-dir>/scripts/scaffold_project.py" --target "<target-project-dir>" --name "<project-slug>"
cd "<target-project-dir>"
npm install --no-audit --no-fund
```
This copies the local `.woff2` fonts (`Inter` + `Patrick Hand`), looped `bgm.wav`, 7 tactile 2D Foley SFX (`pop`, `ding`, `whoosh`, `slam`, `scribble`, `paper_flip`, `tick`), `FontsAndFilters` (Hand-Drawn Line Boil), `GraphPaperBackground` (subtle 2D parallax), `SceneWrapper` (camera zoom/shake, `highlighter-wipe`, and targeted `inspectZoom`), `MotionV3Primitives`, `InspectLoupeExamples`, `CaptionPill`, `SketchPrimitives`, and dynamic-port render scripts (`getFreePort()` to avoid Windows Hyper-V/WinNAT excluded ports).

### 2. Generate Expressive Anti-Robot Voice-Over & Exact Whisper Word Sync
- **Option A — Gemini 3.8 / 3.1 / 2.5 Flash TTS (Recommended, Free-Tier Friendly):**
  - Use `<skill-dir>/scripts/generate_voiceover_and_sync.py` (reads `GEMINI_API_KEY` from env).
  - Send the **entire 7-scene script in 1 single API call** (1 video = 1 request!) using the **3-part acting-director prompt**:
    1. **Persona & audience** (informative, warm, energetic educator — not robotic, not stiff ad copy, no crude slang unless requested).
    2. **Tempo** (brisk, flowing, tight natural breaths).
    3. **Per-paragraph emotion dynamics** (curious/surprised hook + light friendly chuckle → calm whisper/soft twist → enthusiastic sharp mechanism → firm aha-moment → structured 3-step guide → upbeat payoff → warm smiling CTA).
  - Always include the strict anti-ad-lib rule: *"BACAKAN PERSIS SEMUA KALIMAT PADA BAGIAN NASKAH DI BAWAH, TANPA IMPROVISASI ATAU KALIMAT TAMBAHAN!"*
  - Immediately run **Whisper `base` (`word_timestamps=True`, `initial_prompt=<full script>`)** on `public/audio/voiceover.mp3` to lock every single caption word and scene boundary to exact acoustic timestamps.
  - **Sanity check scene durations:** If any scene unexpectedly exceeds `15s` due to a TTS ad-lib, inspect `voice/whisper_words.json` and cleanly splice out the ad-libbed segment with `ffmpeg` before building `exampleScript.ts`.
- **Option B — ElevenLabs v3 (Optional):**
  - Use `<skill-dir>/scripts/generate_elevenlabs_v3.py` (`eleven_v3`, `stability: 0.0` Creative mode) with inline English vocal tags (`[surprised]`, `[laughs]`, `[whispers]`, `[excited]`), then align with Whisper or ElevenLabs `/with-timestamps`.
- **Option C — User-Provided Audio:**
  - Copy the user's audio into `public/audio/voiceover.mp3`, run Whisper word alignment, and map to the 7 scenes.

### 3. Build Bespoke v3.0 2D Motion Engine Artwork, 7 Kinetic Scenes, & Cover Thumbnail
Never reuse static cards or generic icons, and **never introduce 3D elements** — keep everything 100% flat 2D hand-drawn ink & graph-paper style. Craft topic-specific `#sketch-wobble` SVGs using `useCurrentFrame()` and the bundled v3.0 primitives:
- **Hand-Drawn Line Boil & 2D Parallax (Automatic):** `FontsAndFilters` animates `feTurbulence` `seed` every 5 frames (~6fps traditional animation wobble) and `GraphPaperBackground` gently drifts the 2D architect grid.
- **X-Ray "Inspect Loupe" Cutaway (`InspectLoupeExamples.tsx` + `SceneWrapper.inspectZoom`):** Whenever explaining hidden internal mechanics (e.g. inside a closed water pump, roof insulation, wall pipes, or electrical breaker), draw the normal closed object first, then smoothly trigger `inspectZoom={{ startFrame, endFrame, scale: 1.2, focusX, focusY }}` while popping in a hand-drawn 2D magnifying glass with an SVG `<clipPath>` lens that reveals the live spinning impeller / flowing water / bouncing heat rays inside!
- **Squash & Stretch Landing + 2D Dust Puffs (`MotionV3Primitives.tsx`):** Wrap hero cards dropping onto the wooden shelf in `<SquashLand>` paired with `<DustPuffs>` (`zIndex: 10`) on impact.
- **Highlighter Wipe, Impact Shake & Comic Burst:** Use `transitionIn="highlighter-wipe"` (with `paper_flip.wav`) between major beats, and pair `shakeAtFrame={stampF}` with `<ComicImpactBurst>` (`zIndex: 10`) + `slam.wav` when a verdict stamp hits.
- **Live Self-Drawing Callouts & Rolling Counters:** Use `<SketchDrawArrow>` (`strokeDashoffset` draw-on + `scribble.wav`) and `<RollingCounter>` (`tick.wav`) for key specs/numbers (`2.800 RPM`, `25°C ADEM!`, savings, etc.).
- **Continuous Living SVG Physics:** swinging hanging lamps (`rotate(Math.sin(frame * 0.14) * 12)`), spinning fans/impellers, flowing `strokeDashoffset={-frame * 5}` wind/water streams, vibrating dry motors, bouncing coins, and beating hearts.
- **Living Scene 5 Cutaway (`CurtainTeaserScene`):** build an actual 3-stage upgrading cutaway diagram (NOT 3 static colored boxes) where each step visually transforms the house/pipe/mechanism live!
- **Cover Thumbnail (`src/CoverThumbnail.tsx`):** design a high-contrast `1080×1920` cover whose center `1080×1440` (`y = 240..1680`) is 100% safe for 3:4 profile grid crops (`ffmpeg -vf "crop=1080:1440:0:240"`).

### 4. Enforce Strict Visual & Audio Invariants + Visual QA Gate
Before rendering the final MP4, verify every invariant:
- **Canvas:** `1080×1920`, `30fps`, warm cream graph paper (`#eee8dd`, `80px` grid), `#16161a` thick ink strokes + `#sketch-wobble` SVG filter, flat solid fills.
- **Captions:** floating off-white top pill (`top: 300px`, `fontSize: 40`, `maxWidth: 990` to keep captions crisp on 1 line), bright yellow `#fbc50f` keyword highlight. Keep all stage graphics/tags at **`y >= 480px`**.
- **Zero Pre-Entry Ghost Opacity:** every element waiting for a cue (`frame < triggerFrame`) MUST have `opacity: 0` or be conditionally unmounted — never `0.12–0.25` ghost placeholders. Run an opacity audit across `src/scenes/` and artwork files.
- **Zero Stickman in Outro:** `OutroCtaScene` MUST NEVER contain a stickman or cartoon human figure — use the clean hero graphic, beating heart, and CTA pills.
- **Audio Mix:** always include looped `bgm.wav` (`bgmVolume: 0.14`, `0.6s` fade-in/out) + layered 2D Foley SFX (`pop`, `ding`, `whoosh`, `slam`, `scribble`, `paper_flip`, `tick`).
- **Visual QA Inspection (Mandatory):**
  1. Run `npm run typecheck` (`tsc --noEmit`) — must pass with 0 errors.
  2. Run `npm run still` to render `out/cover_thumbnail.png` + 14 `out/stills/preview_s{1..7}_{early,peak}.png`, and crop `out/cover_thumbnail_3x4.png`.
  3. Visually inspect **every** rendered image (cover 9:16, cover 3:4, and all 14 early/peak stills) for clipping, border-touching SVG text, 2-line badge wrapping, caption overlap, ghost opacity, or stickman in outro. Fix any issue and re-verify before final render.

### 5. Render & Verify Final MP4
```bash
npm run render
ffprobe -v error -show_entries format=duration,size,bit_rate -show_entries stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate,channels -of default=noprint_wrappers=1 out/video.mp4
```
Confirm `1080×1920`, `30/1 fps`, H.264 + AAC 48kHz stereo, and deliver clickable links to `out/video.mp4`, `out/cover_thumbnail.png`, `out/cover_thumbnail_3x4.png`, `public/audio/voiceover.mp3`, and ready-to-copy TikTok/Reels title + caption.

## Quick Reference

| Aspect | Value / File |
|---|---|
| Resolution & FPS | `1080×1920` (9:16), **`30fps`** |
| Cover Thumbnails | `out/cover_thumbnail.png` (`1080×1920`) & `out/cover_thumbnail_3x4.png` (`1080×1440`) |
| Voice-Over | Gemini 3.8 Flash TTS (`Puck`) 1-call acting prompt, or ElevenLabs v3 (`eleven_v3`) |
| Subtitle Sync | Local **Whisper `base`** (`word_timestamps=True`) acoustic alignment |
| Camera & 2D Motion | `SceneWrapper` (`zoom-in`, `zoom-out`, `breathe`, `inspectZoom`, `highlighter-wipe`, `shakeAtFrame`), `MotionV3Primitives` (`SquashLand`, `DustPuffs`, `ComicImpactBurst`, `SketchDrawArrow`, `RollingCounter`), `InspectLoupeExamples` |
| Design Tokens | `src/theme.ts` (`#eee8dd`, `#16161a`, `#ffc60b`, `#e63928`, `#159947`, `#2858f5`) |
| Built-in Scenes | `shelf_hook`, `stamp_reveal`, `compare_bars`, `pivot_chip`, `curtain_teaser`, `growth_payoff`, `outro_cta` (no stickman) |
| Scene Reference | [references/scene-catalog.md](./references/scene-catalog.md) |

# Scene Catalog & Visual System Reference

Reference specification for the bundled Remotion starter template (`../template`).

## 1. Visual Design Tokens (`src/theme.ts`)

- **Canvas**: `1080×1920` (9:16), **`30fps`**.
- **Paper background**: `#eee8dd` with `80px × 80px` grid lines (`rgba(150, 138, 118, 0.28)`).
- **Hand-drawn stroke**: `#16161a`, `6–8px` stroke width, wrapped with SVG `filter: "url(#sketch-wobble)"` (`feTurbulence` + `feDisplacementMap`).
- **Fonts**:
  - Captions: `Inter` (600/700/800), `44px`, bold black `#16161a`, upcoming words `#a9a49c`.
  - In-graphic labels/stamps/charts: `Patrick Hand`, uppercase marker feel.
- **Accent palette**:
  - Highlight yellow: `#fbc50f` (active caption words, price tags, title banners)
  - Alert red: `#ef462b` (stamps like `BLACKLISTED`/`CLAIMED`, red curtains, hearts)
  - Chart green: `#24993f` · Banner green: `#9bd628` · Nvidia green: `#6da003`
  - Challenger orange: `#f7a015` · AI purple: `#7651d6` · Brand blue: `#406bfb`
  - Shelf wood brown: `#8c5828` · Gold coins: `#d8a454`

## 2. Layout Safe Zones (`1080×1920`)

| Y range (px) | Zone | Rule |
|---|---|---|
| `0 – 280` | Platform top chrome | Leave blank graph paper |
| `280 – 470` | `CaptionPill` zone | Reserved for 1–2 line floating pill (`top: 300px`) |
| `480 – 1420` | Primary stage | Place banners, products, charts, curtains, CTA badges here |
| `1420 – 1920` | Platform bottom chrome | Leave blank graph paper (below `ShelfLine` at `y = 1200–1380px`) |

## 3. Built-in Scene Types (`src/types.ts`)

Every scene inherits `BaseScene`:
```ts
{
  id: string;
  durationSec: number;
  transitionIn?: "cut" | "slide-left" | "slide-up" | "diagonal-wipe" | "zoom";
  captions: Array<{
    startSec: number;
    endSec: number;
    words: Array<{ text: string; atSec: number; highlight?: boolean }>;
  }>;
  sfx?: Array<{ atSec: number; sfx: "pop" | "ding" | "whoosh" | "slam"; volume?: number }>;
}
```

### 1) `shelf_hook` (`ShelfHookScene.tsx`)
Horizontal pan across familiar items ending on a challenger with optional `?`.
- `bannerText: string`, `bannerColor?: string`
- `items: Array<{ label, sublabel?, kind: "gpu-dual" | "gpu-triple" | "chip", accentColor, chipFill?, showQuestionMark? }>`
- **SFX tip**: `pop` at `0.05s`, `whoosh` on each pan step, `ding` on the challenger reveal.

### 2) `stamp_reveal` (`StampRevealScene.tsx`)
Hero card on shelf + rising top emblem/flag + angled stamp slam with impact micro-shake.
- `cardKind: "gpu-triple" | "gpu-dual" | "chip"`, `cardLabel?`, `accentColor`
- `badgeTopColor?`, `badgeTopEmoji?`
- `stampText`, `stampColor?`, `stampAtSec`
- **SFX tip**: `slam` (`volume: 0.7–0.85`) at exact `stampAtSec`.

### 3) `compare_bars` (`CompareBarsScene.tsx`)
Two stacked products with angled `PriceTag`s + animated horizontal comparison bars below.
- `topCard`: `{ name, price, priceColor?, metricLabel, metricValue, barColor, accentColor, kind }`
- `bottomCard`: same + `eyes?: boolean`
- **SFX tip**: `pop` on top tag (`0.05s`), `slam` when bottom rival drops (`0.55s`), `pop` on second tag (`1.75s`), `ding` when bars grow (`2.05s`).

### 4) `pivot_chip` (`PivotChipScene.tsx`)
Old product spins 360° and gets knocked off-screen by a smiling, radiating topic chip dropping from top.
- `outgoingAccent`, `incomingLabel`, `incomingColor`, `pivotAtSec`
- **SFX tip**: `whoosh` at start, `slam` at `pivotAtSec + 0.05s`, `ding` at `pivotAtSec + 0.35s`.

### 5) `curtain_teaser` (`CurtainTeaserScene.tsx`)
Hand-scribbled red stage curtains framing a white cloth-shrouded `?` product, yellow title badge, animated purple/custom claim bars, and optional skeptical stamp.
- `titleBadge`, `titleBadgeColor?`
- `claims: Array<{ label, widthPct, color, atSec }>`
- `stampText?`, `stampAtSec?`

### 6) `growth_payoff` (`GrowthPayoffScene.tsx`)
Big section heading + gold coin stack callout + grey baseline bar vs surging green vertical bar with animated `+N%` counter pushing the product upward.
- `heading`, `coinLabel`, `leftBarLabel`, `rightBarLabel`, `surgePercent`, `surgeAtSec`, `cardAccent`

### 7) `outro_cta` (`OutroCtaScene.tsx`) — **No Stickman**
Clean graphic outro card with headline banner, centered product icon + popping red heart, and bold yellow CTA badge (no stickman / cartoon human figure).
- `headline`, `ctaBadge?` (default `"FOLLOW · LIKE · COMMENT"`), `sublabel?`, `cardAccent`, `showHeartAtSec?`

## 4. Adding New Custom Scenes

When a video needs a visual not covered by the 7 built-in scenes (e.g., racing track, laptop chassis, gauges, silicon die comparison, checklist):
1. Create `src/scenes/<NewScene>.tsx` wrapped in `<SceneWrapper transitionIn={scene.transitionIn}>`.
2. Reuse `COLORS`, `FONTS`, `SketchPrimitives` (`ShelfLine`, `SketchStamp`, `SketchBar`, `PriceTag`), `SketchCharacters` (`CartoonGPU`, `CartoonChip`), and `filter: "url(#sketch-wobble)"`.
3. Derive all continuous animations from `frame / fps` (never hardcoded 60fps multipliers) so motion runs smoothly at `30fps`.
4. **Zero ghost opacity on staged reveals & solid flat ink fills**:
   - Before an element's trigger (`frame < triggerF`), its opacity MUST be `0` (or conditionally omit it) — never `0.12`–`0.25`.
   - Use a clamped spring entry so it pops smoothly from `0` to `1`:
     ```ts
     const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
     const pop = frame < triggerF ? 0 : spring({ frame: frame - triggerF, fps, config: { damping: 18, stiffness: 200 } });
     const opacity = frame < triggerF ? 0 : clamp01(pop * 1.5);
     const scale = interpolate(pop, [0, 1], [0.78, 1]);
     ```
   - For "off / dimmed / disabled" visual states (e.g., dimmed pixels, weaker signal, rejected card), keep `opacity: 1` with muted solid fills (`COLORS.metalLight`, `#b5b0a6`) or shortened ray/bar geometry instead of washed-out semi-transparent elements (`0.14`–`0.72`).
   - For occluding veils or dark cards covering text underneath, use a solid hex fill (`#1c202a`) rather than semi-transparent `rgba(...)` so covered ink never ghosts through.
5. Never place a stickman / cartoon person in the ending scene.
6. Add the discriminated union member to `SceneData` in `src/types.ts` and register its `case` in `src/ExplainerVideo.tsx`.
7. Before full MP4 render, inspect BOTH early pre-trigger frames (confirming blank graph paper where upcoming elements will appear) and peak busy frames (confirming zero overlaps).

## 5. Audio, BGM & Voiceover Sync Rules

- **Automatic BGM (Required by default)**: `ExplainerVideo.tsx` automatically loops `public/audio/bgm.wav` (copied by `scaffold_video.ps1`) with smooth `0.6s` fade-in and fade-out at `bgmVolume: 0.14` (gently ducked under narration). To use a custom music track, place it in `public/audio/` and set `bgmFile: "audio/<custom>.mp3"`.
- Copy the user's voice-over audio into `public/audio/voiceover.<ext>` and set `voiceoverFile: "audio/voiceover.<ext>"` in `src/data/exampleScript.ts`.
- Measure exact voice-over length and speech pauses before laying out scenes:
  ```powershell
  ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "<path-to-voiceover>"
  ffmpeg -i "<path-to-voiceover>" -af silencedetect=noise=-32dB:d=0.18 -f null - 2>&1 | Select-String "silence_"
  ```
- Ensure `sum(scene.durationSec)` covers the full measured voice-over duration (add `+0.4–0.8s` breathing tail on the final scene so speech never clips).
- Target ~1 SFX every `1.2–1.8s` (`whoosh` on slides, `slam` on stamps/drops, `pop` on tag/element entries, `ding` on key reveals/payoffs) at `volume: 0.45–0.72` so it complements voice-over + BGM cleanly.

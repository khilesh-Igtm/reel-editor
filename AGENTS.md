# AGENTS.md — Reel Studio Instructions

This file defines the architecture, strict visual/motion rules, and 1-step audio-sync workflow for **Reel Studio** (`D:\Vibe Coding\reel-studio`). Follow these rules automatically on every task in this repository.

---

## 1. Project Overview

- **Purpose**: Programmatic **9:16 YouTube Shorts** video engine (`1080x1920`, `30fps`) with a tactile paper-cutout aesthetic and custom topic-driven UI motion graphics.
- **Location**: `D:\Vibe Coding\reel-studio`
- **Stack**:
  - **Remotion** (`4.0.548`) with Rspack bundler (`remotion.config.ts`)
  - **TypeScript** (`strict: true`, `noUnusedLocals: true`) + **React 19**
  - **Tailwind CSS v4** (`@remotion/tailwind-v4`, `src/index.css`)
  - **Media & Fonts**: `@remotion/media` (`<Audio>`), `@remotion/google-fonts` (`Montserrat`, `Inter`, `JetBrains Mono` in `src/utils/fonts.ts`)
  - **Audio Transcription**: Python 3.12 + `faster-whisper` (`word_timestamps=True`, CPU `int8`, `PyAV`) or Groq Whisper API (`sync_audio.py`)

---

## 2. Repository Architecture

```text
reel-studio/
├── public/
│   └── voiceover.mp3                  # Active voiceover track
├── scripts/
│   └── extract_captions.py            # CLI helper (Groq Whisper / faster-whisper)
├── sync_audio.py                      # Main 1-step audio transcription & scene-boundary sync script
├── src/
│   ├── index.ts                       # Registers RemotionRoot and imports index.css
│   ├── index.css                      # Tailwind v4 entry (@import "tailwindcss";)
│   ├── Root.tsx                       # Registers <Composition id="MainReel" ... /> (1080x1920, 30fps)
│   ├── types/reel.ts                  # ReelConfig, ReelScene, ReelCaption, ReelSceneLayout schemas
│   ├── utils/fonts.ts                 # DISPLAY_FONT, BODY_FONT, MONO_FONT via @remotion/google-fonts
│   ├── compositions/
│   │   └── MainReel.tsx               # Combines PaperBackground, safe Audio, SceneRenderer, KineticCaptions
│   ├── components/
│   │   ├── PaperBackground.tsx        # Warm #F6F2E9 textured paper background with slow scale drift
│   │   ├── CutoutElement.tsx          # 8px white sticker border, drop shadow, steady spring pop-in
│   │   ├── KineticCaptions.tsx        # Lower-center 2-3 word captions with #FFE047 highlight pills
│   │   ├── SceneRenderer.tsx          # Dispatches scene layouts + optional stickers/camera zoom/SFX
│   │   └── scenes/                    # Topic-specific interactive UI components
│   │       ├── DoomscrollAlert.tsx    # Scene 1: Stop-scrolling alert + blurred feed + sticker
│   │       ├── ConnectionsGrid.tsx    # Scene 2: 4x4 16-word Connections UI + animated solved banner
│   │       ├── MurdleBoard.tsx        # Scene 3: Detective dossier + 3 sequential clues + logic grid
│   │       ├── FermiMeter.tsx         # Scene 4: Estimation question + animated target-zone slider
│   │       └── BrainGamesOutro.tsx    # Scene 5: 3-game summary + animated SAVE FOR LATER CTA
│   └── data/
│       └── sample-reel.json           # Active reel payload (audioFile, audioDuration, captions, scenes)
└── remotion.config.ts                 # Rspack + Tailwind v4 configuration
```

---

## 3. Design & Motion Rules (Strict)

1. **Aesthetic**:
   - Use the warm off-white textured paper background (`#F6F2E9`, `PaperBackground.tsx`).
   - Wrap visual cards in `CutoutElement` with a thick crisp white sticker border (`8px solid #FFFFFF`) and soft realistic drop shadow.
2. **Animation Rule (Steady Cutouts)**:
   - Drive **all** animations deterministically from `useCurrentFrame()`, `useVideoConfig()`, `spring()`, and `interpolate()`. **Never** use CSS `transition-*` or Tailwind `animate-*` classes.
   - Give cards and UI elements a snappy `spring()` pop-in entrance and a clean, brief exit fade — **then keep cards completely STEADY**.
   - **NO robotic 5-frame rotation wiggle.** Do not reintroduce frame-stepped rotation jitter on cards.
   - Prefer individual CSS transform properties (`scale`, `translate`, `rotate`) over combined `transform` strings.
3. **Visual Richness (No Generic Plain Text Boxes)**:
   - Always build **topic-specific interactive UI components/mockups** (e.g., `ConnectionsGrid`, `MurdleBoard`, `FermiMeter`, dark syntax-highlighted code boxes, annotated SVG diagrams, browser/chat mockups, or framed B-roll clips) inside `src/components/scenes/` and wire them through `SceneRenderer.tsx`.
   - Never fall back to repetitive generic plain-text cards when a custom UI visual can illustrate the concept.
4. **Captions (`KineticCaptions.tsx`)**:
   - Position in the lower-center safe zone (`bottom: 270`, `padding: 0 70px`), well clear of upper/middle scene cards and bottom YouTube Shorts UI chrome.
   - Group **2–3 words max** per phrase.
   - Render bold dark `#18181B` typography (`DISPLAY_FONT` / Montserrat `900`, `64px`) with crisp white stroke/shadow and energetic yellow/amber (`#FFE047`) marker pill highlights + spring scale pop on active spoken words and `highlight: true` keywords.
5. **Asset & Audio Safety**:
   - Always resolve local `public/` media/audio assets via `getStaticFiles()` inside React Error Boundaries (`AudioErrorBoundary` / `MediaErrorBoundary`), so missing optional media or SFX files never crash Remotion Studio or headless renders.

---

## 4. Audio Sync Pipeline (1-Step Workflow)

Whenever the user replaces `public/voiceover.mp3` and provides a new script:

1. **Update `sync_audio.py` for the new script** (if scenes/keywords changed):
   - Update `WHISPER_PROMPT` with proper nouns and exact script phrasing.
   - Update `HIGHLIGHT_KEYWORDS` with key terms that should receive `highlight: true`.
   - Update `compute_scene_boundaries()` anchor phrases to match the spoken transition cues for each scene.
2. **Run `sync_audio.py`**:
   ```powershell
   python sync_audio.py
   ```
   - Uses Groq Whisper API if `GROQ_API_KEY` is set in `.env`/environment; otherwise runs `faster-whisper` (`base.en`, CPU, `int8`, `word_timestamps=True`, decoded via PyAV for `av>=11` compatibility).
   - Measures exact `public/voiceover.mp3` duration (`audioDuration` in seconds).
   - Extracts exact word-level `{ word, start, end, highlight? }` captions, computes exact scene `start`/`end` boundaries from spoken anchor phrases, and updates `src/data/sample-reel.json`.
   - `MainReel`'s `calculateMainReelMetadata` automatically sets `durationInFrames` to match `audioDuration` (`Math.ceil(audioDuration * 30)` at `30fps`) so the video ends cleanly right when `voiceover.mp3` finishes.
3. **Sync Scene Component Cues & Verify**:
   - Align internal animation `delayFrames` inside `src/components/scenes/*` to match the local frame offsets of spoken cues in each scene.
   - Run verification before finishing:
     ```powershell
     npm run lint
     npm run build
     ```
   - Preview in Remotion Studio (`npm run dev`) or render with `npx remotion render MainReel out/final-reel.mp4`.


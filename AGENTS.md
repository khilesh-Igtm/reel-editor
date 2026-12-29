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
│   │   ├── NarratorCharacter.tsx      # Bottom-right talking anime/shinobi chibi SVG (or public/character.png)
│   │   ├── KineticCaptions.tsx        # Lower-center 2-3 word captions with #FFE047 highlight pills
│   │   ├── SceneRenderer.tsx          # Full-canvas CameraRig + ambient shapes + scene layout dispatch + SFX
│   │   └── scenes/                    # Topic-specific full-canvas floating UI components
│   │       ├── DelusionalHook.tsx     # Floating Reality Check vs Future Vision + hand-drawn slash/arrow
│   │       ├── OptimistFlip.tsx       # Floating Setback -> Opportunity flip stickers + SVG arrow
│   │       ├── RasRadar.tsx           # Standalone circular RAS radar + branching SVG arrows
│   │       ├── RealismBreaker.tsx     # Floating Current Reality ≠ Future stickers + Stop Playing Safe stamp
│   │       └── DelusionalOutro.tsx    # Hero BE DELUSIONAL sticker + animated CTA charge bar
│   └── data/
│       └── sample-reel.json           # Active reel payload (audioFile, audioDuration, captions, scenes)
└── remotion.config.ts                 # Rspack + Tailwind v4 configuration
```

---

## 3. Design & Motion Rules (Strict)

1. **Aesthetic**:
   - Use the warm off-white textured paper background (`#F6F2E9`, `PaperBackground.tsx`).
   - Wrap visual cards in `CutoutElement` with a thick crisp white sticker border (`8px solid #FFFFFF`) and soft realistic drop shadow.
2. **Animation Rule (Steady Cutouts & Zero Blank Frame 0)**:
   - Drive **all** animations deterministically from `useCurrentFrame()`, `useVideoConfig()`, `spring()`, and `interpolate()`. **Never** use CSS `transition-*` or Tailwind `animate-*` classes.
   - **Zero Blank Frames at `00:00.00`**: Frame 0 (`00:00.00`) must NEVER be blank or faded out — the Hook headline, top badge, and primary visual element must always render at `opacity: 1` on the very first frame (including `enterOpacity = 1` on `sceneIndex === 0` in `SceneRenderer.tsx`).
   - Give cards and UI elements a snappy `spring()` pop-in entrance (from Scene 2 onward) or subtle scale settle on Frame 0, and a clean, brief exit fade — **then keep cards completely STEADY**.
   - **NO robotic 5-frame rotation wiggle.** Do not reintroduce frame-stepped rotation jitter on cards.
   - Prefer individual CSS transform properties (`scale`, `translate`, `rotate`) over combined `transform` strings.
3. **Full-Canvas Floating Elements (No Boxed-In Cards)**:
   - Never trap a scene's visuals inside a single big rectangular card. Let focal UI graphics float directly on the textured `#F6F2E9` paper canvas inside individual `CutoutElement` stickers, paired with **2–3 surrounding floating mini-stickers** (`top-left`, `top-right`, `mid-left`), **hand-drawn animated SVG arrows/underlines** (`pathLength`/`strokeDashoffset`), and **ambient background motion shapes** (`AmbientCanvasShapes` in `SceneRenderer.tsx`).
   - Wrap every scene in smooth full-canvas `CameraRig` motion (`cameraZoom`: gentle `1.0 -> 1.07` zoom-in/out or subtle `pan-left`) and stagger floating elements with snappy `spring()` pop-ins via `delayFrames`.
   - Always build topic-specific interactive UI components/mockups inside `src/components/scenes/` and wire them through `SceneRenderer.tsx`.
4. **Talking Narrator Character (`NarratorCharacter.tsx`)**:
   - Render `NarratorCharacter` in the bottom-right corner (`bottom: 180`, `right: 40`, `260px` wide) with a crisp `6px solid #FFFFFF` paper-cutout sticker border and soft drop shadow, keeping clear of lower captions (`paddingRight: 315` in `KineticCaptions.tsx`).
   - Animate mouth shapes and subtle head/shoulder bounce dynamically whenever a caption word is actively spoken (`word.start` to `word.end`), returning to calm idle breathing during pauses.
   - Support per-scene `expression` states (`"explaining" | "shocked" | "confident" | "thinking"`) in `ReelScene`, plus automatic swapping if `public/character.png` is present via `getStaticFiles()`.
5. **Captions (`KineticCaptions.tsx`)**:
   - Position in the lower safe zone (`bottom: 265`, `paddingLeft: 64`, `paddingRight: 315`), well clear of upper/middle floating graphics, the bottom-right `NarratorCharacter`, and bottom YouTube Shorts UI chrome.
   - Group **2–3 words max** per phrase.
   - Render bold dark `#18181B` typography (`DISPLAY_FONT` / Montserrat `900`, `60px`) with crisp white stroke/shadow and energetic yellow/amber (`#FFE047`) marker pill highlights + spring scale pop on active spoken words and `highlight: true` keywords.
6. **Asset & Audio Safety (No SFX Overlays & Clip Framing)**:
   - **Do NOT generate or layer procedural SFX audio tracks over `voiceover.mp3`** (overlapping `<Audio>` elements or rapid `<Sequence>` SFX cues cause playback stuttering and clipping).
   - Render only the single primary `public/voiceover.mp3` `<Audio>` track at `volume={1}`, resolved via `getStaticFiles()` inside `AudioErrorBoundary` (`MainReel.tsx`), so missing optional media files never crash Remotion Studio or headless renders.
   - **Never play website screen-recording `.mp4` clips in the Hook or CTA scenes — play each `.mp4` clip strictly during its dedicated website section, and always fill the frame (`objectFit: "cover"`, zero black letterbox bars).**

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


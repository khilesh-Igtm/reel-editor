# Reel Studio

A programmatic **9:16 YouTube Shorts (`1080x1920`, `30fps`)** video engine built with **Remotion**, **TypeScript**, **Tailwind CSS v4**, and an automated **Whisper audio-sync pipeline**.

## Visual Style & Architecture

- **Paper-Cutout Aesthetic**: Warm off-white textured paper background (`#F6F2E9`), crisp cutout cards (`CutoutElement`) with `8px solid #FFFFFF` sticker borders, soft drop shadows, snappy `spring()` pop-in entrances, and steady framing (no frame-stepped rotation wiggle).
- **Interactive Scene Components** (`src/components/scenes/`):
  - `DoomscrollAlert` — Stop-doomscrolling alert badge, blurred scrolling feed mockup, and pop-in sticker.
  - `ConnectionsGrid` — 4x4 16-word tile board where 4 related tiles highlight and lock into a solved category banner.
  - `MurdleBoard` — Detective dossier with sequentially popping clue cards and an animated deduction logic grid.
  - `FermiMeter` — Estimation question card with an animated slider and live counter locking into the target zone.
  - `BrainGamesOutro` — 3-item summary stack and animated `SAVE FOR LATER` CTA button.
- **Kinetic Captions** (`src/components/KineticCaptions.tsx`): Lower-center safe-zone captions grouped 2–3 words at a time in bold `#18181B` typography with `#FFE047` marker highlights on spoken and `highlight: true` keywords.
- **Exact Audio Sync** (`MainReel.tsx`): `calculateMainReelMetadata` automatically matches the composition duration to `audioDuration` from `src/data/sample-reel.json` and safely loads `public/voiceover.mp3`.

## Commands

### Install Node Dependencies

```powershell
npm install
```

### Start Remotion Studio Preview

```powershell
npm run dev
```

### Sync New Voiceover & Timestamps

Drop a new `public/voiceover.mp3` and run:

```powershell
python sync_audio.py
```

`sync_audio.py` transcribes `public/voiceover.mp3` with word-level timestamps (`faster-whisper` on CPU `int8`, or Groq Whisper API when `GROQ_API_KEY` is set in `.env`), measures the exact audio duration, aligns scene boundaries to spoken cues, marks highlight keywords, and updates `src/data/sample-reel.json`.

### Lint & Type-Check

```powershell
npm run lint
```

### Render Final Video (MP4)

```powershell
npx remotion render MainReel out/final-reel.mp4
```

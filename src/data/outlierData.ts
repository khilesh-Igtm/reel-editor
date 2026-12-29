import { ReelCaption } from "../types/reel";

export type OutlierShortProps = {
  audioDuration: number;
  captions: ReelCaption[];
};

export const OUTLIER_AUDIO_DURATION = 22.825;

export const OUTLIER_AUDIO_PATHS = [
  "outlier/audio/voiceover.wav",
  "outlier/audio/voiceover.mp3",
] as const;

export const OUTLIER_SCENE_TIMES = {
  hook: { start: 0.0, end: 3.45 },
  website: { start: 3.45, end: 7.05 },
  tasks: { start: 7.05, end: 13.15 },
  pay: { start: 13.15, end: 18.95 },
  cta: { start: 18.95, end: 22.825 },
} as const;

// Strictly 4 subtle, non-overlapping transition hits (volume 0.16 - 0.18).
export const OUTLIER_SFX_CUES = [
  {
    id: "outlier-hook-whoosh",
    paths: ["outlier/sfx/whoosh.mp3", "outlier/sfx/whoosh-wind.mp3"],
    startSec: 0.0,
    durationFrames: 16,
    volume: 0.16,
  },
  {
    id: "outlier-website-click",
    paths: [
      "outlier/sfx/click.mp3",
      "outlier/sfx/mouse-click-by-ek6_VR0O6PL.mp3",
    ],
    startSec: 3.45,
    durationFrames: 10,
    volume: 0.18,
  },
  {
    id: "outlier-tasks-pop",
    paths: ["outlier/sfx/pop.mp3", "outlier/sfx/pop_7e9Is8L.mp3"],
    startSec: 9.65,
    durationFrames: 10,
    volume: 0.18,
  },
  {
    id: "outlier-cta-pop",
    paths: ["outlier/sfx/pop.mp3", "outlier/sfx/pop_7e9Is8L.mp3"],
    startSec: 18.95,
    durationFrames: 10,
    volume: 0.18,
  },
] as const;


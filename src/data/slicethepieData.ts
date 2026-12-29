import { ReelCaption } from "../types/reel";

export type SlicethepieShortProps = {
  audioDuration: number;
  captions: ReelCaption[];
};

export const SLICETHEPIE_AUDIO_DURATION = 19.772;

export const SLICETHEPIE_AUDIO_PATHS = [
  "slicethepie/audio/voiceover.wav",
  "slicethepie/audio/voiceover.mp3",
] as const;

export const SLICETHEPIE_SCENE_TIMES = {
  hook: { start: 0.0, end: 2.35 },
  website: { start: 2.35, end: 6.0 },
  howItWorks: { start: 6.0, end: 11.2 },
  payout: { start: 11.2, end: 17.4 },
  cta: { start: 17.4, end: 19.772 },
} as const;

// Strictly 4 subtle, non-overlapping transition hits (volume 0.16 - 0.18).
export const SLICETHEPIE_SFX_CUES = [
  {
    id: "slicethepie-hook-whoosh",
    paths: ["slicethepie/sfx/whoosh.mp3", "slicethepie/sfx/whoosh-wind.mp3"],
    startSec: 0.0,
    durationFrames: 16,
    volume: 0.16,
  },
  {
    id: "slicethepie-website-click",
    paths: [
      "slicethepie/sfx/click.mp3",
      "slicethepie/sfx/mouse-click-by-ek6_VR0O6PL.mp3",
    ],
    startSec: 2.35,
    durationFrames: 10,
    volume: 0.18,
  },
  {
    id: "slicethepie-steps-pop",
    paths: ["slicethepie/sfx/pop.mp3", "slicethepie/sfx/pop_7e9Is8L.mp3"],
    startSec: 7.44,
    durationFrames: 10,
    volume: 0.18,
  },
  {
    id: "slicethepie-cta-pop",
    paths: ["slicethepie/sfx/pop.mp3", "slicethepie/sfx/pop_7e9Is8L.mp3"],
    startSec: 17.45,
    durationFrames: 10,
    volume: 0.18,
  },
] as const;


import { ReelCaption } from "../types/reel";

export type GoKunaShortProps = {
  audioDuration: number;
  captions: ReelCaption[];
};

export const GOKUNA_AUDIO_DURATION = 22.326;

export const GOKUNA_AUDIO_PATHS = [
  "gokuna/audio/voiceover.wav",
  "gokuna/audio/voiceover.mp3",
] as const;

export const GOKUNA_SCENE_TIMES = {
  hook: { start: 0.0, end: 3.9 },
  website: { start: 3.9, end: 8.95 },
  howItWorks: { start: 8.95, end: 14.65 },
  training: { start: 14.65, end: 19.6 },
  cta: { start: 19.6, end: 22.326 },
} as const;

// Max 4 clean, trimmed, very low-volume SFX hits (0.16 - 0.18) with wide spacing.
export const GOKUNA_SFX_CUES = [
  {
    id: "gokuna-hook-whoosh",
    paths: ["gokuna/sfx/whoosh.mp3", "gokuna/sfx/whoosh-wind.mp3"],
    startSec: 0.0,
    durationFrames: 16,
    volume: 0.16,
  },
  {
    id: "gokuna-pay-chaching",
    paths: [
      "gokuna/sfx/cha-ching.mp3",
      "gokuna/sfx/cash-register-cha-ching-soundbible_oIN71m1.mp3",
    ],
    startSec: 5.84,
    durationFrames: 28,
    volume: 0.18,
  },
  {
    id: "gokuna-tasks-click",
    paths: [
      "gokuna/sfx/click.mp3",
      "gokuna/sfx/mouse-click-by-ek6_VR0O6PL.mp3",
    ],
    startSec: 8.95,
    durationFrames: 10,
    volume: 0.18,
  },
  {
    id: "gokuna-cta-pop",
    paths: ["gokuna/sfx/pop.mp3", "gokuna/sfx/pop_7e9Is8L.mp3"],
    startSec: 19.6,
    durationFrames: 10,
    volume: 0.18,
  },
] as const;


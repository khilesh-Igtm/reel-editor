import { ReelCaption } from "../types/reel";

export type ImmortalJellyfishShortProps = {
  audioDuration: number;
  captions: ReelCaption[];
};

export const JELLYFISH_AUDIO_DURATION = 23.023;

export const JELLYFISH_AUDIO_PATHS = [
  "immortal-jellyfish/audio/voiceover.wav",
  "immortal-jellyfish/audio/voiceover.mp3",
] as const;

export const JELLYFISH_SCENE_TIMES = {
  hook: { start: 0.0, end: 2.85 },
  identity: { start: 2.85, end: 7.2 },
  lifecycle: { start: 7.2, end: 12.6 },
  repeat: { start: 12.6, end: 15.65 },
  contrast: { start: 15.65, end: 20.65 },
  cta: { start: 20.65, end: 23.023 },
} as const;

// Strictly 4 subtle, non-overlapping transition hits (volume 0.16 - 0.18).
export const JELLYFISH_SFX_CUES = [
  {
    id: "jellyfish-hook-whoosh",
    paths: [
      "immortal-jellyfish/sfx/whoosh.mp3",
      "immortal-jellyfish/sfx/whoosh-wind.mp3",
    ],
    startSec: 0.0,
    durationFrames: 16,
    volume: 0.16,
  },
  {
    id: "jellyfish-identity-click",
    paths: [
      "immortal-jellyfish/sfx/click.mp3",
      "immortal-jellyfish/sfx/mouse-click-by-ek6_VR0O6PL.mp3",
    ],
    startSec: 2.85,
    durationFrames: 10,
    volume: 0.18,
  },
  {
    id: "jellyfish-repeat-pop",
    paths: ["immortal-jellyfish/sfx/pop.mp3", "immortal-jellyfish/sfx/pop_7e9Is8L.mp3"],
    startSec: 12.6,
    durationFrames: 10,
    volume: 0.18,
  },
  {
    id: "jellyfish-cta-pop",
    paths: ["immortal-jellyfish/sfx/pop.mp3", "immortal-jellyfish/sfx/pop_7e9Is8L.mp3"],
    startSec: 20.65,
    durationFrames: 10,
    volume: 0.18,
  },
] as const;

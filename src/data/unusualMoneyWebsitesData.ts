import { ReelCaption } from "../types/reel";

export type UnusualMoneyWebsitesProps = {
  audioDuration: number;
  captions: ReelCaption[];
};

export const UNUSUAL_AUDIO_DURATION = 25.834;

export const UNUSUAL_AUDIO_PATHS = [
  "unusual-money-websites/audio/voiceover.mp3",
  "money-webites/audio/voiceover.mp3",
] as const;

export const UNUSUAL_SCENE_TIMES = {
  hook: { start: 0.0, end: 3.55 },
  rumble: { start: 3.55, end: 11.2 },
  namingforce: { start: 11.2, end: 17.7 },
  preply: { start: 17.7, end: 22.3 },
  cta: { start: 22.3, end: 25.834 },
} as const;

export const UNUSUAL_SFX_CUES = [
  {
    id: "unusual-hook-whoosh",
    paths: [
      "unusual-money-websites/sfx/whoosh.mp3",
      "money-webites/sfx/whoosh-wind.mp3",
    ],
    startSec: 0.0,
    durationFrames: 18,
    volume: 0.19,
  },
  {
    id: "unusual-hook-pop",
    paths: [
      "unusual-money-websites/sfx/pop.mp3",
      "money-webites/sfx/pop_7e9Is8L.mp3",
    ],
    startSec: 2.4,
    durationFrames: 10,
    volume: 0.2,
  },
  {
    id: "unusual-rumble-click",
    paths: [
      "unusual-money-websites/sfx/click.mp3",
      "money-webites/sfx/mouse-click-by-ek6_VR0O6PL.mp3",
    ],
    startSec: 3.55,
    durationFrames: 10,
    volume: 0.22,
  },
  {
    id: "unusual-rumble-ting",
    paths: [
      "unusual-money-websites/sfx/ting.mp3",
      "money-webites/sfx/quick-ting.mp3",
    ],
    startSec: 8.4,
    durationFrames: 24,
    volume: 0.2,
  },
  {
    id: "unusual-namingforce-whoosh",
    paths: [
      "unusual-money-websites/sfx/whoosh.mp3",
      "money-webites/sfx/whoosh-wind.mp3",
    ],
    startSec: 11.2,
    durationFrames: 18,
    volume: 0.19,
  },
  {
    id: "unusual-namingforce-chaching",
    paths: [
      "unusual-money-websites/sfx/cha-ching.mp3",
      "money-webites/sfx/cash-register-cha-ching-soundbible_oIN71m1.mp3",
    ],
    startSec: 14.96,
    durationFrames: 34,
    volume: 0.22,
  },
  {
    id: "unusual-preply-whoosh",
    paths: [
      "unusual-money-websites/sfx/whoosh.mp3",
      "money-webites/sfx/whoosh-wind.mp3",
    ],
    startSec: 17.7,
    durationFrames: 18,
    volume: 0.19,
  },
  {
    id: "unusual-preply-pop",
    paths: [
      "unusual-money-websites/sfx/pop.mp3",
      "money-webites/sfx/pop_7e9Is8L.mp3",
    ],
    startSec: 20.78,
    durationFrames: 10,
    volume: 0.22,
  },
  {
    id: "unusual-cta-pop",
    paths: [
      "unusual-money-websites/sfx/pop.mp3",
      "money-webites/sfx/pop_7e9Is8L.mp3",
    ],
    startSec: 22.62,
    durationFrames: 10,
    volume: 0.22,
  },
] as const;

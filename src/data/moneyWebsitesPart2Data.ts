import { ReelCaption } from "../types/reel";

export type MoneyWebsitesPart2Props = {
  audioDuration: number;
  captions: ReelCaption[];
};

export const PART2_AUDIO_DURATION = 29.546;

export const PART2_AUDIO_PATHS = [
  "money-websites-part2/audio/voiceover.mp3",
  "money-webites/audio/voiceover.mp3",
] as const;

export const PART2_SCENE_TIMES = {
  hook: { start: 0.0, end: 3.6 },
  oneforma: { start: 3.6, end: 10.52 },
  pond5: { start: 10.52, end: 18.92 },
  gengo: { start: 18.92, end: 26.32 },
  cta: { start: 26.32, end: 29.546 },
} as const;

export const PART2_SFX_CUES = [
  {
    id: "part2-hook-whoosh",
    paths: [
      "money-websites-part2/sfx/whoosh.mp3",
      "money-webites/sfx/whoosh-wind.mp3",
    ],
    startSec: 0.0,
    volume: 0.28,
  },
  {
    id: "part2-oneforma-click",
    paths: [
      "money-websites-part2/sfx/click.mp3",
      "money-webites/sfx/mouse-click-by-ek6_VR0O6PL.mp3",
    ],
    startSec: 3.6,
    volume: 0.3,
  },
  {
    id: "part2-oneforma-ting",
    paths: [
      "money-websites-part2/sfx/ting.mp3",
      "money-webites/sfx/quick-ting.mp3",
    ],
    startSec: 7.24,
    volume: 0.3,
  },
  {
    id: "part2-pond5-whoosh",
    paths: [
      "money-websites-part2/sfx/whoosh.mp3",
      "money-webites/sfx/whoosh-wind.mp3",
    ],
    startSec: 10.52,
    volume: 0.28,
  },
  {
    id: "part2-pond5-chaching",
    paths: [
      "money-websites-part2/sfx/cha-ching.mp3",
      "money-webites/sfx/cash-register-cha-ching-soundbible_oIN71m1.mp3",
    ],
    startSec: 15.34,
    volume: 0.32,
  },
  {
    id: "part2-gengo-whoosh",
    paths: [
      "money-websites-part2/sfx/whoosh.mp3",
      "money-webites/sfx/whoosh-wind.mp3",
    ],
    startSec: 18.92,
    volume: 0.28,
  },
  {
    id: "part2-gengo-pop",
    paths: [
      "money-websites-part2/sfx/pop.mp3",
      "money-webites/sfx/pop_7e9Is8L.mp3",
    ],
    startSec: 22.44,
    volume: 0.32,
  },
  {
    id: "part2-cta-pop",
    paths: [
      "money-websites-part2/sfx/pop.mp3",
      "money-webites/sfx/pop_7e9Is8L.mp3",
    ],
    startSec: 26.35,
    volume: 0.32,
  },
] as const;


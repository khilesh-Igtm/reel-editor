import { ReelCaption } from "../types/reel";

export type BugcrowdShortProps = {
  audioDuration: number;
  captions: ReelCaption[];
};

export const BUGCROWD_AUDIO_DURATION = 24.01;

export const BUGCROWD_AUDIO_PATHS = [
  "bugcrowd/audio/narration-en-us_2.mp3",
] as const;

export const BUGCROWD_SCENE_TIMES = {
  hook: { start: 0.0, end: 3.6 },
  home: { start: 3.6, end: 9.4 },
  programs: { start: 9.4, end: 12.25 },
  rules: { start: 12.25, end: 16.0 },
  rewards: { start: 16.0, end: 21.35 },
  cta: { start: 21.35, end: 24.01 },
} as const;

// Strictly 4 clean, trimmed, low-volume transition/payoff hits across the reel
// to eliminate any audio overlap or voiceover stuttering.
export const BUGCROWD_SFX_CUES = [
  {
    id: "bugcrowd-hook-whoosh",
    paths: ["bugcrowd/sfx/whoosh.mp3", "bugcrowd/sfx/whoosh-wind.mp3"],
    startSec: 0.0,
    durationFrames: 16,
    volume: 0.16,
  },
  {
    id: "bugcrowd-programs-click",
    paths: [
      "bugcrowd/sfx/click.mp3",
      "bugcrowd/sfx/mouse-click-by-ek6_VR0O6PL.mp3",
    ],
    startSec: 9.4,
    durationFrames: 10,
    volume: 0.18,
  },
  {
    id: "bugcrowd-rewards-chaching",
    paths: [
      "bugcrowd/sfx/cha-ching.mp3",
      "bugcrowd/sfx/cash-register-cha-ching-soundbible_oIN71m1.mp3",
    ],
    startSec: 17.98,
    durationFrames: 30,
    volume: 0.18,
  },
  {
    id: "bugcrowd-cta-pop",
    paths: ["bugcrowd/sfx/pop.mp3", "bugcrowd/sfx/pop_7e9Is8L.mp3"],
    startSec: 21.35,
    durationFrames: 10,
    volume: 0.18,
  },
] as const;

import { ReelCaption } from "../types/reel";

export type SkillsMoneyWebsitesProps = {
  audioDuration: number;
  captions: ReelCaption[];
};

export const SKILLS_AUDIO_DURATION = 26.176;

export const SKILLS_AUDIO_PATHS = [
  "skills-money-websites/audio/voiceover.mp3",
  "money-webites/audio/voiceover.mp3",
] as const;

export const SKILLS_SCENE_TIMES = {
  hook: { start: 0.0, end: 5.45 },
  studypool: { start: 5.45, end: 11.4 },
  topcoder: { start: 11.4, end: 17.3 },
  gumroad: { start: 17.3, end: 23.35 },
  cta: { start: 23.35, end: 26.176 },
} as const;

export const SKILLS_SFX_CUES = [
  {
    id: "skills-hook-whoosh",
    paths: [
      "skills-money-websites/sfx/whoosh.mp3",
      "money-webites/sfx/whoosh-wind.mp3",
    ],
    startSec: 0.0,
    durationFrames: 18,
    volume: 0.19,
  },
  {
    id: "skills-hook-pop",
    paths: [
      "skills-money-websites/sfx/pop.mp3",
      "money-webites/sfx/pop_7e9Is8L.mp3",
    ],
    startSec: 2.25,
    durationFrames: 10,
    volume: 0.21,
  },
  {
    id: "skills-studypool-click",
    paths: [
      "skills-money-websites/sfx/click.mp3",
      "money-webites/sfx/mouse-click-by-ek6_VR0O6PL.mp3",
    ],
    startSec: 5.45,
    durationFrames: 10,
    volume: 0.22,
  },
  {
    id: "skills-studypool-chaching",
    paths: [
      "skills-money-websites/sfx/cha-ching.mp3",
      "money-webites/sfx/cash-register-cha-ching-soundbible_oIN71m1.mp3",
    ],
    startSec: 9.56,
    durationFrames: 34,
    volume: 0.22,
  },
  {
    id: "skills-topcoder-whoosh",
    paths: [
      "skills-money-websites/sfx/whoosh.mp3",
      "money-webites/sfx/whoosh-wind.mp3",
    ],
    startSec: 11.4,
    durationFrames: 18,
    volume: 0.19,
  },
  {
    id: "skills-topcoder-ting",
    paths: [
      "skills-money-websites/sfx/ting.mp3",
      "money-webites/sfx/quick-ting.mp3",
    ],
    startSec: 16.24,
    durationFrames: 24,
    volume: 0.2,
  },
  {
    id: "skills-gumroad-whoosh",
    paths: [
      "skills-money-websites/sfx/whoosh.mp3",
      "money-webites/sfx/whoosh-wind.mp3",
    ],
    startSec: 17.3,
    durationFrames: 18,
    volume: 0.19,
  },
  {
    id: "skills-gumroad-pop",
    paths: [
      "skills-money-websites/sfx/pop.mp3",
      "money-webites/sfx/pop_7e9Is8L.mp3",
    ],
    startSec: 22.4,
    durationFrames: 10,
    volume: 0.22,
  },
  {
    id: "skills-cta-pop",
    paths: [
      "skills-money-websites/sfx/pop.mp3",
      "money-webites/sfx/pop_7e9Is8L.mp3",
    ],
    startSec: 23.54,
    durationFrames: 10,
    volume: 0.22,
  },
] as const;


import { ReelCaption } from "../types/reel";

export type MoneyWebsitesProps = {
  audioDuration: number;
  captions: ReelCaption[];
};

export const MONEY_WEBSITES_AUDIO_DURATION = 29.291;

export const MONEY_SCENE_TIMES = {
  hook: { start: 0, end: 4.4 },
  utest: { start: 4.4, end: 10.45 },
  respondent: { start: 10.45, end: 20.3 },
  payhip: { start: 20.3, end: 26.6 },
  cta: { start: 26.6, end: 29.291 },
} as const;

export const MONEY_SFX_CUES = [
  {
    id: "hook-whoosh",
    paths: [
      "money-webites/sfx/whoosh-wind.mp3",
      "money-websites/sfx/whoosh.mp3",
    ],
    startSec: 0.0,
    volume: 0.28,
  },
  {
    id: "hook-buzzer",
    paths: [
      "money-webites/sfx/wrong-answer-buzzer.mp3",
      "money-websites/sfx/wrong-buzzer.mp3",
    ],
    startSec: 1.1,
    volume: 0.3,
  },
  {
    id: "utest-click",
    paths: [
      "money-webites/sfx/mouse-click-by-ek6_VR0O6PL.mp3",
      "money-websites/sfx/click.mp3",
    ],
    startSec: 4.4,
    volume: 0.32,
  },
  {
    id: "utest-ting",
    paths: [
      "money-webites/sfx/quick-ting.mp3",
      "money-websites/sfx/ting.mp3",
    ],
    startSec: 7.85,
    volume: 0.3,
  },
  {
    id: "respondent-whoosh",
    paths: [
      "money-webites/sfx/whoosh-wind.mp3",
      "money-websites/sfx/whoosh.mp3",
    ],
    startSec: 10.45,
    volume: 0.28,
  },
  {
    id: "respondent-chaching",
    paths: [
      "money-webites/sfx/cash-register-cha-ching-soundbible_oIN71m1.mp3",
      "money-websites/sfx/cha-ching.mp3",
    ],
    startSec: 18.1,
    volume: 0.3,
  },
  {
    id: "payhip-whoosh",
    paths: [
      "money-webites/sfx/whoosh-wind.mp3",
      "money-websites/sfx/whoosh.mp3",
    ],
    startSec: 20.3,
    volume: 0.28,
  },
  {
    id: "payhip-pop",
    paths: [
      "money-webites/sfx/pop_7e9Is8L.mp3",
      "money-websites/sfx/pop.mp3",
    ],
    startSec: 22.7,
    volume: 0.32,
  },
  {
    id: "cta-pop",
    paths: [
      "money-webites/sfx/pop_7e9Is8L.mp3",
      "money-websites/sfx/pop.mp3",
    ],
    startSec: 27.4,
    volume: 0.32,
  },
] as const;

export const MONEY_CAPTIONS: ReelCaption[] = [
  { word: "Forget", start: 0.0, end: 0.18 },
  { word: "Fiverr", start: 0.18, end: 0.7, highlight: true },
  { word: "and", start: 0.7, end: 0.82 },
  { word: "Upwork.", start: 0.82, end: 1.12, highlight: true },
  { word: "Here", start: 1.38, end: 1.46 },
  { word: "are", start: 1.46, end: 1.6 },
  { word: "three", start: 1.6, end: 1.78 },
  { word: "lesser-known", start: 1.78, end: 2.32 },
  { word: "websites", start: 2.32, end: 2.54 },
  { word: "where", start: 2.54, end: 3.0 },
  { word: "you", start: 3.0, end: 3.16 },
  { word: "can", start: 3.16, end: 3.32 },
  { word: "make", start: 3.32, end: 3.54 },
  { word: "money", start: 3.54, end: 3.78, highlight: true },
  { word: "online.", start: 3.78, end: 4.0 },
  { word: "uTest.", start: 5.12, end: 5.52, highlight: true },
  { word: "Get", start: 6.1, end: 6.18 },
  { word: "paid", start: 6.18, end: 6.4, highlight: true },
  { word: "to", start: 6.4, end: 6.62 },
  { word: "test", start: 6.62, end: 6.86 },
  { word: "apps", start: 6.86, end: 7.1 },
  { word: "and", start: 7.1, end: 7.24 },
  { word: "websites,", start: 7.24, end: 7.54 },
  { word: "find", start: 7.9, end: 8.24 },
  { word: "bugs,", start: 8.24, end: 8.44, highlight: true },
  { word: "and", start: 8.44, end: 8.74 },
  { word: "report", start: 8.74, end: 8.96 },
  { word: "them", start: 8.96, end: 9.28 },
  { word: "to", start: 9.28, end: 9.52 },
  { word: "companies.", start: 9.52, end: 9.74 },
  { word: "Respondent.", start: 11.1, end: 11.7, highlight: true },
  { word: "Companies", start: 12.12, end: 12.38 },
  { word: "pay", start: 12.38, end: 12.88, highlight: true },
  { word: "selected", start: 12.88, end: 13.18 },
  { word: "participants", start: 13.7, end: 13.84 },
  { word: "to", start: 13.84, end: 14.24 },
  { word: "share", start: 14.24, end: 14.46 },
  { word: "their", start: 14.46, end: 14.7 },
  { word: "opinions", start: 14.7, end: 15.0 },
  { word: "through", start: 15.0, end: 15.74 },
  { word: "research", start: 15.74, end: 16.02 },
  { word: "interviews.", start: 16.02, end: 16.42 },
  { word: "Some", start: 17.02, end: 17.12 },
  { word: "interviews", start: 17.12, end: 17.42 },
  { word: "pay", start: 17.42, end: 17.82 },
  { word: "up", start: 17.82, end: 17.98 },
  { word: "to", start: 17.98, end: 18.12 },
  { word: "$150", start: 18.12, end: 18.64, highlight: true },
  { word: "or", start: 18.64, end: 19.4 },
  { word: "more.", start: 19.4, end: 19.62 },
  { word: "Payhip.", start: 20.96, end: 21.04, highlight: true },
  { word: "Create", start: 21.6, end: 21.68 },
  { word: "digital", start: 21.68, end: 21.96 },
  { word: "products", start: 21.96, end: 22.34 },
  { word: "like", start: 22.34, end: 22.7 },
  { word: "ebooks", start: 22.7, end: 23.0, highlight: true },
  { word: "or", start: 23.0, end: 23.32 },
  { word: "templates", start: 23.32, end: 23.6, highlight: true },
  { word: "and", start: 23.6, end: 24.12 },
  { word: "sell", start: 24.12, end: 24.36 },
  { word: "them", start: 24.36, end: 24.62 },
  { word: "online", start: 24.62, end: 24.84 },
  { word: "without", start: 24.84, end: 25.22 },
  { word: "building", start: 25.22, end: 25.8 },
  { word: "your", start: 25.8, end: 25.98 },
  { word: "own", start: 25.98, end: 26.18 },
  { word: "website.", start: 26.18, end: 26.44 },
  { word: "Save", start: 27.4, end: 27.42, highlight: true },
  { word: "these", start: 27.42, end: 27.62 },
  { word: "websites", start: 27.62, end: 27.94 },
  { word: "and", start: 27.94, end: 28.22 },
  { word: "explore", start: 28.22, end: 28.54 },
  { word: "them", start: 28.54, end: 28.78 },
  { word: "later.", start: 28.78, end: 29.04 },
];

export const MONEY_WEBSITES_DEFAULT_PROPS: MoneyWebsitesProps = {
  audioDuration: MONEY_WEBSITES_AUDIO_DURATION,
  captions: MONEY_CAPTIONS,
};


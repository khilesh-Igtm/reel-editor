export type ReelSceneType =
  | "concept-card"
  | "code-box"
  | "stat-badge"
  | "comparison";

export type ReelTheme = "cyber" | "paper" | "editorial";

export type ReelSceneLayout =
  | "bizarre-hook"
  | "editorial-zoomquilt"
  | "editorial-calligrapher"
  | "editorial-babel"
  | "bizarre-cta"
  | "missing-hook"
  | "editorial-proxyium"
  | "editorial-openalternative"
  | "editorial-playphrase"
  | "missing-cta"
  | "creative-hook"
  | "editorial-silk"
  | "editorial-musiclab"
  | "editorial-spritecraft"
  | "creative-cta"
  | "detective-hook"
  | "editorial-wayback"
  | "editorial-manualslib"
  | "editorial-whatfontis"
  | "detective-cta"
  | "editorial-hook"
  | "editorial-cleanup"
  | "editorial-vocal"
  | "editorial-pairdrop"
  | "editorial-cta"
  | "school-boring-hook"
  | "human-benchmark"
  | "simbiotiks-3d"
  | "scale-of-universe"
  | "school-sites-cta"
  | "cheat-codes-hook"
  | "alternative-to"
  | "my-fridge-food"
  | "just-watch"
  | "cheat-codes-cta"
  | "bored-hook"
  | "quick-draw"
  | "patatap-synth"
  | "password-game"
  | "three-sites-cta"
  | "fake-real-hook"
  | "pointer-pointer"
  | "deep-sea-scroll"
  | "ancient-earth-globe"
  | "trying-first-cta"
  | "wish-hook"
  | "radio-garden"
  | "window-swap"
  | "ifixit-guide"
  | "bookmark-cta"
  | "cyber-hook"
  | "cybermap-browser"
  | "live-earth-hud"
  | "blacklight-scanner"
  | "cyber-cta"
  | "visibility-hook"
  | "old-rulebook"
  | "opportunity-radar"
  | "arrogant-vs-confident"
  | "stay-visible-outro"
  | "delusional-hook"
  | "optimist-flip"
  | "ras-radar"
  | "realism-breaker"
  | "delusional-outro"
  | "doomscroll-hook"
  | "connections-grid"
  | "murdle-board"
  | "fermi-meter"
  | "outro-cta"
  | "broll-with-sticker"
  | "collage-pop"
  | "split-screen"
  | "annotated-diagram"
  | "code-or-ui";

export type ReelStickerPosition =
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right"
  | "center";

export type ReelSticker = {
  label: string;
  emojiOrIcon?: string;
  position: ReelStickerPosition;
  delayFrames: number;
  rotation: number;
};

export type ReelCameraZoom = "zoom-in" | "zoom-out" | "pan-left" | "none";

export type ReelSfx = "pop" | "whoosh" | "crinkle" | "click" | "keypress" | "alert";

export type NarratorExpression =
  | "explaining"
  | "shocked"
  | "confident"
  | "thinking";

export type ReelCaption = {
  word: string;
  start: number;
  end: number;
  highlight?: boolean;
};

export type ReelScene = {
  id: string;
  start: number;
  end: number;
  layout: ReelSceneLayout;
  type?: ReelSceneType;
  title: string;
  subtitle?: string;
  codeOrPoints?: string[];
  badge?: string;
  mediaUrl?: string;
  stickers?: ReelSticker[];
  cameraZoom?: ReelCameraZoom;
  sfx?: ReelSfx;
  expression?: NarratorExpression;
};

export type ReelConfig = {
  theme?: ReelTheme;
  audioFile?: string;
  audioDuration?: number;
  captions: ReelCaption[];
  scenes: ReelScene[];
};

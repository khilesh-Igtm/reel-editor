export type ReelSceneType =
  | "concept-card"
  | "code-box"
  | "stat-badge"
  | "comparison";

export type ReelSceneLayout =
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

export type ReelSfx = "pop" | "whoosh" | "crinkle" | "click";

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
};

export type ReelConfig = {
  audioFile?: string;
  audioDuration?: number;
  captions: ReelCaption[];
  scenes: ReelScene[];
};

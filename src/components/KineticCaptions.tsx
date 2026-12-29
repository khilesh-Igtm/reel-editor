import React, { useMemo } from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ReelCaption, ReelTheme } from "../types/reel";
import { DISPLAY_FONT } from "../utils/fonts";

type CaptionGroup = {
  words: ReelCaption[];
  start: number;
  end: number;
  groupIndex: number;
};

const ENDS_PHRASE_REGEX = /[.?!,;:]$/;

/**
 * Groups word-level captions into crisp 2-3 word chunks for vertical Shorts readability.
 */
const groupCaptions = (captions: ReelCaption[]): CaptionGroup[] => {
  if (captions.length === 0) {
    return [];
  }

  const rawChunks: ReelCaption[][] = [];
  let currentChunk: ReelCaption[] = [];

  for (let i = 0; i < captions.length; i++) {
    const item = captions[i];
    currentChunk.push(item);

    const remaining = captions.length - 1 - i;
    const endsPhrase = ENDS_PHRASE_REGEX.test(item.word.trim());

    if (
      currentChunk.length >= 3 ||
      (currentChunk.length >= 2 && (endsPhrase || remaining === 2))
    ) {
      rawChunks.push(currentChunk);
      currentChunk = [];
    }
  }

  if (currentChunk.length > 0) {
    const prev = rawChunks[rawChunks.length - 1];
    if (currentChunk.length === 1 && prev && prev.length === 3) {
      const moved = prev.pop();
      if (moved) {
        currentChunk.unshift(moved);
      }
    }
    rawChunks.push(currentChunk);
  }

  return rawChunks.map((words, groupIndex) => {
    const first = words[0];
    const last = words[words.length - 1];
    const nextGroup = rawChunks[groupIndex + 1];

    const maxGapBridge = 0.5;
    const end =
      nextGroup && nextGroup[0].start - last.end <= maxGapBridge
        ? nextGroup[0].start
        : last.end + 0.18;

    return {
      words,
      start: first.start,
      end,
      groupIndex,
    };
  });
};

type WordTokenProps = {
  caption: ReelCaption;
  currentTime: number;
  fps: number;
  frame: number;
  theme: ReelTheme;
};

const WordToken: React.FC<WordTokenProps> = ({
  caption,
  currentTime,
  fps,
  frame,
  theme,
}) => {
  const isSpoken = currentTime >= caption.start && currentTime < caption.end;
  const hasBeenReached = currentTime >= caption.start;
  const isHighlighted = isSpoken || (Boolean(caption.highlight) && hasBeenReached);

  const wordStartFrame = Math.round(caption.start * fps);
  const framesSinceWordStart = Math.max(0, frame - wordStartFrame);

  const popSpring = hasBeenReached
    ? spring({
        frame: framesSinceWordStart,
        fps,
        config: {
          damping: 12,
          stiffness: 270,
          mass: 0.58,
        },
      })
    : 0;

  const wordScale = hasBeenReached
    ? isHighlighted
      ? interpolate(popSpring, [0, 0.7, 1], [0.88, 1.15, 1.1])
      : interpolate(popSpring, [0, 1], [0.94, 1.0])
    : 0.98;

  const isCyber = theme === "cyber";
  const isEditorial = theme === "editorial";

  const pillBg = isEditorial
    ? caption.highlight
      ? "#8B1E24"
      : "#18181B"
    : isCyber
      ? caption.highlight
        ? "#00FF9D"
        : "#FFE047"
      : "#FFE047";
  const textColor = isEditorial
    ? isHighlighted
      ? "#FFFFFF"
      : "#18181B"
    : isHighlighted
      ? "#070B14"
      : isCyber
        ? "#FFFFFF"
        : "#18181B";
  const strokeStyle = isHighlighted
    ? "0px transparent"
    : isEditorial
      ? "9px #F4F4F2"
      : isCyber
        ? "10px #050810"
        : "11px #FFFFFF";

  return (
    <span
      className="inline-flex items-center justify-center"
      style={{
        fontFamily: DISPLAY_FONT,
        fontWeight: 900,
        fontSize: 58,
        lineHeight: 1.16,
        letterSpacing: "-0.02em",
        color: textColor,
        backgroundColor: isHighlighted ? pillBg : "transparent",
        padding: isHighlighted ? "6px 20px" : "6px 4px",
        borderRadius: isHighlighted ? (isEditorial ? 12 : 16) : 0,
        border: isEditorial && isHighlighted ? "1.5px solid #18181B" : "none",
        boxShadow: isHighlighted
          ? isEditorial
            ? "3px 3px 0px #18181B"
            : isCyber
              ? `0 8px 24px ${caption.highlight ? "rgba(0, 255, 157, 0.38)" : "rgba(255, 224, 71, 0.35)"}, 0 0 0 2px rgba(255, 255, 255, 0.85)`
              : "0 8px 18px rgba(0, 0, 0, 0.18), 0 0 0 4px #FFFFFF"
          : "none",
        WebkitTextStroke: strokeStyle,
        paintOrder: "stroke fill",
        textShadow: isHighlighted || isEditorial
          ? "none"
          : isCyber
            ? "0 8px 22px rgba(0, 0, 0, 0.85)"
            : "0 6px 16px rgba(0, 0, 0, 0.16)",
        scale: wordScale,
      }}
    >
      {caption.word}
    </span>
  );
};

export type KineticCaptionsProps = {
  captions: ReelCaption[];
  theme?: ReelTheme;
};

export const KineticCaptions: React.FC<KineticCaptionsProps> = ({
  captions,
  theme = "paper",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const groups = useMemo(() => groupCaptions(captions), [captions]);
  const currentTime = frame / fps;

  const activeGroup = groups.find(
    (group) => currentTime >= group.start && currentTime < group.end,
  );

  if (!activeGroup) {
    return null;
  }

  const groupStartFrame = Math.round(activeGroup.start * fps);
  const groupLocalFrame = Math.max(0, frame - groupStartFrame);
  const groupSpring = spring({
    frame: groupLocalFrame,
    fps,
    config: { damping: 16, stiffness: 250, mass: 0.7 },
  });

  const groupOpacity = interpolate(groupLocalFrame, [0, 2], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const groupTranslateY = interpolate(groupSpring, [0, 1], [14, 0]);

  return (
    <div
      className="pointer-events-none absolute inset-x-0 z-40 flex justify-center"
      style={{
        bottom: 265,
        paddingLeft: 64,
        paddingRight: 315,
        opacity: groupOpacity,
        translate: `0px ${groupTranslateY}px`,
      }}
    >
      <div
        className="flex flex-wrap items-center justify-center text-center"
        style={{
          columnGap: 16,
          rowGap: 12,
          maxWidth: 700,
        }}
      >
        {activeGroup.words.map((caption, index) => (
          <WordToken
            key={`${caption.start}-${caption.word}-${index}`}
            caption={caption}
            currentTime={currentTime}
            fps={fps}
            frame={frame}
            theme={theme}
          />
        ))}
      </div>
    </div>
  );
};

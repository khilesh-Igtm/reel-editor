import React, { useMemo } from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ReelCaption } from "../types/reel";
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
};

const WordToken: React.FC<WordTokenProps> = ({
  caption,
  currentTime,
  fps,
  frame,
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

  return (
    <span
      className="inline-flex items-center justify-center"
      style={{
        fontFamily: DISPLAY_FONT,
        fontWeight: 900,
        fontSize: 64,
        lineHeight: 1.16,
        letterSpacing: "-0.02em",
        color: "#18181B",
        backgroundColor: isHighlighted ? "#FFE047" : "transparent",
        padding: isHighlighted ? "6px 20px" : "6px 4px",
        borderRadius: isHighlighted ? 18 : 0,
        boxShadow: isHighlighted
          ? "0 8px 18px rgba(0, 0, 0, 0.18), 0 0 0 4px #FFFFFF"
          : "none",
        WebkitTextStroke: isHighlighted ? "0px transparent" : "11px #FFFFFF",
        paintOrder: "stroke fill",
        textShadow: isHighlighted
          ? "none"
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
};

export const KineticCaptions: React.FC<KineticCaptionsProps> = ({
  captions,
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
        bottom: 270,
        padding: "0 70px",
        opacity: groupOpacity,
        translate: `0px ${groupTranslateY}px`,
      }}
    >
      <div
        className="flex flex-wrap items-center justify-center text-center"
        style={{
          columnGap: 18,
          rowGap: 12,
          maxWidth: 940,
        }}
      >
        {activeGroup.words.map((caption, index) => (
          <WordToken
            key={`${caption.start}-${caption.word}-${index}`}
            caption={caption}
            currentTime={currentTime}
            fps={fps}
            frame={frame}
          />
        ))}
      </div>
    </div>
  );
};

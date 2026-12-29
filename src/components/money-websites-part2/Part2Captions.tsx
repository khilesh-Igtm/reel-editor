import React, { useMemo } from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ReelCaption } from "../../types/reel";
import { DISPLAY_FONT } from "../../utils/fonts";

type CaptionChunk = {
  words: ReelCaption[];
  start: number;
  end: number;
};

const ENDS_SENTENCE_REGEX = /[.?!,;:]$/;

const buildPart2Chunks = (captions: ReelCaption[]): CaptionChunk[] => {
  if (captions.length === 0) {
    return [];
  }

  const rawChunks: ReelCaption[][] = [];
  let current: ReelCaption[] = [];

  for (let i = 0; i < captions.length; i++) {
    const item = captions[i];
    current.push(item);

    const remaining = captions.length - 1 - i;
    const endsPhrase = ENDS_SENTENCE_REGEX.test(item.word.trim());

    if (
      current.length >= 3 ||
      (current.length >= 2 && (endsPhrase || remaining === 2))
    ) {
      rawChunks.push(current);
      current = [];
    }
  }

  if (current.length > 0) {
    const prev = rawChunks[rawChunks.length - 1];
    if (current.length === 1 && prev && prev.length === 3) {
      const moved = prev.pop();
      if (moved) {
        current.unshift(moved);
      }
    }
    rawChunks.push(current);
  }

  return rawChunks.map((words, idx) => {
    const first = words[0];
    const last = words[words.length - 1];
    const next = rawChunks[idx + 1];
    const end =
      next && next[0].start - last.end <= 0.45
        ? next[0].start
        : last.end + 0.2;

    return {
      words,
      start: first.start,
      end,
    };
  });
};

export type Part2CaptionsProps = {
  captions: ReelCaption[];
};

/**
 * Synced yellow-highlighted bold captions positioned cleanly between the browser mockup / B-roll
 * area and the bottom-center avatar's head so nothing overlaps.
 */
export const Part2Captions: React.FC<Part2CaptionsProps> = ({ captions }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const chunks = useMemo(() => buildPart2Chunks(captions), [captions]);
  const currentTime = frame / fps;

  const activeChunk = chunks.find(
    (chunk) => currentTime >= chunk.start && currentTime < chunk.end,
  );

  if (!activeChunk) {
    return null;
  }

  const chunkStartFrame = Math.round(activeChunk.start * fps);
  const localFrame = Math.max(0, frame - chunkStartFrame);
  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: { damping: 16, stiffness: 250, mass: 0.7 },
  });

  return (
    <div
      className="pointer-events-none absolute inset-x-0 z-40 flex justify-center px-14"
      style={{
        bottom: 455,
        opacity:
          frame === 0
            ? 1
            : interpolate(localFrame, [0, 3], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
        translate: `0px ${interpolate(enterSpring, [0, 1], [10, 0])}px`,
      }}
    >
      <div
        className="flex flex-wrap items-center justify-center text-center"
        style={{
          columnGap: 14,
          rowGap: 10,
          maxWidth: 920,
        }}
      >
        {activeChunk.words.map((token, idx) => {
          const isSpoken =
            currentTime >= token.start && currentTime < token.end;
          const isReached = currentTime >= token.start;
          const isActive = isSpoken || (Boolean(token.highlight) && isReached);

          const tokenStartFrame = Math.round(token.start * fps);
          const tokenLocal = Math.max(0, frame - tokenStartFrame);
          const pop = isReached
            ? spring({
                frame: tokenLocal,
                fps,
                config: { damping: 12, stiffness: 275, mass: 0.56 },
              })
            : 0;

          const tokenScale = isReached
            ? isActive
              ? interpolate(pop, [0, 0.7, 1], [0.9, 1.12, 1.07])
              : interpolate(pop, [0, 1], [0.95, 1])
            : 0.98;

          const isKeyword = Boolean(token.highlight);
          const pillBg = "#FFE047";
          const pillText = isKeyword ? "#8B1E24" : "#18181B";

          return (
            <span
              key={`${token.start}-${token.word}-${idx}`}
              className="inline-flex items-center justify-center"
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 56,
                lineHeight: 1.14,
                letterSpacing: "-0.02em",
                color: isActive ? pillText : "#18181B",
                backgroundColor: isActive ? pillBg : "transparent",
                padding: isActive ? "6px 18px" : "6px 4px",
                borderRadius: isActive ? 14 : 0,
                border: isActive ? "1.5px solid #18181B" : "none",
                boxShadow: isActive ? "3px 3px 0px #18181B" : "none",
                WebkitTextStroke: isActive ? "0px transparent" : "9px #F4F4F2",
                paintOrder: "stroke fill",
                scale: tokenScale,
              }}
            >
              {token.word}
            </span>
          );
        })}
      </div>
    </div>
  );
};


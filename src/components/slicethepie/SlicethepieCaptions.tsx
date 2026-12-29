import React, { useMemo } from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ReelCaption } from "../../types/reel";
import { EDITORIAL_SANS_FONT } from "../../utils/editorialFonts";

type CaptionChunk = {
  words: ReelCaption[];
  start: number;
  end: number;
};

const ENDS_SENTENCE_REGEX = /[.?!,;:]$/;

/**
 * Groups synced captions into crisp 3-4 word Founder-Wise-style editorial phrases.
 */
const buildSlicethepieChunks = (captions: ReelCaption[]): CaptionChunk[] => {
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
      current.length >= 4 ||
      (current.length >= 3 && (endsPhrase || remaining === 2)) ||
      (current.length >= 2 && endsPhrase)
    ) {
      rawChunks.push(current);
      current = [];
    }
  }

  if (current.length > 0) {
    const prev = rawChunks[rawChunks.length - 1];
    if (current.length === 1 && prev && prev.length >= 3) {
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
        : last.end + 0.22;

    return {
      words,
      start: first.start,
      end,
    };
  });
};

export type SlicethepieCaptionsProps = {
  captions: ReelCaption[];
};

/**
 * Dark charcoal (#1A1A1A) pill captions with crisp white text and warm mustard
 * emphasis, centered cleanly in the bottom safe zone (bottom: 310px, 72px margins).
 */
export const SlicethepieCaptions: React.FC<SlicethepieCaptionsProps> = ({
  captions,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const chunks = useMemo(() => buildSlicethepieChunks(captions), [captions]);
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
    config: { damping: 16, stiffness: 255, mass: 0.68 },
  });

  return (
    <div
      className="pointer-events-none absolute inset-x-0 z-40 flex items-center justify-center"
      style={{
        bottom: 310,
        paddingLeft: 72,
        paddingRight: 72,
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
        className="inline-flex flex-wrap items-center justify-center rounded-2xl px-7 py-4 text-center"
        style={{
          backgroundColor: "#1A1A1A",
          border: "1.5px solid #222222",
          boxShadow: "0 12px 28px rgba(26, 26, 26, 0.16)",
          columnGap: 12,
          rowGap: 6,
          maxWidth: 936,
        }}
      >
        {activeChunk.words.map((token, idx) => {
          const isSpoken =
            currentTime >= token.start && currentTime < token.end;
          const isReached = currentTime >= token.start;
          const isKeyword = Boolean(token.highlight);

          const tokenStartFrame = Math.round(token.start * fps);
          const tokenLocal = Math.max(0, frame - tokenStartFrame);
          const pop = isReached
            ? spring({
                frame: tokenLocal,
                fps,
                config: { damping: 13, stiffness: 265, mass: 0.56 },
              })
            : 0;

          const wordScale = isSpoken
            ? interpolate(pop, [0, 0.7, 1], [0.96, 1.09, 1.05])
            : 1;

          return (
            <span
              key={`${token.start}-${token.word}-${idx}`}
              className="inline-block"
              style={{
                fontFamily: EDITORIAL_SANS_FONT,
                fontWeight: isSpoken || isKeyword ? 800 : 700,
                fontSize: 46,
                lineHeight: 1.18,
                letterSpacing: "-0.02em",
                color: isSpoken
                  ? "#F6C945"
                  : isKeyword && isReached
                    ? "#F4A261"
                    : "#FFFFFF",
                scale: wordScale,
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


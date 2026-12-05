import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";
import { CutoutElement } from "../CutoutElement";

type TileItem = {
  word: string;
  isSolvedGroup: boolean;
  tapFrame: number;
};

const TILES: readonly TileItem[] = [
  { word: "APPLE", isSolvedGroup: false, tapFrame: 999 },
  { word: "PYTHON", isSolvedGroup: true, tapFrame: 42 },
  { word: "MANGO", isSolvedGroup: false, tapFrame: 999 },
  { word: "JAVA", isSolvedGroup: true, tapFrame: 56 },
  { word: "VENUS", isSolvedGroup: false, tapFrame: 999 },
  { word: "SWIFT", isSolvedGroup: true, tapFrame: 70 },
  { word: "DRUM", isSolvedGroup: false, tapFrame: 999 },
  { word: "GRAPE", isSolvedGroup: false, tapFrame: 999 },
  { word: "RUST", isSolvedGroup: true, tapFrame: 84 },
  { word: "MARS", isSolvedGroup: false, tapFrame: 999 },
  { word: "PEACH", isSolvedGroup: false, tapFrame: 999 },
  { word: "HARP", isSolvedGroup: false, tapFrame: 999 },
  { word: "SATURN", isSolvedGroup: false, tapFrame: 999 },
  { word: "FLUTE", isSolvedGroup: false, tapFrame: 999 },
  { word: "MERCURY", isSolvedGroup: false, tapFrame: 999 },
  { word: "BASS", isSolvedGroup: false, tapFrame: 999 },
];

const REMAINING_TILES = TILES.filter((t) => !t.isSolvedGroup);

export const ConnectionsGrid: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const SOLVE_FRAME = 108;
  const isSolved = frame >= SOLVE_FRAME;

  const badgeSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.75 },
  });

  const solvedBannerSpring = spring({
    frame: Math.max(0, frame - SOLVE_FRAME),
    fps,
    config: { damping: 12, stiffness: 210, mass: 0.8 },
  });

  const trickyPillDelay = 175;
  const trickyLocal = Math.max(0, frame - trickyPillDelay);
  const trickySpring = spring({
    frame: trickyLocal,
    fps,
    config: { damping: 12, stiffness: 230, mass: 0.7 },
  });

  return (
    <div
      className="absolute inset-x-0 flex flex-col items-center"
      style={{ top: 155, paddingLeft: 64, paddingRight: 64 }}
    >
      {/* Top Badge */}
      <div
        className="mb-6 flex items-center gap-3 rounded-full px-8 py-3.5"
        style={{
          backgroundColor: "#18181B",
          border: "5px solid #FFFFFF",
          boxShadow: "0 14px 28px rgba(0, 0, 0, 0.18)",
          scale: interpolate(badgeSpring, [0, 1], [0.75, 1]),
        }}
      >
        <span
          style={{
            fontFamily: DISPLAY_FONT,
            fontWeight: 900,
            fontSize: 28,
            letterSpacing: "0.08em",
            color: "#FFE047",
          }}
        >
          #1 • CONNECTIONS
        </span>
      </div>

      {/* Main Connections Game UI Card */}
      <CutoutElement
        className="w-full"
        style={{ maxWidth: 940 }}
        entranceDirection="bottom"
        borderRadius={32}
      >
        <div
          className="flex flex-col gap-5 p-8"
          style={{ backgroundColor: "#FFFDF8" }}
        >
          {/* Game Header */}
          <div className="flex items-center justify-between border-b-2 pb-4" style={{ borderColor: "#EAE4D7" }}>
            <span
              style={{
                fontFamily: BODY_FONT,
                fontWeight: 700,
                fontSize: 26,
                color: "#3F3F46",
              }}
            >
              Create four groups of four!
            </span>
            <span
              className="rounded-full px-4 py-1.5"
              style={{
                backgroundColor: isSolved ? "#DCFCE7" : "#F4EFE6",
                color: isSolved ? "#15803D" : "#52525B",
                fontFamily: MONO_FONT,
                fontWeight: 700,
                fontSize: 20,
              }}
            >
              {isSolved ? "1 / 4 SOLVED ✓" : "16 WORDS"}
            </span>
          </div>

          {/* Solved Category Banner (locks in at top when 4 tiles connect) */}
          {isSolved ? (
            <div
              className="flex flex-col items-center justify-center rounded-2xl px-6 py-5 text-center"
              style={{
                background:
                  "linear-gradient(135deg, #F9DF6D 0%, #A0C35A 100%)",
                border: "3px solid #18181B",
                boxShadow: "0 6px 0 #18181B",
                scale: interpolate(solvedBannerSpring, [0, 1], [0.85, 1]),
                opacity: interpolate(
                  Math.max(0, frame - SOLVE_FRAME),
                  [0, 4],
                  [0, 1],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                ),
              }}
            >
              <span
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontWeight: 900,
                  fontSize: 30,
                  letterSpacing: "0.04em",
                  color: "#18181B",
                }}
              >
                PROGRAMMING LANGUAGES
              </span>
              <span
                className="mt-1"
                style={{
                  fontFamily: BODY_FONT,
                  fontWeight: 700,
                  fontSize: 24,
                  color: "#18181B",
                }}
              >
                PYTHON, JAVA, SWIFT, RUST
              </span>
            </div>
          ) : null}

          {/* 4x4 Grid (or 4x3 remaining after group locks into banner) */}
          <div className="grid grid-cols-4 gap-3.5">
            {(isSolved ? REMAINING_TILES : TILES).map((tile) => {
              const isSelected = !isSolved && frame >= tile.tapFrame;
              const tapLocal = Math.max(0, frame - tile.tapFrame);
              const tapSpring = isSelected
                ? spring({
                    frame: tapLocal,
                    fps,
                    config: { damping: 12, stiffness: 280, mass: 0.6 },
                  })
                : 0;

              const tileScale = isSelected
                ? interpolate(tapSpring, [0, 0.5, 1], [1, 1.09, 1])
                : 1;

              return (
                <div
                  key={tile.word}
                  className="flex h-28 items-center justify-center rounded-2xl px-2 text-center"
                  style={{
                    backgroundColor: isSelected ? "#5A594E" : "#EFEFE6",
                    border: isSelected
                      ? "3px solid #18181B"
                      : "2px solid #DDD8C8",
                    boxShadow: isSelected
                      ? "0 5px 0 #18181B"
                      : "0 3px 0 rgba(0,0,0,0.06)",
                    scale: tileScale,
                  }}
                >
                  <span
                    style={{
                      fontFamily: DISPLAY_FONT,
                      fontWeight: 800,
                      fontSize: tile.word.length > 6 ? 22 : 26,
                      letterSpacing: "0.02em",
                      color: isSelected ? "#FFFFFF" : "#18181B",
                    }}
                  >
                    {tile.word}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Bottom "Surprisingly Tricky" Callout Pill */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-2">
              <span
                style={{
                  fontFamily: BODY_FONT,
                  fontWeight: 600,
                  fontSize: 22,
                  color: "#71717A",
                }}
              >
                Mistakes remaining:
              </span>
              <div className="flex gap-2">
                {[0, 1, 2, 3].map((dot) => (
                  <span
                    key={dot}
                    className="h-4 w-4 rounded-full"
                    style={{ backgroundColor: "#5A594E" }}
                  />
                ))}
              </div>
            </div>

            <div
              className="rounded-full px-5 py-2"
              style={{
                backgroundColor: "#FFE047",
                border: "3px solid #18181B",
                fontFamily: DISPLAY_FONT,
                fontWeight: 800,
                fontSize: 22,
                color: "#18181B",
                scale: interpolate(trickySpring, [0, 1], [0.5, 1]),
                opacity: interpolate(trickyLocal, [0, 4], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              Surprisingly Tricky 🤯
            </div>
          </div>
        </div>
      </CutoutElement>
    </div>
  );
};


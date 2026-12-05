import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";
import { CutoutElement } from "../CutoutElement";

const CLUE_CARDS = [
  {
    step: "CLUE 01",
    text: "🕵️ WHO? — Suspects",
    detail: "Dame Obsidian · Baron Silver · Chef Noir",
    delayFrames: 20,
    accent: "#FFE047",
  },
  {
    step: "CLUE 02",
    text: "📍 WHERE? — Library",
    detail: "Locked reading room · Midnight alibi",
    delayFrames: 68,
    accent: "#22D3EE",
  },
  {
    step: "CLUE 03",
    text: "🔍 HOW? — Logic Grid",
    detail: "Cross-check clues to rule out suspects",
    delayFrames: 114,
    accent: "#A7F3D0",
  },
] as const;

const MINI_GRID_CELLS = [
  { label: "✕", active: false, delay: 126 },
  { label: "✓", active: true, delay: 136 },
  { label: "✕", active: false, delay: 144 },
  { label: "✓", active: true, delay: 152 },
  { label: "✕", active: false, delay: 160 },
  { label: "✕", active: false, delay: 168 },
] as const;

export const MurdleBoard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.75 },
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
          #2 • MURDLE
        </span>
      </div>

      {/* Detective Dossier Folder Card */}
      <CutoutElement
        className="w-full"
        style={{ maxWidth: 940 }}
        entranceDirection="bottom"
        borderRadius={32}
      >
        <div
          className="flex flex-col gap-5 p-9"
          style={{
            backgroundColor: "#FBF4E4",
            backgroundImage:
              "radial-gradient(rgba(120, 95, 60, 0.12) 1.5px, transparent 1.5px)",
            backgroundSize: "24px 24px",
          }}
        >
          {/* Case File Header */}
          <div
            className="flex items-center justify-between border-b-2 pb-4"
            style={{ borderColor: "#DFD3B8" }}
          >
            <div className="flex flex-col">
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 700,
                  fontSize: 20,
                  color: "#78716C",
                }}
              >
                CASE DOSSIER // DAILY MYSTERY
              </span>
              <span
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontWeight: 900,
                  fontSize: 40,
                  color: "#18181B",
                }}
              >
                Mini Murder Mystery
              </span>
            </div>

            <span
              className="rounded-xl px-4 py-2 uppercase"
              style={{
                border: "4px solid #DC2626",
                color: "#DC2626",
                fontFamily: MONO_FONT,
                fontWeight: 800,
                fontSize: 20,
                rotate: "-6deg",
              }}
            >
              TOP SECRET
            </span>
          </div>

          {/* 3 Sequential Cutout Clue Cards */}
          <div className="flex flex-col gap-4">
            {CLUE_CARDS.map((clue) => {
              const local = Math.max(0, frame - clue.delayFrames);
              const pop = spring({
                frame: local,
                fps,
                config: { damping: 14, stiffness: 220, mass: 0.78 },
              });

              return (
                <div
                  key={clue.step}
                  className="flex items-center justify-between rounded-2xl px-6 py-5"
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: "4px solid #18181B",
                    boxShadow: "0 7px 0 #18181B",
                    scale: interpolate(pop, [0, 1], [0.82, 1]),
                    translate: `${interpolate(pop, [0, 1], [-48, 0])}px 0px`,
                    opacity: interpolate(local, [0, 4], [0, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }),
                  }}
                >
                  <div className="flex flex-col gap-1">
                    <span
                      style={{
                        fontFamily: DISPLAY_FONT,
                        fontWeight: 900,
                        fontSize: 34,
                        color: "#18181B",
                      }}
                    >
                      {clue.text}
                    </span>
                    <span
                      style={{
                        fontFamily: BODY_FONT,
                        fontWeight: 600,
                        fontSize: 23,
                        color: "#52525B",
                      }}
                    >
                      {clue.detail}
                    </span>
                  </div>

                  <span
                    className="shrink-0 rounded-xl px-4 py-2"
                    style={{
                      backgroundColor: clue.accent,
                      border: "3px solid #18181B",
                      fontFamily: MONO_FONT,
                      fontWeight: 800,
                      fontSize: 18,
                      color: "#18181B",
                    }}
                  >
                    {clue.step}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Mini Deduction Logic Grid Preview */}
          <div
            className="mt-1 flex items-center justify-between rounded-2xl px-6 py-4"
            style={{
              backgroundColor: "#EFE6D0",
              border: "2px solid #D6C7A9",
            }}
          >
            <span
              style={{
                fontFamily: MONO_FONT,
                fontWeight: 700,
                fontSize: 21,
                color: "#44403C",
              }}
            >
              DEDUCTION MATRIX
            </span>
            <div className="grid grid-cols-6 gap-2.5">
              {MINI_GRID_CELLS.map((cell, idx) => {
                const cellLocal = Math.max(0, frame - cell.delay);
                const cellPop = spring({
                  frame: cellLocal,
                  fps,
                  config: { damping: 12, stiffness: 260, mass: 0.6 },
                });
                const isRevealed = frame >= cell.delay;

                return (
                  <div
                    key={idx}
                    className="flex h-12 w-12 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: isRevealed
                        ? cell.active
                          ? "#22C55E"
                          : "#FFFFFF"
                        : "#E5DAC0",
                      border: "3px solid #18181B",
                      fontFamily: DISPLAY_FONT,
                      fontWeight: 900,
                      fontSize: 24,
                      color: cell.active ? "#FFFFFF" : "#DC2626",
                      scale: isRevealed
                        ? interpolate(cellPop, [0, 1], [0.5, 1])
                        : 1,
                    }}
                  >
                    {isRevealed ? cell.label : ""}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </CutoutElement>
    </div>
  );
};


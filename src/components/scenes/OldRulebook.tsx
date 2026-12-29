import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";
import { CutoutElement } from "../CutoutElement";

const RULE_ITEMS = [
  {
    text: "1. Stay Humble",
    delayFrames: 36,
    strikeStart: 114,
    rotation: -2.2,
    top: 325,
    left: 68,
  },
  {
    text: "2. Work in Silence",
    delayFrames: 60,
    strikeStart: 122,
    rotation: 1.8,
    top: 520,
    left: 116,
  },
  {
    text: "3. Wait to Be Noticed",
    delayFrames: 86,
    strikeStart: 130,
    rotation: -1.6,
    top: 715,
    left: 72,
  },
] as const;

export const OldRulebook: React.FC = () => {
  const frame = useCurrentFrame();

  // Animated curved SVG bracket connecting crossed-out items to MYTH ❌ stamp
  const arrowDraw = interpolate(frame, [132, 152], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      {/* Top-left floating header sticker */}
      <div className="absolute" style={{ top: 145, left: 60 }}>
        <CutoutElement
          delayFrames={2}
          entranceDirection="left"
          baseRotationDeg={-3}
          borderRadius={999}
          borderWidth={6}
        >
          <div className="px-7 py-3.5" style={{ backgroundColor: "#18181B" }}>
            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 28,
                letterSpacing: "0.06em",
                color: "#FFE047",
              }}
            >
              OLD RULEBOOK 📜
            </span>
          </div>
        </CutoutElement>
      </div>

      {/* Top-right floating mini-sticker */}
      <div className="absolute" style={{ top: 168, right: 56 }}>
        <CutoutElement
          delayFrames={18}
          entranceDirection="pop"
          baseRotationDeg={5}
          borderRadius={999}
          borderWidth={6}
        >
          <div className="px-6 py-3" style={{ backgroundColor: "#E4DFD3" }}>
            <span
              style={{
                fontFamily: MONO_FONT,
                fontWeight: 800,
                fontSize: 22,
                color: "#52525B",
              }}
            >
              OUTDATED ADVICE
            </span>
          </div>
        </CutoutElement>
      </div>

      {/* 3 Sequential Crumpled Checklist Stickers */}
      {RULE_ITEMS.map((item) => {
        const strikeProgress = interpolate(
          frame,
          [item.strikeStart, item.strikeStart + 14],
          [0, 1],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        );

        return (
          <div
            key={item.text}
            className="absolute"
            style={{ top: item.top, left: item.left, width: 830 }}
          >
            <CutoutElement
              delayFrames={item.delayFrames}
              entranceDirection="left"
              baseRotationDeg={item.rotation}
              borderRadius={28}
              paperTexture
            >
              <div
                className="relative flex items-center justify-between px-9 py-7"
                style={{
                  backgroundColor: "#FAF5E8",
                  opacity: interpolate(strikeProgress, [0, 1], [1, 0.68]),
                }}
              >
                <span
                  style={{
                    fontFamily: DISPLAY_FONT,
                    fontWeight: 900,
                    fontSize: 44,
                    color: "#27272A",
                  }}
                >
                  {item.text}
                </span>
                <span
                  className="rounded-xl px-4 py-1.5"
                  style={{
                    backgroundColor: strikeProgress > 0.4 ? "#FEE2E2" : "#E4DFD3",
                    color: strikeProgress > 0.4 ? "#DC2626" : "#52525B",
                    fontFamily: MONO_FONT,
                    fontWeight: 800,
                    fontSize: 19,
                  }}
                >
                  {strikeProgress > 0.4 ? "BROKEN" : "RULE"}
                </span>

                {/* Animated red marker strikethrough */}
                <svg
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  viewBox="0 0 830 110"
                  fill="none"
                >
                  <path
                    d="M 28 58 Q 415 44 802 60"
                    stroke="#DC2626"
                    strokeWidth="12"
                    strokeLinecap="round"
                    pathLength={1}
                    strokeDasharray="1"
                    strokeDashoffset={1 - strikeProgress}
                  />
                </svg>
              </div>
            </CutoutElement>
          </div>
        );
      })}

      {/* Hand-drawn arrow pointing to MYTH ❌ stamp */}
      <svg
        className="pointer-events-none absolute"
        style={{ top: 865, left: 260 }}
        width="160"
        height="130"
        viewBox="0 0 160 130"
        fill="none"
      >
        <path
          d="M 40 12 C 38 66, 72 98, 130 104"
          stroke="#DC2626"
          strokeWidth="8"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={arrowDraw}
        />
        <path
          d="M 106 86 L 136 105 L 106 122"
          stroke="#DC2626"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={arrowDraw}
        />
      </svg>

      {/* Bold MYTH ❌ Stamp */}
      <div className="absolute" style={{ top: 920, right: 86 }}>
        <CutoutElement
          delayFrames={122}
          entranceDirection="pop"
          baseRotationDeg={-4}
          borderRadius={24}
        >
          <div
            className="px-10 py-5"
            style={{
              backgroundColor: "#FFFFFF",
              border: "6px solid #DC2626",
            }}
          >
            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 48,
                letterSpacing: "0.06em",
                color: "#DC2626",
              }}
            >
              MYTH ❌
            </span>
          </div>
        </CutoutElement>
      </div>
    </AbsoluteFill>
  );
};


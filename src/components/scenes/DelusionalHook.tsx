import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";
import { CutoutElement } from "../CutoutElement";

export const DelusionalHook: React.FC = () => {
  const frame = useCurrentFrame();

  // Hand-drawn slash over REALITY CHECK on "delusional" (~frame 32..50)
  const strikeProgress = interpolate(frame, [32, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Hand-drawn curved arrow connecting REALITY CHECK -> FUTURE VISION (~frame 38..62)
  const arrowProgress = interpolate(frame, [38, 62], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      {/* Top-left floating badge */}
      <div className="absolute" style={{ top: 145, left: 60 }}>
        <CutoutElement
          delayFrames={2}
          entranceDirection="left"
          baseRotationDeg={-3}
          borderRadius={999}
          borderWidth={6}
        >
          <div
            className="px-7 py-3.5"
            style={{ backgroundColor: "#18181B" }}
          >
            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 27,
                letterSpacing: "0.06em",
                color: "#FFE047",
              }}
            >
              DELUSIONAL MINDSET 🧠
            </span>
          </div>
        </CutoutElement>
      </div>

      {/* Top-right floating mini-sticker */}
      <div className="absolute" style={{ top: 165, right: 56 }}>
        <CutoutElement
          delayFrames={18}
          entranceDirection="pop"
          baseRotationDeg={5}
          borderRadius={999}
          borderWidth={6}
        >
          <div
            className="px-6 py-3"
            style={{ backgroundColor: "#22D3EE" }}
          >
            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 24,
                color: "#18181B",
              }}
            >
              NO LIMITS ⚡
            </span>
          </div>
        </CutoutElement>
      </div>

      {/* Floating REALITY CHECK ❌ Cutout Sticker */}
      <div className="absolute" style={{ top: 315, left: 72, width: 760 }}>
        <CutoutElement
          delayFrames={8}
          entranceDirection="left"
          baseRotationDeg={-2.5}
          borderRadius={30}
        >
          <div
            className="relative flex flex-col gap-2 px-9 py-8"
            style={{ backgroundColor: "#FEF2F2" }}
          >
            <div className="flex items-center justify-between">
              <span
                className="rounded-xl px-4 py-1.5 uppercase"
                style={{
                  backgroundColor: "#DC2626",
                  color: "#FFFFFF",
                  fontFamily: DISPLAY_FONT,
                  fontWeight: 900,
                  fontSize: 24,
                }}
              >
                REALITY CHECK ❌
              </span>
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 700,
                  fontSize: 18,
                  color: "#B91C1C",
                }}
              >
                OLD RULE
              </span>
            </div>
            <span
              style={{
                fontFamily: BODY_FONT,
                fontWeight: 800,
                fontSize: 34,
                color: "#7F1D1D",
              }}
            >
              Play small • Expect average
            </span>

            {/* Animated hand-drawn red slash */}
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 760 170"
              fill="none"
            >
              <path
                d="M 28 86 Q 380 74 732 90"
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

      {/* Hand-drawn SVG Curved Arrow directly on Paper Canvas */}
      <svg
        className="pointer-events-none absolute"
        style={{ top: 490, right: 110 }}
        width="230"
        height="190"
        viewBox="0 0 230 190"
        fill="none"
      >
        <path
          d="M 120 12 C 195 36, 200 122, 128 164"
          stroke="#18181B"
          strokeWidth="8"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={arrowProgress}
        />
        <path
          d="M 148 142 L 122 168 L 158 176"
          stroke="#18181B"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={arrowProgress}
        />
      </svg>

      {/* Mid-left floating mini-sticker */}
      <div className="absolute" style={{ top: 560, left: 64 }}>
        <CutoutElement
          delayFrames={64}
          entranceDirection="pop"
          baseRotationDeg={-6}
          borderRadius={999}
          borderWidth={6}
        >
          <div
            className="px-6 py-3"
            style={{ backgroundColor: "#FFFDF8" }}
          >
            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 25,
                color: "#18181B",
              }}
            >
              10x Vision 🚀
            </span>
          </div>
        </CutoutElement>
      </div>

      {/* Floating FUTURE VISION ✨ Hero Cutout Sticker */}
      <div className="absolute" style={{ top: 690, right: 64, width: 830 }}>
        <CutoutElement
          delayFrames={40}
          entranceDirection="right"
          baseRotationDeg={1.8}
          borderRadius={34}
        >
          <div
            className="flex flex-col gap-3 px-10 py-9"
            style={{ backgroundColor: "#FFE047" }}
          >
            <div className="flex items-center justify-between">
              <span
                className="rounded-xl px-5 py-1.5 uppercase"
                style={{
                  backgroundColor: "#18181B",
                  color: "#FFE047",
                  fontFamily: DISPLAY_FONT,
                  fontWeight: 900,
                  fontSize: 26,
                }}
              >
                FUTURE VISION ✨
              </span>
              <span
                className="rounded-full px-4 py-1"
                style={{
                  backgroundColor: "#22C55E",
                  color: "#FFFFFF",
                  fontFamily: MONO_FONT,
                  fontWeight: 800,
                  fontSize: 18,
                }}
              >
                ACTIVE
              </span>
            </div>
            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 44,
                lineHeight: 1.12,
                color: "#18181B",
              }}
            >
              Irrational Self-Belief
            </span>
            <span
              style={{
                fontFamily: BODY_FONT,
                fontWeight: 700,
                fontSize: 29,
                color: "#27272A",
              }}
            >
              Build the future before anyone sees it.
            </span>
          </div>
        </CutoutElement>
      </div>

      {/* Lower-left floating reaction sticker ("people actually think you're crazy") */}
      <div className="absolute" style={{ top: 1030, left: 68 }}>
        <CutoutElement
          delayFrames={96}
          entranceDirection="pop"
          baseRotationDeg={-2.5}
          borderRadius={999}
          borderWidth={7}
        >
          <div
            className="px-8 py-4"
            style={{ backgroundColor: "#FF4D4D" }}
          >
            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 32,
                color: "#FFFFFF",
              }}
            >
              “They’ll think you’re crazy” 🤯
            </span>
          </div>
        </CutoutElement>
      </div>
    </AbsoluteFill>
  );
};

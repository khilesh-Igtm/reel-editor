import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";
import { CutoutElement } from "../CutoutElement";

export const OptimistFlip: React.FC = () => {
  const frame = useCurrentFrame();

  const FLIP_START = 88;
  const FLIP_MID = 98;
  const FLIP_END = 112;
  const isFlipped = frame >= FLIP_MID;

  const flipScaleY =
    frame < FLIP_START
      ? 1
      : frame < FLIP_MID
        ? interpolate(frame, [FLIP_START, FLIP_MID], [1, 0.06], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.in(Easing.quad),
          })
        : interpolate(frame, [FLIP_MID, FLIP_END], [0.06, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.back(1.3)),
          });

  const arrowDraw = interpolate(frame, [52, 92], [1, 0], {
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
          baseRotationDeg={-2.5}
          borderRadius={999}
          borderWidth={6}
        >
          <div className="px-7 py-3.5" style={{ backgroundColor: "#18181B" }}>
            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 27,
                letterSpacing: "0.06em",
                color: "#FFE047",
              }}
            >
              THE OPTIMIST FILTER ✨
            </span>
          </div>
        </CutoutElement>
      </div>

      {/* Top-right floating mini-sticker */}
      <div className="absolute" style={{ top: 165, right: 58 }}>
        <CutoutElement
          delayFrames={28}
          entranceDirection="pop"
          baseRotationDeg={5}
          borderRadius={999}
          borderWidth={6}
        >
          <div className="px-6 py-3" style={{ backgroundColor: "#FFE047" }}>
            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 24,
                color: "#18181B",
              }}
            >
              100% REFRAME 🔄
            </span>
          </div>
        </CutoutElement>
      </div>

      {/* Floating BEFORE Tag: SETBACK */}
      <div className="absolute" style={{ top: 300, left: 68 }}>
        <CutoutElement
          delayFrames={12}
          entranceDirection="left"
          baseRotationDeg={-4}
          borderRadius={26}
        >
          <div
            className="flex items-center gap-4 px-8 py-5"
            style={{ backgroundColor: "#FEE2E2" }}
          >
            <span
              className="rounded-xl px-4 py-1.5"
              style={{
                backgroundColor: "#DC2626",
                color: "#FFFFFF",
                fontFamily: MONO_FONT,
                fontWeight: 800,
                fontSize: 20,
              }}
            >
              INPUT
            </span>
            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 36,
                color: "#7F1D1D",
              }}
            >
              FAILURE / SETBACK ❌
            </span>
          </div>
        </CutoutElement>
      </div>

      {/* Hand-drawn SVG Transformation Arrow directly on Paper Canvas */}
      <svg
        className="pointer-events-none absolute"
        style={{ top: 430, right: 150 }}
        width="260"
        height="170"
        viewBox="0 0 260 170"
        fill="none"
      >
        <path
          d="M 140 10 C 215 34, 210 116, 118 148"
          stroke="#18181B"
          strokeWidth="8"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={arrowDraw}
        />
        <path
          d="M 142 126 L 112 150 L 148 160"
          stroke="#18181B"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={arrowDraw}
        />
      </svg>

      {/* Main Floating Flip Sticker: SETBACK -> OPPORTUNITY */}
      <div
        className="absolute inset-x-0 flex justify-center"
        style={{ top: 575, paddingLeft: 68, paddingRight: 68 }}
      >
        <CutoutElement
          className="w-full"
          style={{ maxWidth: 880 }}
          delayFrames={18}
          entranceDirection="bottom"
          baseRotationDeg={isFlipped ? 1.5 : -1.5}
          borderRadius={34}
        >
          <div
            className="flex flex-col items-center px-10 py-11 text-center"
            style={{
              backgroundColor: isFlipped ? "#DCFCE7" : "#FFFDF8",
              scale: `1 ${flipScaleY}`,
            }}
          >
            <span
              className="mb-4 rounded-full px-6 py-2 uppercase"
              style={{
                backgroundColor: isFlipped ? "#16A34A" : "#DC2626",
                color: "#FFFFFF",
                fontFamily: MONO_FONT,
                fontWeight: 800,
                fontSize: 21,
                letterSpacing: "0.08em",
              }}
            >
              {isFlipped ? "SETBACK ➔ OPPORTUNITY" : "OBSTACLE HIT"}
            </span>
            <h2
              className="m-0"
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 54,
                lineHeight: 1.08,
                color: isFlipped ? "#14532D" : "#7F1D1D",
              }}
            >
              {isFlipped ? "OPPORTUNITY FOUND ✅" : "CLOSED DOOR?"}
            </h2>
            <p
              className="m-0 mt-4"
              style={{
                fontFamily: BODY_FONT,
                fontWeight: 700,
                fontSize: 30,
                color: isFlipped ? "#166534" : "#991B1B",
              }}
            >
              {isFlipped
                ? "New angle • Hidden leverage • Unfair edge"
                : "Most people stop right here."}
            </p>
          </div>
        </CutoutElement>
      </div>

      {/* Mid-left floating mini-sticker */}
      <div className="absolute" style={{ top: 965, left: 60 }}>
        <CutoutElement
          delayFrames={106}
          entranceDirection="pop"
          baseRotationDeg={-4}
          borderRadius={999}
          borderWidth={6}
        >
          <div className="px-6 py-3.5" style={{ backgroundColor: "#22D3EE" }}>
            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 26,
                color: "#18181B",
              }}
            >
              Hidden Leverage 💡
            </span>
          </div>
        </CutoutElement>
      </div>

      {/* Bottom-right-ish floating mini-sticker (kept well above narrator) */}
      <div className="absolute" style={{ top: 1030, right: 64 }}>
        <CutoutElement
          delayFrames={124}
          entranceDirection="pop"
          baseRotationDeg={4}
          borderRadius={999}
          borderWidth={6}
        >
          <div className="px-7 py-3.5" style={{ backgroundColor: "#22C55E" }}>
            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 27,
                color: "#FFFFFF",
              }}
            >
              Setback = Fuel 🚀
            </span>
          </div>
        </CutoutElement>
      </div>
    </AbsoluteFill>
  );
};

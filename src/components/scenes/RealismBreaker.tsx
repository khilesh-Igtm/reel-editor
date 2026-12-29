import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";
import { CutoutElement } from "../CutoutElement";

export const RealismBreaker: React.FC = () => {
  const frame = useCurrentFrame();

  // Animated spark rays around "≠"
  const sparkProgress = interpolate(frame, [88, 108], [1, 0], {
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
                color: "#FF4D4D",
              }}
            >
              BREAK REALISM ⚡
            </span>
          </div>
        </CutoutElement>
      </div>

      {/* Top-right floating "STOP PLAYING SAFE" stamp */}
      <div className="absolute z-20" style={{ top: 185, right: 54 }}>
        <CutoutElement
          delayFrames={24}
          entranceDirection="pop"
          baseRotationDeg={-5}
          borderRadius={20}
          borderWidth={6}
        >
          <div
            className="px-7 py-4"
            style={{
              backgroundColor: "#FFFFFF",
              border: "5px solid #DC2626",
            }}
          >
            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 30,
                letterSpacing: "0.06em",
                color: "#DC2626",
              }}
            >
              STOP PLAYING SAFE 🚫
            </span>
          </div>
        </CutoutElement>
      </div>

      {/* Floating Sticker 1: CURRENT REALITY */}
      <div className="absolute" style={{ top: 340, left: 74, width: 720 }}>
        <CutoutElement
          delayFrames={8}
          entranceDirection="left"
          baseRotationDeg={-2.8}
          borderRadius={30}
        >
          <div
            className="flex flex-col gap-1.5 px-9 py-7"
            style={{ backgroundColor: "#EFEAE0" }}
          >
            <span
              style={{
                fontFamily: MONO_FONT,
                fontWeight: 800,
                fontSize: 19,
                color: "#71717A",
              }}
            >
              TODAY’S SNAPSHOT
            </span>
            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 48,
                color: "#3F3F46",
              }}
            >
              CURRENT REALITY
            </span>
          </div>
        </CutoutElement>
      </div>

      {/* Hand-drawn Impact Sparks around ≠ */}
      <svg
        className="pointer-events-none absolute"
        style={{ top: 530, left: 320 }}
        width="440"
        height="220"
        viewBox="0 0 440 220"
        fill="none"
      >
        <path
          d="M 80 65 L 40 38 M 72 115 L 25 118 M 360 65 L 400 38 M 368 115 L 415 118"
          stroke="#FF4D4D"
          strokeWidth="8"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={sparkProgress}
        />
      </svg>

      {/* Center Slamming "≠" Breaker Sticker */}
      <div
        className="absolute z-20"
        style={{ top: 555, left: "50%", translate: "-50% 0px" }}
      >
        <CutoutElement
          delayFrames={84}
          entranceDirection="pop"
          baseRotationDeg={4}
          borderRadius={999}
          borderWidth={8}
        >
          <div
            className="flex h-36 w-36 items-center justify-center"
            style={{ backgroundColor: "#FF4D4D" }}
          >
            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 78,
                lineHeight: 1,
                color: "#FFFFFF",
              }}
            >
              ≠
            </span>
          </div>
        </CutoutElement>
      </div>

      {/* Floating Sticker 2: YOUR FUTURE */}
      <div className="absolute" style={{ top: 735, right: 68, width: 820 }}>
        <CutoutElement
          delayFrames={44}
          entranceDirection="right"
          baseRotationDeg={2}
          borderRadius={34}
        >
          <div
            className="flex flex-col gap-2 px-10 py-9"
            style={{ backgroundColor: "#FFE047" }}
          >
            <span
              style={{
                fontFamily: MONO_FONT,
                fontWeight: 800,
                fontSize: 20,
                color: "#18181B",
              }}
            >
              UNLIMITED HORIZON
            </span>
            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 54,
                lineHeight: 1.06,
                color: "#18181B",
              }}
            >
              YOUR FUTURE ✨
            </span>
            <span
              style={{
                fontFamily: BODY_FONT,
                fontWeight: 700,
                fontSize: 29,
                color: "#27272A",
              }}
            >
              Today doesn’t get to decide tomorrow.
            </span>
          </div>
        </CutoutElement>
      </div>

      {/* Mid-left floating mini-sticker */}
      <div className="absolute" style={{ top: 1055, left: 68 }}>
        <CutoutElement
          delayFrames={106}
          entranceDirection="pop"
          baseRotationDeg={-4}
          borderRadius={999}
          borderWidth={6}
        >
          <div className="px-7 py-3.5" style={{ backgroundColor: "#22D3EE" }}>
            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 28,
                color: "#18181B",
              }}
            >
              NO CEILING 🚀
            </span>
          </div>
        </CutoutElement>
      </div>
    </AbsoluteFill>
  );
};

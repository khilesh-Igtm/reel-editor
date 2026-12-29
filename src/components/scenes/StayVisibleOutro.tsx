import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";
import { CutoutElement } from "../CutoutElement";

const ACTION_STEPS = [
  {
    text: "1. Talk About Wins 🗣️",
    delayFrames: 8,
    bg: "#FFFDF8",
    direction: "left" as const,
    rotation: -2,
    top: 280,
  },
  {
    text: "2. Share What You Build 🛠️",
    delayFrames: 52,
    bg: "#22D3EE",
    direction: "right" as const,
    rotation: 1.6,
    top: 445,
  },
  {
    text: "3. Own Your Progress 🚀",
    delayFrames: 88,
    bg: "#86EFAC",
    direction: "left" as const,
    rotation: -1.5,
    top: 610,
  },
] as const;

export const StayVisibleOutro: React.FC = () => {
  const frame = useCurrentFrame();

  // Animated underline on final banner ("staying humble doesn't mean staying invisible")
  const underlineDraw = interpolate(frame, [168, 206], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      {/* Top-left floating badge */}
      <div className="absolute" style={{ top: 140, left: 60 }}>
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
                fontFamily: MONO_FONT,
                fontWeight: 800,
                fontSize: 22,
                letterSpacing: "0.08em",
                color: "#FFE047",
              }}
            >
              3-STEP PLAYBOOK 🎯
            </span>
          </div>
        </CutoutElement>
      </div>

      {/* Top-right floating mini-sticker */}
      <div className="absolute" style={{ top: 160, right: 56 }}>
        <CutoutElement
          delayFrames={20}
          entranceDirection="pop"
          baseRotationDeg={5}
          borderRadius={999}
          borderWidth={6}
        >
          <div className="px-6 py-3" style={{ backgroundColor: "#FF4D4D" }}>
            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 24,
                color: "#FFFFFF",
              }}
            >
              SHOW UP ✨
            </span>
          </div>
        </CutoutElement>
      </div>

      {/* Rapid-Fire 3-Step Floating Action Stack */}
      {ACTION_STEPS.map((step) => (
        <div
          key={step.text}
          className="absolute inset-x-0 flex justify-center"
          style={{ top: step.top, paddingLeft: 64, paddingRight: 64 }}
        >
          <CutoutElement
            className="w-full"
            style={{ maxWidth: 910 }}
            delayFrames={step.delayFrames}
            entranceDirection={step.direction}
            baseRotationDeg={step.rotation}
            borderRadius={26}
          >
            <div
              className="flex items-center justify-between px-9 py-6"
              style={{ backgroundColor: step.bg }}
            >
              <span
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontWeight: 900,
                  fontSize: 42,
                  color: "#18181B",
                }}
              >
                {step.text}
              </span>
              <span
                className="rounded-xl px-4 py-1.5"
                style={{
                  backgroundColor: "#18181B",
                  color: "#FFFFFF",
                  fontFamily: MONO_FONT,
                  fontWeight: 800,
                  fontSize: 18,
                }}
              >
                DO IT ✓
              </span>
            </div>
          </CutoutElement>
        </div>
      ))}

      {/* High-Contrast Full-Width Final Banner: STAY HUMBLE. NOT INVISIBLE. ✨ */}
      <div
        className="absolute inset-x-0 flex justify-center"
        style={{ top: 825, paddingLeft: 56, paddingRight: 56 }}
      >
        <CutoutElement
          className="w-full"
          style={{ maxWidth: 960 }}
          delayFrames={146}
          entranceDirection="pop"
          baseRotationDeg={1.2}
          borderRadius={34}
        >
          <div
            className="flex flex-col items-center px-8 py-10 text-center"
            style={{ backgroundColor: "#FFE047" }}
          >
            <span
              className="mb-3 rounded-full px-5 py-1.5 uppercase"
              style={{
                backgroundColor: "#18181B",
                color: "#FFE047",
                fontFamily: MONO_FONT,
                fontWeight: 800,
                fontSize: 19,
                letterSpacing: "0.08em",
              }}
            >
              REMEMBER THIS
            </span>
            <h1
              className="m-0"
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 54,
                lineHeight: 1.06,
                letterSpacing: "-0.03em",
                color: "#18181B",
              }}
            >
              STAY HUMBLE. NOT INVISIBLE. ✨
            </h1>
            <svg
              width="640"
              height="20"
              viewBox="0 0 640 20"
              fill="none"
              className="mt-3"
            >
              <path
                d="M 10 13 Q 320 3 630 13"
                stroke="#18181B"
                strokeWidth="8"
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset={underlineDraw}
              />
            </svg>
          </div>
        </CutoutElement>
      </div>
    </AbsoluteFill>
  );
};


import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";
import { CutoutElement } from "../CutoutElement";

export const RasRadar: React.FC = () => {
  const frame = useCurrentFrame();

  const sweepDeg = (frame * 5.2) % 360;
  const believeLocked = frame >= 90;

  // Hand-drawn arrows from Radar -> Excuses & Possibilities
  const leftArrowProgress = interpolate(frame, [44, 68], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rightArrowProgress = interpolate(frame, [160, 186], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const strikeProgress = interpolate(frame, [224, 246], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const underlineProgress = interpolate(frame, [186, 214], [1, 0], {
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
                fontSize: 26,
                letterSpacing: "0.06em",
                color: "#22D3EE",
              }}
            >
              PSYCHOLOGY • RAS 🧠
            </span>
          </div>
        </CutoutElement>
      </div>

      {/* Top-right floating mini-sticker */}
      <div className="absolute" style={{ top: 160, right: 56 }}>
        <CutoutElement
          delayFrames={88}
          entranceDirection="pop"
          baseRotationDeg={5}
          borderRadius={999}
          borderWidth={6}
        >
          <div
            className="px-6 py-3"
            style={{
              backgroundColor: believeLocked ? "#22C55E" : "#FFFDF8",
            }}
          >
            <span
              style={{
                fontFamily: MONO_FONT,
                fontWeight: 800,
                fontSize: 22,
                color: believeLocked ? "#FFFFFF" : "#18181B",
              }}
            >
              {believeLocked ? "BELIEF LOCKED ✓" : "SCANNING..."}
            </span>
          </div>
        </CutoutElement>
      </div>

      {/* Standalone Circular Brain RAS Radar Cutout */}
      <div className="absolute" style={{ top: 270, left: 82 }}>
        <CutoutElement
          delayFrames={10}
          entranceDirection="pop"
          borderRadius={999}
        >
          <div
            className="relative flex h-[360px] w-[360px] items-center justify-center"
            style={{ backgroundColor: "#18181B" }}
          >
            <svg width="340" height="340" viewBox="0 0 220 220">
              <circle
                cx="110"
                cy="110"
                r="98"
                fill="#09090B"
                stroke="#22D3EE"
                strokeWidth="3"
                strokeOpacity="0.7"
              />
              <circle
                cx="110"
                cy="110"
                r="66"
                fill="none"
                stroke="#22D3EE"
                strokeWidth="2"
                strokeOpacity="0.35"
                strokeDasharray="6 6"
              />
              <circle
                cx="110"
                cy="110"
                r="34"
                fill="none"
                stroke="#22D3EE"
                strokeWidth="2"
                strokeOpacity="0.35"
              />
              <line
                x1="110"
                y1="12"
                x2="110"
                y2="208"
                stroke="#22D3EE"
                strokeWidth="1.5"
                strokeOpacity="0.25"
              />
              <line
                x1="12"
                y1="110"
                x2="208"
                y2="110"
                stroke="#22D3EE"
                strokeWidth="1.5"
                strokeOpacity="0.25"
              />
              <g transform={`rotate(${sweepDeg} 110 110)`}>
                <path
                  d="M 110 110 L 110 12 A 98 98 0 0 1 182 44 Z"
                  fill="rgba(34, 211, 238, 0.3)"
                />
                <line
                  x1="110"
                  y1="110"
                  x2="110"
                  y2="12"
                  stroke="#FFE047"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              </g>
              <circle cx="152" cy="64" r="9" fill="#FFE047" />
              <circle cx="72" cy="146" r="8" fill="#22C55E" />
              <circle cx="110" cy="110" r="6" fill="#22D3EE" />
            </svg>
          </div>
        </CutoutElement>
      </div>

      {/* Floating Explanation Note on Right of Radar */}
      <div className="absolute" style={{ top: 335, right: 56, width: 510 }}>
        <CutoutElement
          delayFrames={24}
          entranceDirection="right"
          baseRotationDeg={2}
          borderRadius={28}
        >
          <div className="flex flex-col gap-2 p-7" style={{ backgroundColor: "#FFFDF8" }}>
            <span
              style={{
                fontFamily: MONO_FONT,
                fontWeight: 800,
                fontSize: 18,
                color: "#0284C7",
              }}
            >
              RETICULAR ACTIVATING SYSTEM
            </span>
            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 34,
                lineHeight: 1.12,
                color: "#18181B",
              }}
            >
              Your Brain’s Search Engine
            </span>
            <span
              style={{
                fontFamily: BODY_FONT,
                fontWeight: 600,
                fontSize: 25,
                lineHeight: 1.3,
                color: "#3F3F46",
              }}
            >
              Filters reality to match what you genuinely expect.
            </span>
          </div>
        </CutoutElement>
      </div>

      {/* Hand-drawn SVG Branch Arrows directly on Paper Canvas */}
      <svg
        className="pointer-events-none absolute"
        style={{ top: 625, left: 110 }}
        width="820"
        height="300"
        viewBox="0 0 820 300"
        fill="none"
      >
        {/* Left branch to Excuses */}
        <path
          d="M 150 10 C 120 55, 115 95, 130 130"
          stroke="#DC2626"
          strokeWidth="7"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={leftArrowProgress}
        />
        {/* Right branch to Possibilities */}
        <path
          d="M 220 20 C 460 70, 560 155, 530 265"
          stroke="#18181B"
          strokeWidth="8"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={rightArrowProgress}
        />
        <path
          d="M 505 245 L 530 272 L 555 245"
          stroke="#18181B"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={rightArrowProgress}
        />
      </svg>

      {/* Floating Crossed-Out Sticker: Excuses to Quit */}
      <div className="absolute" style={{ top: 750, left: 68 }}>
        <CutoutElement
          delayFrames={52}
          entranceDirection="left"
          baseRotationDeg={-3}
          borderRadius={24}
        >
          <div
            className="relative flex items-center gap-4 px-7 py-5"
            style={{ backgroundColor: "#FEF2F2" }}
          >
            <span style={{ fontSize: 32 }}>❌</span>
            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 34,
                color: "#991B1B",
              }}
            >
              Excuses to Quit
            </span>
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 420 90"
              fill="none"
            >
              <path
                d="M 18 46 Q 210 38 402 48"
                stroke="#DC2626"
                strokeWidth="10"
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset={1 - strikeProgress}
              />
            </svg>
          </div>
        </CutoutElement>
      </div>

      {/* Floating Highlighted Sticker: Possibilities Unlocked */}
      <div className="absolute" style={{ top: 920, right: 64 }}>
        <CutoutElement
          delayFrames={174}
          entranceDirection="right"
          baseRotationDeg={2}
          borderRadius={28}
        >
          <div
            className="flex flex-col gap-1 px-9 py-6"
            style={{ backgroundColor: "#FFE047" }}
          >
            <div className="flex items-center gap-4">
              <span style={{ fontSize: 36 }}>🎯</span>
              <span
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontWeight: 900,
                  fontSize: 40,
                  color: "#18181B",
                }}
              >
                Possibilities Unlocked
              </span>
            </div>
            <svg width="420" height="16" viewBox="0 0 420 16" fill="none">
              <path
                d="M 6 10 Q 210 2 414 10"
                stroke="#18181B"
                strokeWidth="6"
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset={underlineProgress}
              />
            </svg>
          </div>
        </CutoutElement>
      </div>
    </AbsoluteFill>
  );
};

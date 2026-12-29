import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";
import { CutoutElement } from "../CutoutElement";

export const VisibilityHook: React.FC = () => {
  const frame = useCurrentFrame();

  // Skill bar fills rapidly 0 -> 99% across frames 10..34
  const skillFill = Math.round(
    interpolate(frame, [10, 34], [0, 99], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }),
  );

  // Visibility drops from 75% -> 0% on "means nothing" (frames 38..60)
  const visibilityPct = Math.round(
    interpolate(frame, [26, 40, 62], [75, 75, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    }),
  );

  // Hand-drawn arrow pointing to the 0% visibility meter (frames 64..86)
  const arrowDraw = interpolate(frame, [64, 86], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const isZero = visibilityPct === 0;

  return (
    <AbsoluteFill>
      {/* Top-left floating tag */}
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
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 26,
                letterSpacing: "0.06em",
                color: "#FFE047",
              }}
            >
              HARSH TRUTH ⚠️
            </span>
          </div>
        </CutoutElement>
      </div>

      {/* Top-right floating mini-sticker ("you're good at it") */}
      <div className="absolute" style={{ top: 165, right: 54 }}>
        <CutoutElement
          delayFrames={102}
          entranceDirection="pop"
          baseRotationDeg={5}
          borderRadius={999}
          borderWidth={6}
        >
          <div className="px-6 py-3" style={{ backgroundColor: "#22D3EE" }}>
            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 24,
                color: "#18181B",
              }}
            >
              HIDDEN TALENT 🫥
            </span>
          </div>
        </CutoutElement>
      </div>

      {/* Floating Card 1: SKILL LEVEL: 99/100 🔥 */}
      <div className="absolute" style={{ top: 295, left: 64, width: 510 }}>
        <CutoutElement
          delayFrames={6}
          entranceDirection="left"
          baseRotationDeg={-2.5}
          borderRadius={30}
        >
          <div
            className="flex flex-col gap-3 p-7"
            style={{ backgroundColor: "#FFFDF8" }}
          >
            <span
              style={{
                fontFamily: MONO_FONT,
                fontWeight: 800,
                fontSize: 18,
                color: "#0284C7",
              }}
            >
              CRAFT & ABILITY
            </span>
            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 38,
                lineHeight: 1.08,
                color: "#18181B",
              }}
            >
              SKILL LEVEL: {skillFill}/100 🔥
            </span>
            <div
              className="h-5 w-full overflow-hidden rounded-full"
              style={{
                backgroundColor: "#E4DFD3",
                border: "3px solid #18181B",
              }}
            >
              <div
                className="h-full"
                style={{
                  width: `${skillFill}%`,
                  backgroundColor: "#22C55E",
                }}
              />
            </div>
          </div>
        </CutoutElement>
      </div>

      {/* Floating Card 2: VISIBILITY: 0% 👻 Meter */}
      <div className="absolute" style={{ top: 470, right: 60, width: 540 }}>
        <CutoutElement
          delayFrames={20}
          entranceDirection="right"
          baseRotationDeg={2.2}
          borderRadius={30}
        >
          <div
            className="flex flex-col gap-3 p-7"
            style={{
              backgroundColor: isZero ? "#FEF2F2" : "#FFFDF8",
            }}
          >
            <div className="flex items-center justify-between">
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 800,
                  fontSize: 18,
                  color: isZero ? "#DC2626" : "#52525B",
                }}
              >
                PUBLIC SIGNAL
              </span>
              <span
                className="rounded-lg px-3 py-1"
                style={{
                  backgroundColor: isZero ? "#DC2626" : "#18181B",
                  color: "#FFFFFF",
                  fontFamily: MONO_FONT,
                  fontWeight: 800,
                  fontSize: 16,
                }}
              >
                {isZero ? "OFFLINE" : "DROPPING"}
              </span>
            </div>
            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 40,
                lineHeight: 1.08,
                color: isZero ? "#991B1B" : "#18181B",
              }}
            >
              VISIBILITY: {visibilityPct}% 👻
            </span>
            <div
              className="h-5 w-full overflow-hidden rounded-full"
              style={{
                backgroundColor: "#FEE2E2",
                border: "3px solid #18181B",
              }}
            >
              <div
                className="h-full"
                style={{
                  width: `${visibilityPct}%`,
                  backgroundColor: "#DC2626",
                }}
              />
            </div>
          </div>
        </CutoutElement>
      </div>

      {/* Hand-drawn SVG Arrow pointing up-right to the 0% Visibility Meter */}
      <svg
        className="pointer-events-none absolute"
        style={{ top: 720, left: 480 }}
        width="250"
        height="170"
        viewBox="0 0 250 170"
        fill="none"
      >
        <path
          d="M 24 146 C 95 142, 165 96, 198 22"
          stroke="#DC2626"
          strokeWidth="9"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={arrowDraw}
        />
        <path
          d="M 168 38 L 200 18 L 216 54"
          stroke="#DC2626"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={arrowDraw}
        />
      </svg>

      {/* Bold Slamming Stamp: ZERO VISIBILITY = ZERO IMPACT */}
      <div className="absolute" style={{ top: 865, left: 66, width: 790 }}>
        <CutoutElement
          delayFrames={80}
          entranceDirection="pop"
          baseRotationDeg={-2}
          borderRadius={26}
        >
          <div
            className="flex flex-col items-center gap-2 px-8 py-7 text-center"
            style={{
              backgroundColor: "#FFE047",
              border: "5px solid #18181B",
            }}
          >
            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 42,
                lineHeight: 1.08,
                letterSpacing: "-0.02em",
                color: "#18181B",
              }}
            >
              ZERO VISIBILITY = ZERO IMPACT
            </span>
            <span
              style={{
                fontFamily: BODY_FONT,
                fontWeight: 700,
                fontSize: 27,
                color: "#3F3F46",
              }}
            >
              Nobody rewards talent they can’t see.
            </span>
          </div>
        </CutoutElement>
      </div>
    </AbsoluteFill>
  );
};


import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";
import { CutoutElement } from "../CutoutElement";

export const DelusionalOutro: React.FC = () => {
  const frame = useCurrentFrame();

  // Animated hand-drawn underline beneath BE DELUSIONAL (~frame 18..44)
  const underlineProgress = interpolate(frame, [18, 44], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Animated lightning charge bar on CTA (~frame 112..195)
  const barWidth = interpolate(frame, [112, 195], [12, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      {/* Top-left floating rule sticker */}
      <div className="absolute" style={{ top: 155, left: 60 }}>
        <CutoutElement
          delayFrames={2}
          entranceDirection="left"
          baseRotationDeg={-4}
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
                color: "#22D3EE",
              }}
            >
              FINAL RULE ⚡
            </span>
          </div>
        </CutoutElement>
      </div>

      {/* Top-right floating mini-sticker */}
      <div className="absolute" style={{ top: 180, right: 58 }}>
        <CutoutElement
          delayFrames={22}
          entranceDirection="pop"
          baseRotationDeg={6}
          borderRadius={999}
          borderWidth={6}
        >
          <div className="px-6 py-3" style={{ backgroundColor: "#FF4D4D" }}>
            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 25,
                color: "#FFFFFF",
              }}
            >
              NO EXCUSES 🔥
            </span>
          </div>
        </CutoutElement>
      </div>

      {/* Giant Floating Hero Sticker: BE DELUSIONAL */}
      <div
        className="absolute inset-x-0 flex justify-center"
        style={{ top: 320, paddingLeft: 60, paddingRight: 60 }}
      >
        <CutoutElement
          className="w-full"
          style={{ maxWidth: 920 }}
          delayFrames={6}
          entranceDirection="pop"
          baseRotationDeg={-1.8}
          borderRadius={38}
        >
          <div
            className="flex flex-col items-center px-10 py-12 text-center"
            style={{ backgroundColor: "#FFE047" }}
          >
            <span
              className="mb-3 rounded-full px-5 py-1.5 uppercase"
              style={{
                backgroundColor: "#18181B",
                color: "#FFE047",
                fontFamily: MONO_FONT,
                fontWeight: 800,
                fontSize: 20,
                letterSpacing: "0.1em",
              }}
            >
              MINDSET ACTIVATED
            </span>

            <h1
              className="m-0"
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 88,
                lineHeight: 0.98,
                letterSpacing: "-0.04em",
                color: "#18181B",
              }}
            >
              BE DELUSIONAL
            </h1>

            {/* Animated SVG hand-drawn underline */}
            <svg
              width="660"
              height="24"
              viewBox="0 0 660 24"
              fill="none"
              className="mt-3"
            >
              <path
                d="M 10 15 Q 330 3 650 15"
                stroke="#18181B"
                strokeWidth="9"
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset={underlineProgress}
              />
            </svg>

            <p
              className="m-0 mt-4"
              style={{
                fontFamily: BODY_FONT,
                fontWeight: 700,
                fontSize: 31,
                color: "#27272A",
              }}
            >
              Ignore what reality looks like right now.
            </p>
          </div>
        </CutoutElement>
      </div>

      {/* Floating Subtitle CTA Sticker: YOU CREATE WHAT COMES NEXT ⚡ */}
      <div
        className="absolute inset-x-0 flex justify-center"
        style={{ top: 760, paddingLeft: 64, paddingRight: 64 }}
      >
        <CutoutElement
          className="w-full"
          style={{ maxWidth: 910 }}
          delayFrames={106}
          entranceDirection="bottom"
          baseRotationDeg={1.5}
          borderRadius={30}
        >
          <div
            className="flex flex-col gap-5 px-9 py-8 text-center"
            style={{ backgroundColor: "#18181B" }}
          >
            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 42,
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                color: "#FFFFFF",
              }}
            >
              YOU CREATE WHAT COMES NEXT ⚡
            </span>
            <div
              className="h-4 w-full overflow-hidden rounded-full"
              style={{ backgroundColor: "#27272A" }}
            >
              <div
                className="h-full rounded-full"
                style={{
                  width: `${barWidth}%`,
                  background: "linear-gradient(90deg, #FFE047 0%, #22D3EE 100%)",
                }}
              />
            </div>
          </div>
        </CutoutElement>
      </div>

      {/* Mid-left floating lock-in sticker */}
      <div className="absolute" style={{ top: 1030, left: 66 }}>
        <CutoutElement
          delayFrames={138}
          entranceDirection="pop"
          baseRotationDeg={-4}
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
              100% LOCKED IN 🔒
            </span>
          </div>
        </CutoutElement>
      </div>
    </AbsoluteFill>
  );
};

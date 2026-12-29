import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";
import { CutoutElement } from "../CutoutElement";

const SKILL_TAGS = [
  { label: "Projects 🛠️", delayFrames: 136, rotation: -4, left: 66, top: 895 },
  { label: "Results 📈", delayFrames: 164, rotation: 3.5, left: 375, top: 935 },
  { label: "Growth 🌱", delayFrames: 192, rotation: -3, left: 675, top: 895 },
] as const;

export const ArrogantVsConfident: React.FC = () => {
  const frame = useCurrentFrame();

  // Dim left ARROGANT column once CONFIDENT column locks in (~frame 88)
  const arrogantDim = interpolate(frame, [84, 108], [1, 0.44], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Hand-drawn SVG underline under CONFIDENT ✅
  const underlineDraw = interpolate(frame, [92, 120], [1, 0], {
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
                color: "#FFE047",
              }}
            >
              KNOW THE DIFFERENCE ⚡
            </span>
          </div>
        </CutoutElement>
      </div>

      {/* Top-right floating mini-sticker ("don't have to hide your skills") */}
      <div className="absolute" style={{ top: 162, right: 56 }}>
        <CutoutElement
          delayFrames={178}
          entranceDirection="pop"
          baseRotationDeg={4.5}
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
              OWN YOUR WORK 💪
            </span>
          </div>
        </CutoutElement>
      </div>

      {/* Left Floating Column: ARROGANT ❌ (Fake Flex / Ego) */}
      <div
        className="absolute"
        style={{ top: 315, left: 54, width: 455, opacity: arrogantDim }}
      >
        <CutoutElement
          delayFrames={36}
          entranceDirection="left"
          baseRotationDeg={-2.2}
          borderRadius={30}
        >
          <div
            className="flex flex-col gap-4 px-7 py-8"
            style={{ backgroundColor: "#FEF2F2" }}
          >
            <span
              className="w-fit rounded-xl px-4 py-1.5"
              style={{
                backgroundColor: "#DC2626",
                color: "#FFFFFF",
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 26,
              }}
            >
              ARROGANT ❌
            </span>
            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 32,
                lineHeight: 1.15,
                color: "#7F1D1D",
              }}
            >
              Fake Flex / Ego
            </span>
            <span
              style={{
                fontFamily: BODY_FONT,
                fontWeight: 600,
                fontSize: 25,
                lineHeight: 1.32,
                color: "#991B1B",
              }}
            >
              All noise, zero receipts, talks down to others.
            </span>
          </div>
        </CutoutElement>
      </div>

      {/* Center VS Badge */}
      <div
        className="absolute z-20"
        style={{ top: 485, left: "50%", translate: "-50% 0px" }}
      >
        <CutoutElement
          delayFrames={54}
          entranceDirection="pop"
          borderRadius={999}
          borderWidth={6}
        >
          <div
            className="flex h-20 w-20 items-center justify-center"
            style={{ backgroundColor: "#18181B" }}
          >
            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 28,
                color: "#FFFFFF",
              }}
            >
              VS
            </span>
          </div>
        </CutoutElement>
      </div>

      {/* Right Floating Column: CONFIDENT ✅ (Proof of Work) */}
      <div className="absolute" style={{ top: 345, right: 54, width: 470 }}>
        <CutoutElement
          delayFrames={74}
          entranceDirection="right"
          baseRotationDeg={2}
          borderRadius={32}
        >
          <div
            className="flex flex-col gap-3 px-7 py-9"
            style={{
              backgroundColor: "#FFE047",
              boxShadow: "inset 0 0 0 4px #18181B",
            }}
          >
            <div className="flex items-center justify-between">
              <span
                className="rounded-xl px-4 py-1.5"
                style={{
                  backgroundColor: "#18181B",
                  color: "#22C55E",
                  fontFamily: DISPLAY_FONT,
                  fontWeight: 900,
                  fontSize: 26,
                }}
              >
                CONFIDENT ✅
              </span>
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 800,
                  fontSize: 16,
                  color: "#18181B",
                }}
              >
                EARNED
              </span>
            </div>

            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 36,
                lineHeight: 1.12,
                color: "#18181B",
              }}
            >
              Proof of Work
            </span>

            <svg width="290" height="14" viewBox="0 0 290 14" fill="none">
              <path
                d="M 4 9 Q 145 2 286 9"
                stroke="#18181B"
                strokeWidth="6"
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset={underlineDraw}
              />
            </svg>

            <span
              style={{
                fontFamily: BODY_FONT,
                fontWeight: 700,
                fontSize: 25,
                lineHeight: 1.32,
                color: "#27272A",
              }}
            >
              Shares real builds, backs words with action.
            </span>
          </div>
        </CutoutElement>
      </div>

      {/* Floating Skill Tags (Mid-Scene Beats on "achieved" & "skills") */}
      {SKILL_TAGS.map((tag) => (
        <div
          key={tag.label}
          className="absolute"
          style={{ top: tag.top, left: tag.left }}
        >
          <CutoutElement
            delayFrames={tag.delayFrames}
            entranceDirection="pop"
            baseRotationDeg={tag.rotation}
            borderRadius={999}
            borderWidth={6}
          >
            <div
              className="px-7 py-4"
              style={{ backgroundColor: "#FFFDF8" }}
            >
              <span
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontWeight: 900,
                  fontSize: 30,
                  color: "#18181B",
                  whiteSpace: "nowrap",
                }}
              >
                {tag.label}
              </span>
            </div>
          </CutoutElement>
        </div>
      ))}
    </AbsoluteFill>
  );
};


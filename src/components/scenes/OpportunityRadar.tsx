import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";
import { CutoutElement } from "../CutoutElement";

export const OpportunityRadar: React.FC = () => {
  const frame = useCurrentFrame();

  // Mid-scene beat: visibility flips ON and spotlight sweeps across (frames 94..136)
  const isUnlocked = frame >= 112;
  const sweepDeg = interpolate(frame, [20, 96, 136], [-32, -8, 28], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const bridgeDraw = interpolate(frame, [104, 138], [1, 0], {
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
                color: "#22D3EE",
              }}
            >
              OPPORTUNITY RADAR 📡
            </span>
          </div>
        </CutoutElement>
      </div>

      {/* Top-right Visibility Toggle Sticker */}
      <div className="absolute" style={{ top: 162, right: 56 }}>
        <CutoutElement
          delayFrames={30}
          entranceDirection="pop"
          baseRotationDeg={4}
          borderRadius={999}
          borderWidth={6}
        >
          <div
            className="px-6 py-3"
            style={{
              backgroundColor: isUnlocked ? "#22C55E" : "#FF4D4D",
            }}
          >
            <span
              style={{
                fontFamily: MONO_FONT,
                fontWeight: 800,
                fontSize: 22,
                color: "#FFFFFF",
              }}
            >
              {isUnlocked ? "VISIBILITY: ON ☀️" : "VISIBILITY: OFF"}
            </span>
          </div>
        </CutoutElement>
      </div>

      {/* Floating Spotlight Radar Dish Sticker */}
      <div className="absolute" style={{ top: 285, left: 80, width: 920 }}>
        <CutoutElement
          delayFrames={10}
          entranceDirection="bottom"
          baseRotationDeg={-1}
          borderRadius={34}
        >
          <div
            className="relative flex items-center justify-between overflow-hidden px-9 py-8"
            style={{ backgroundColor: "#18181B" }}
          >
            {/* Animated Spotlight Beam */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 left-20 h-96 w-72"
              style={{
                background: isUnlocked
                  ? "linear-gradient(180deg, rgba(255, 224, 71, 0.48) 0%, rgba(255, 224, 71, 0) 100%)"
                  : "linear-gradient(180deg, rgba(34, 211, 238, 0.25) 0%, rgba(34, 211, 238, 0) 100%)",
                transformOrigin: "top center",
                rotate: `${sweepDeg}deg`,
              }}
            />

            <div className="relative z-10 flex flex-col gap-2">
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 800,
                  fontSize: 19,
                  color: isUnlocked ? "#FFE047" : "#22D3EE",
                }}
              >
                {isUnlocked ? "SIGNAL DETECTED ✓" : "UNCOMFORTABLE TRUTH"}
              </span>
              <span
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontWeight: 900,
                  fontSize: 40,
                  lineHeight: 1.12,
                  color: "#FFFFFF",
                }}
              >
                {isUnlocked
                  ? "Spotlight Reveals Your Value"
                  : "Scanning For Capabilities..."}
              </span>
              <span
                style={{
                  fontFamily: BODY_FONT,
                  fontWeight: 600,
                  fontSize: 25,
                  color: "#D4D4D8",
                }}
              >
                {isUnlocked
                  ? "People can only bet on skills they can see."
                  : "If it’s hidden, opportunities pass right by."}
              </span>
            </div>

            <div
              className="relative z-10 flex h-24 w-24 shrink-0 items-center justify-center rounded-full"
              style={{
                backgroundColor: isUnlocked ? "#FFE047" : "#27272A",
                border: "4px solid #FFFFFF",
              }}
            >
              <span style={{ fontSize: 44 }}>{isUnlocked ? "🔓" : "🔒"}</span>
            </div>
          </div>
        </CutoutElement>
      </div>

      {/* Hand-drawn SVG Arrow connecting Hidden Skills -> Opportunities */}
      <svg
        className="pointer-events-none absolute"
        style={{ top: 615, left: 260 }}
        width="560"
        height="170"
        viewBox="0 0 560 170"
        fill="none"
      >
        <path
          d="M 48 36 C 170 140, 360 140, 495 72"
          stroke={isUnlocked ? "#16A34A" : "#DC2626"}
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={isUnlocked ? "1" : "14 14"}
          pathLength={isUnlocked ? 1 : undefined}
          strokeDashoffset={isUnlocked ? bridgeDraw : 0}
        />
        {isUnlocked ? (
          <path
            d="M 465 58 L 502 68 L 484 102"
            stroke="#16A34A"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={bridgeDraw}
          />
        ) : null}
      </svg>

      {/* Floating Left Cutout: Hidden Skills 🔒 -> Unlocked */}
      <div className="absolute" style={{ top: 650, left: 60, width: 420 }}>
        <CutoutElement
          delayFrames={24}
          entranceDirection="left"
          baseRotationDeg={-3}
          borderRadius={28}
        >
          <div
            className="flex flex-col gap-2 px-7 py-6"
            style={{
              backgroundColor: isUnlocked ? "#DCFCE7" : "#FEF2F2",
            }}
          >
            <span
              style={{
                fontFamily: MONO_FONT,
                fontWeight: 800,
                fontSize: 18,
                color: isUnlocked ? "#15803D" : "#DC2626",
              }}
            >
              {isUnlocked ? "VISIBLE SKILLS" : "LOCKED AWAY"}
            </span>
            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 34,
                color: "#18181B",
              }}
            >
              {isUnlocked ? "Visible Skills 🔓" : "Hidden Skills 🔒"}
            </span>
          </div>
        </CutoutElement>
      </div>

      {/* Floating Right Cutout: Opportunities 💼 */}
      <div className="absolute" style={{ top: 820, right: 64, width: 520 }}>
        <CutoutElement
          delayFrames={66}
          entranceDirection="right"
          baseRotationDeg={2.5}
          borderRadius={30}
        >
          <div
            className="flex flex-col gap-2 px-8 py-7"
            style={{
              backgroundColor: isUnlocked ? "#FFE047" : "#F4EFE6",
            }}
          >
            <span
              style={{
                fontFamily: MONO_FONT,
                fontWeight: 800,
                fontSize: 18,
                color: isUnlocked ? "#18181B" : "#71717A",
              }}
            >
              {isUnlocked ? "DOOR UNLOCKED ✓" : "BLOCKED ACCESS"}
            </span>
            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 38,
                color: "#18181B",
              }}
            >
              Opportunities 💼
            </span>
            <span
              style={{
                fontFamily: BODY_FONT,
                fontWeight: 700,
                fontSize: 25,
                color: "#3F3F46",
              }}
            >
              Offers • Clients • Collaborations
            </span>
          </div>
        </CutoutElement>
      </div>
    </AbsoluteFill>
  );
};


import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";
import { CyberBrowserWindow } from "./CyberBrowserWindow";

const CROSSHAIRS = [
  { x: 90, y: 200 },
  { x: 910, y: 250 },
  { x: 110, y: 1150 },
  { x: 890, y: 1100 },
] as const;

export const PointerPointerScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 210 },
  });

  // Animated cursor moves to Spot 1 (660, 220) -> holds -> moves to Spot 2 (250, 410)
  const cursorX = interpolate(
    frame,
    [20, 62, 138, 174],
    [420, 660, 660, 250],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    },
  );
  const cursorY = interpolate(
    frame,
    [20, 62, 138, 174],
    [320, 220, 220, 410],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    },
  );

  // Spot 1 locating (62..88) -> Polaroid 1 open (88..138)
  // Spot 2 locating (174..192) -> Polaroid 2 open (192..233)
  const isSpot1Locating = frame >= 60 && frame < 88;
  const isSpot1Open = frame >= 88 && frame < 138;
  const isSpot2Locating = frame >= 172 && frame < 192;
  const isSpot2Open = frame >= 192;

  const activePhotoSpring = spring({
    frame: Math.max(0, isSpot2Open ? frame - 192 : frame - 88),
    fps,
    config: { damping: 13, stiffness: 230 },
  });

  const pulseScale =
    isSpot1Locating || isSpot2Locating
      ? 1 + 0.35 * Math.sin(frame * 0.6)
      : 1;

  return (
    <AbsoluteFill
      className="overflow-hidden"
      style={{
        background: "linear-gradient(155deg, #1E1B2E 0%, #2D1F3D 65%, #3B234A 100%)",
      }}
    >
      {/* Subtle Floating Crosshair Markers */}
      {CROSSHAIRS.map((c, idx) => (
        <div
          key={idx}
          aria-hidden="true"
          className="pointer-events-none absolute"
          style={{
            left: c.x,
            top: c.y,
            fontFamily: MONO_FONT,
            fontSize: 44,
            color: "rgba(244, 114, 182, 0.28)",
            translate: `0px ${Math.sin(frame / 14 + idx) * 12}px`,
          }}
        >
          ⊕
        </div>
      ))}

      <div
        className="absolute inset-x-0 flex flex-col items-center px-12"
        style={{ top: 140 }}
      >
        <div
          className="mb-6 rounded-full px-7 py-3"
          style={{
            backgroundColor: "rgba(244, 114, 182, 0.16)",
            border: "2px solid #F472B6",
            boxShadow: "0 0 26px rgba(244, 114, 182, 0.34)",
            scale: interpolate(headerSpring, [0, 1], [0.85, 1]),
          }}
        >
          <span
            style={{
              fontFamily: MONO_FONT,
              fontWeight: 800,
              fontSize: 22,
              letterSpacing: "0.08em",
              color: "#F9A8D4",
            }}
          >
            #01 // POINTER POINTER
          </span>
        </div>

        <CyberBrowserWindow
          url="pointerpointer.com"
          tabLabel="CURSOR TRACKER"
          typingStartFrame={4}
          typingEndFrame={30}
          accentColor="#F472B6"
        >
          <div
            className="relative flex flex-col justify-between p-7"
            style={{
              height: 950,
              backgroundColor: "#14111F",
              backgroundImage:
                "radial-gradient(rgba(244, 114, 182, 0.16) 1.5px, transparent 1.5px)",
              backgroundSize: "32px 32px",
            }}
          >
            {/* Status Header */}
            <div className="flex items-center justify-between">
              <span
                className="rounded-xl px-4 py-2"
                style={{
                  backgroundColor: "rgba(244, 114, 182, 0.14)",
                  border: "1px solid rgba(244, 114, 182, 0.45)",
                  fontFamily: MONO_FONT,
                  fontWeight: 700,
                  fontSize: 19,
                  color: "#F9A8D4",
                }}
              >
                {isSpot1Locating || isSpot2Locating
                  ? "● LOCATING PHOTO..."
                  : isSpot1Open || isSpot2Open
                    ? "✓ EXACT POINTER MATCHED"
                    : "MOVE CURSOR ANYWHERE"}
              </span>
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 600,
                  fontSize: 18,
                  color: "#94A3B8",
                }}
              >
                X:{Math.round(cursorX)} Y:{Math.round(cursorY)}
              </span>
            </div>

            {/* Interactive Stage */}
            <div className="relative flex-1">
              {/* Polaroid Photo #1 (Hand pointing directly to Spot 1 at 660, 220) */}
              {isSpot1Open ? (
                <div
                  className="absolute flex flex-col gap-3 rounded-2xl bg-white p-4 pb-6"
                  style={{
                    left: 240,
                    top: 100,
                    width: 480,
                    boxShadow: "0 24px 50px rgba(0, 0, 0, 0.72)",
                    scale: interpolate(activePhotoSpring, [0, 1], [0.75, 1]),
                    rotate: "-2deg",
                  }}
                >
                  <div
                    className="relative h-64 w-full overflow-hidden rounded-xl"
                    style={{ backgroundColor: "#FDE68A" }}
                  >
                    <svg viewBox="0 0 440 240" className="h-full w-full">
                      {/* Illustrated Person + Extended Arm Pointing Right at Cursor Tip */}
                      <circle cx="130" cy="115" r="46" fill="#FDBA74" stroke="#18181B" strokeWidth="4" />
                      <path d="M 88 98 Q 130 62 172 98" fill="#1E293B" />
                      <circle cx="118" cy="112" r="5" fill="#18181B" />
                      <circle cx="146" cy="112" r="5" fill="#18181B" />
                      <path d="M 122 132 Q 134 142 146 132" fill="none" stroke="#18181B" strokeWidth="4" strokeLinecap="round" />
                      <path d="M 80 240 C 85 170, 175 170, 185 240 Z" fill="#6366F1" stroke="#18181B" strokeWidth="4" />
                      {/* Pointing arm & finger reaching toward top-right corner */}
                      <path
                        d="M 165 182 L 345 112 L 405 112"
                        fill="none"
                        stroke="#FDBA74"
                        strokeWidth="26"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M 380 112 L 424 112"
                        stroke="#18181B"
                        strokeWidth="5"
                        strokeLinecap="round"
                      />
                      <circle cx="424" cy="112" r="10" fill="#F472B6" />
                    </svg>
                  </div>
                  <span
                    style={{
                      fontFamily: MONO_FONT,
                      fontWeight: 800,
                      fontSize: 20,
                      color: "#18181B",
                    }}
                  >
                    IMG_4092.JPG // MATCHED 🎯
                  </span>
                </div>
              ) : null}

              {/* Polaroid Photo #2 (Hand pointing directly to Spot 2 at 250, 410) */}
              {isSpot2Open ? (
                <div
                  className="absolute flex flex-col gap-3 rounded-2xl bg-white p-4 pb-6"
                  style={{
                    left: 200,
                    top: 190,
                    width: 490,
                    boxShadow: "0 24px 50px rgba(0, 0, 0, 0.72)",
                    scale: interpolate(activePhotoSpring, [0, 1], [0.75, 1]),
                    rotate: "2deg",
                  }}
                >
                  <div
                    className="relative h-64 w-full overflow-hidden rounded-xl"
                    style={{ backgroundColor: "#BAE6FD" }}
                  >
                    <svg viewBox="0 0 440 240" className="h-full w-full">
                      {/* Illustrated Person on Right Pointing Left-Down at Cursor Spot 2 */}
                      <circle cx="315" cy="110" r="46" fill="#F6C8A8" stroke="#18181B" strokeWidth="4" />
                      <path d="M 272 95 Q 315 58 358 95" fill="#7C2D12" />
                      <circle cx="300" cy="108" r="5" fill="#18181B" />
                      <circle cx="328" cy="108" r="5" fill="#18181B" />
                      <path d="M 304 128 Q 316 138 328 128" fill="none" stroke="#18181B" strokeWidth="4" strokeLinecap="round" />
                      <path d="M 260 240 C 265 168, 360 168, 370 240 Z" fill="#EC4899" stroke="#18181B" strokeWidth="4" />
                      {/* Pointing arm toward bottom-left */}
                      <path
                        d="M 275 182 L 105 205 L 48 205"
                        fill="none"
                        stroke="#F6C8A8"
                        strokeWidth="26"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle cx="44" cy="205" r="10" fill="#00FF9D" />
                    </svg>
                  </div>
                  <span
                    style={{
                      fontFamily: MONO_FONT,
                      fontWeight: 800,
                      fontSize: 20,
                      color: "#18181B",
                    }}
                  >
                    IMG_8814.JPG // EXACT SPOT 🎯
                  </span>
                </div>
              ) : null}

              {/* Locating Target Pulse */}
              {isSpot1Locating || isSpot2Locating ? (
                <div
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
                  style={{
                    left: cursorX,
                    top: cursorY,
                    width: 110,
                    height: 110,
                    border: "3px dashed #F472B6",
                    scale: pulseScale,
                  }}
                />
              ) : null}

              {/* Animated Mouse Cursor */}
              <div
                className="pointer-events-none absolute z-30"
                style={{
                  left: cursorX,
                  top: cursorY,
                }}
              >
                <svg width="46" height="54" viewBox="0 0 46 54">
                  <path
                    d="M 4 4 L 4 42 L 14 32 L 24 48 L 31 44 L 21 28 L 36 28 Z"
                    fill="#FFFFFF"
                    stroke="#18181B"
                    strokeWidth="3.5"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            {/* Bottom Caption Strip */}
            <div className="flex items-center justify-between border-t pt-4" style={{ borderColor: "rgba(255,255,255,0.12)" }}>
              <span
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontWeight: 800,
                  fontSize: 24,
                  color: "#FFFFFF",
                }}
              >
                Instant Photo Match
              </span>
              <span
                style={{
                  fontFamily: BODY_FONT,
                  fontWeight: 700,
                  fontSize: 20,
                  color: "#F472B6",
                }}
              >
                NO MATTER WHERE YOU POINT
              </span>
            </div>
          </div>
        </CyberBrowserWindow>
      </div>
    </AbsoluteFill>
  );
};


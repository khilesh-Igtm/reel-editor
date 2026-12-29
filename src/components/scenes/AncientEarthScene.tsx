import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";
import { CyberBrowserWindow } from "./CyberBrowserWindow";

export const AncientEarthScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 210 },
  });

  const orbitRot = (frame * 0.5) % 360;

  // Search bar types "Your City" across frames 32..58
  const cityPrompt = "Your City";
  const cityChars = Math.floor(
    interpolate(frame, [32, 58], [0, cityPrompt.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  // Timeline rewinds 0 MYA (Today) -> 240 MYA (Pangaea) across frames 72..145
  const rewindProgress = interpolate(frame, [72, 145], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const myaValue = Math.round(rewindProgress * 240);

  // Continental plates drift inward together to form Pangaea
  const leftPlateShift = interpolate(rewindProgress, [0, 1], [-85, 18]);
  const rightPlateShift = interpolate(rewindProgress, [0, 1], [85, -18]);
  const southPlateShift = interpolate(rewindProgress, [0, 1], [55, -24]);

  return (
    <AbsoluteFill
      className="overflow-hidden"
      style={{
        background: "linear-gradient(155deg, #0D1B1E 0%, #1B2F23 68%, #10241B 100%)",
      }}
    >
      {/* Subtle Rotating Latitude/Longitude Orbit Lines */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1080 1920"
      >
        <g transform={`rotate(${orbitRot} 540 650)`}>
          <ellipse
            cx="540"
            cy="650"
            rx="500"
            ry="230"
            fill="none"
            stroke="#34D399"
            strokeOpacity="0.14"
            strokeWidth="2"
            strokeDasharray="10 14"
          />
          <ellipse
            cx="540"
            cy="650"
            rx="230"
            ry="500"
            fill="none"
            stroke="#FBBF24"
            strokeOpacity="0.12"
            strokeWidth="2"
            strokeDasharray="10 14"
          />
        </g>
      </svg>

      <div
        className="absolute inset-x-0 flex flex-col items-center px-12"
        style={{ top: 140 }}
      >
        <div
          className="mb-6 rounded-full px-7 py-3"
          style={{
            backgroundColor: "rgba(52, 211, 153, 0.16)",
            border: "2px solid #34D399",
            boxShadow: "0 0 26px rgba(52, 211, 153, 0.34)",
            scale: interpolate(headerSpring, [0, 1], [0.85, 1]),
          }}
        >
          <span
            style={{
              fontFamily: MONO_FONT,
              fontWeight: 800,
              fontSize: 22,
              letterSpacing: "0.08em",
              color: "#6EE7B7",
            }}
          >
            #03 // ANCIENT EARTH
          </span>
        </div>

        <CyberBrowserWindow
          url="dinosaurpictures.org/ancient-earth"
          tabLabel="TIME MACHINE"
          typingStartFrame={4}
          typingEndFrame={32}
          accentColor="#34D399"
        >
          <div className="flex flex-col gap-5 p-7" style={{ height: 950 }}>
            {/* City Search Input Bar */}
            <div
              className="flex items-center justify-between rounded-2xl px-6 py-4"
              style={{
                backgroundColor: "#061114",
                border: "1.5px solid rgba(52, 211, 153, 0.45)",
              }}
            >
              <div className="flex items-center gap-3">
                <span style={{ fontSize: 26 }}>📍</span>
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 700,
                    fontSize: 26,
                    color: "#FFFFFF",
                  }}
                >
                  {cityChars > 0 ? cityPrompt.slice(0, cityChars) : "Search city..."}
                </span>
              </div>
              <span
                className="rounded-xl px-4 py-1.5"
                style={{
                  backgroundColor: "#34D399",
                  color: "#061114",
                  fontFamily: MONO_FONT,
                  fontWeight: 800,
                  fontSize: 18,
                }}
              >
                PINNED
              </span>
            </div>

            {/* Wireframe Globe with Morphing/Shifting Continental Landmasses */}
            <div
              className="relative flex flex-1 items-center justify-center overflow-hidden rounded-2xl"
              style={{
                backgroundColor: "#050E10",
                border: "1px solid rgba(52, 211, 153, 0.25)",
              }}
            >
              <svg viewBox="0 0 600 440" className="h-full w-full">
                {/* Globe Circle & Grid */}
                <circle
                  cx="300"
                  cy="220"
                  r="185"
                  fill="rgba(16, 185, 129, 0.06)"
                  stroke="#34D399"
                  strokeOpacity="0.45"
                  strokeWidth="2.5"
                />
                <ellipse
                  cx="300"
                  cy="220"
                  rx="185"
                  ry="70"
                  fill="none"
                  stroke="#34D399"
                  strokeOpacity="0.2"
                  strokeWidth="1.5"
                />
                <ellipse
                  cx="300"
                  cy="220"
                  rx="85"
                  ry="185"
                  fill="none"
                  stroke="#34D399"
                  strokeOpacity="0.2"
                  strokeWidth="1.5"
                />

                {/* Shifting Continental Landmasses -> Merging into Pangaea */}
                <g transform={`translate(${leftPlateShift}, 0)`}>
                  <path
                    d="M 210 120 L 285 110 L 300 175 L 250 220 L 200 185 Z"
                    fill="rgba(52, 211, 153, 0.32)"
                    stroke="#34D399"
                    strokeWidth="2.5"
                  />
                  {/* City Pin moving with landmass */}
                  <circle cx="252" cy="164" r="10" fill="#FFE047" />
                  <circle cx="252" cy="164" r="20" fill="none" stroke="#FFE047" strokeWidth="2.5" />
                </g>

                <g transform={`translate(${rightPlateShift}, 0)`}>
                  <path
                    d="M 295 105 L 395 120 L 410 195 L 340 225 L 295 180 Z"
                    fill="rgba(16, 185, 129, 0.28)"
                    stroke="#6EE7B7"
                    strokeWidth="2.5"
                  />
                </g>

                <g transform={`translate(0, ${southPlateShift})`}>
                  <path
                    d="M 235 230 L 345 235 L 365 315 L 290 350 L 240 300 Z"
                    fill="rgba(251, 191, 36, 0.24)"
                    stroke="#FBBF24"
                    strokeWidth="2.5"
                  />
                </g>
              </svg>

              <div
                className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full px-6 py-2"
                style={{
                  backgroundColor: "rgba(6, 17, 20, 0.9)",
                  border: "1.5px solid #FFE047",
                  fontFamily: MONO_FONT,
                  fontWeight: 800,
                  fontSize: 20,
                  color: "#FFE047",
                }}
              >
                {myaValue >= 200 ? "SUPERCONTINENT: PANGAEA" : `TECTONIC ERA: ${myaValue} MYA`}
              </div>
            </div>

            {/* Rewinding Timeline Slider: 0 MYA -> 240 MYA */}
            <div
              className="flex flex-col gap-3 rounded-2xl p-6"
              style={{
                backgroundColor: "#061114",
                border: "1px solid rgba(52, 211, 153, 0.28)",
              }}
            >
              <div className="flex items-center justify-between">
                <span
                  style={{
                    fontFamily: DISPLAY_FONT,
                    fontWeight: 900,
                    fontSize: 30,
                    color: "#FFFFFF",
                  }}
                >
                  {myaValue === 0 ? "0 MYA (Today)" : `${myaValue} Million Years Ago`}
                </span>
                <span
                  style={{
                    fontFamily: BODY_FONT,
                    fontWeight: 700,
                    fontSize: 20,
                    color: "#34D399",
                  }}
                >
                  BEFORE HUMANS
                </span>
              </div>

              <div
                className="relative h-5 w-full overflow-hidden rounded-full"
                style={{ backgroundColor: "#1E293B" }}
              >
                <div
                  className="h-full"
                  style={{
                    width: `${Math.round(rewindProgress * 100)}%`,
                    background: "linear-gradient(90deg, #34D399 0%, #FFE047 100%)",
                  }}
                />
              </div>

              <div
                className="flex justify-between"
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 700,
                  fontSize: 17,
                  color: "#94A3B8",
                }}
              >
                <span>0 MYA (Today)</span>
                <span>120 MYA (Dinosaurs)</span>
                <span style={{ color: "#FFE047" }}>240 MYA (Pangaea)</span>
              </div>
            </div>
          </div>
        </CyberBrowserWindow>
      </div>
    </AbsoluteFill>
  );
};


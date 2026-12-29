import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";
import { CyberBrowserWindow } from "./CyberBrowserWindow";

const STATION_DOTS = [
  { lat: -15, lonOffset: -90, city: "NEW YORK" },
  { lat: 28, lonOffset: -30, city: "LONDON" },
  { lat: -22, lonOffset: 20, city: "CAIRO" },
  { lat: 12, lonOffset: 75, city: "TOKYO" },
  { lat: -48, lonOffset: 115, city: "SYDNEY" },
  { lat: 48, lonOffset: -135, city: "SÃO PAULO" },
  { lat: 8, lonOffset: 10, city: "BERLIN" },
  { lat: -5, lonOffset: 140, city: "SEOUL" },
] as const;

export const RadioGardenScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 210 },
  });

  // Rotating orbital background rings
  const orbitRot = (frame * 0.6) % 360;
  const radarPulse = (frame % 60) / 60;

  // Globe spin offset + reticle lock around frame 62 ("pick a city")
  const globePhase = frame * 0.045;
  const lockSpring = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 12, stiffness: 230 },
  });
  const isLocked = frame >= 58;

  return (
    <AbsoluteFill
      className="overflow-hidden"
      style={{
        background: "radial-gradient(circle at 50% 35%, #071A2F 0%, #040D1A 72%)",
      }}
    >
      {/* Rotating Orbital Rings & Emerald Radar Pulses in Background */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1080 1920"
      >
        <g transform={`rotate(${orbitRot} 540 680)`}>
          <circle
            cx="540"
            cy="680"
            r="460"
            fill="none"
            stroke="#00FF9D"
            strokeOpacity="0.14"
            strokeWidth="2"
            strokeDasharray="14 14"
          />
          <circle
            cx="540"
            cy="680"
            r="610"
            fill="none"
            stroke="#00D8FF"
            strokeOpacity="0.1"
            strokeWidth="2"
            strokeDasharray="8 18"
          />
        </g>
        <circle
          cx="540"
          cy="680"
          r={180 + radarPulse * 380}
          fill="none"
          stroke="#00FF9D"
          strokeWidth="3"
          strokeOpacity={(1 - radarPulse) * 0.3}
        />
      </svg>

      <div
        className="absolute inset-x-0 flex flex-col items-center px-12"
        style={{ top: 140 }}
      >
        {/* Top Site Badge */}
        <div
          className="mb-6 rounded-full px-7 py-3"
          style={{
            backgroundColor: "rgba(0, 255, 157, 0.14)",
            border: "2px solid #00FF9D",
            boxShadow: "0 0 28px rgba(0, 255, 157, 0.34)",
            scale: interpolate(headerSpring, [0, 1], [0.85, 1]),
          }}
        >
          <span
            style={{
              fontFamily: MONO_FONT,
              fontWeight: 800,
              fontSize: 22,
              letterSpacing: "0.08em",
              color: "#00FF9D",
            }}
          >
            #01 // RADIO GARDEN
          </span>
        </div>

        <CyberBrowserWindow
          url="radio.garden"
          tabLabel="LIVE RADIO"
          typingStartFrame={4}
          typingEndFrame={32}
          accentColor="#00FF9D"
        >
          <div className="flex flex-col gap-6 p-7" style={{ height: 950 }}>
            {/* Rotating Wireframe Earth Globe with Glowing Station Dots */}
            <div
              className="relative flex flex-1 items-center justify-center overflow-hidden rounded-2xl"
              style={{
                backgroundColor: "#020812",
                border: "1px solid rgba(0, 255, 157, 0.25)",
              }}
            >
              <svg viewBox="0 0 560 460" className="h-full w-full">
                {/* Outer Atmospheric Glow */}
                <circle
                  cx="280"
                  cy="230"
                  r="186"
                  fill="rgba(0, 255, 157, 0.05)"
                  stroke="#00FF9D"
                  strokeOpacity="0.45"
                  strokeWidth="2.5"
                />
                {/* Latitude Lines */}
                {[-95, -45, 0, 45, 95].map((dy) => {
                  const rx = Math.sqrt(Math.max(1, 186 * 186 - dy * dy));
                  return (
                    <ellipse
                      key={dy}
                      cx="280"
                      cy={230 + dy}
                      rx={rx}
                      ry={rx * 0.22}
                      fill="none"
                      stroke="#00D8FF"
                      strokeOpacity="0.2"
                      strokeWidth="1.5"
                    />
                  );
                })}
                {/* Rotating Wireframe Meridians */}
                {[0, 1, 2, 3].map((idx) => {
                  const angle = globePhase + (idx * Math.PI) / 4;
                  const rx = Math.abs(Math.cos(angle)) * 186;
                  return (
                    <ellipse
                      key={idx}
                      cx="280"
                      cy="230"
                      rx={Math.max(8, rx)}
                      ry="186"
                      fill="none"
                      stroke="#00FF9D"
                      strokeOpacity="0.22"
                      strokeWidth="1.5"
                    />
                  );
                })}

                {/* Glowing Green Radio Station Dots */}
                {STATION_DOTS.map((dot, idx) => {
                  const theta = globePhase + (dot.lonOffset * Math.PI) / 180;
                  const xOffset = Math.sin(theta) * 165;
                  const visible = Math.cos(theta) > -0.2;
                  if (!visible) {
                    return null;
                  }
                  const cx = 280 + xOffset;
                  const cy = 230 + dot.lat * 2.1;
                  const isTokyo = dot.city === "TOKYO";
                  return (
                    <g key={idx}>
                      <circle
                        cx={cx}
                        cy={cy}
                        r={isTokyo ? 12 : 7}
                        fill="#00FF9D"
                        fillOpacity={isTokyo ? 0.35 : 0.25}
                      />
                      <circle cx={cx} cy={cy} r={isTokyo ? 6 : 4} fill="#00FF9D" />
                    </g>
                  );
                })}

                {/* Targeting Reticle */}
                <g
                  transform="translate(335, 200)"
                  style={{
                    scale: isLocked ? interpolate(lockSpring, [0, 1], [1.45, 1]) : 1,
                  }}
                >
                  <circle
                    cx="0"
                    cy="0"
                    r="28"
                    fill="none"
                    stroke="#FFE047"
                    strokeWidth="3"
                    strokeDasharray="8 6"
                  />
                  <line x1="-38" y1="0" x2="-16" y2="0" stroke="#FFE047" strokeWidth="3" />
                  <line x1="16" y1="0" x2="38" y2="0" stroke="#FFE047" strokeWidth="3" />
                  <line x1="0" y1="-38" x2="0" y2="-16" stroke="#FFE047" strokeWidth="3" />
                  <line x1="0" y1="16" x2="0" y2="38" stroke="#FFE047" strokeWidth="3" />
                </g>
              </svg>

              {/* Locked Station Readout Pill */}
              <div
                className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full px-6 py-3"
                style={{
                  backgroundColor: "rgba(4, 13, 26, 0.92)",
                  border: "2px solid #00FF9D",
                  boxShadow: "0 0 24px rgba(0, 255, 157, 0.4)",
                  scale: interpolate(lockSpring, [0, 1], [0.78, 1]),
                  opacity: interpolate(Math.max(0, frame - 58), [0, 4], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                <span className="h-3 w-3 rounded-full bg-[#00FF9D]" />
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 800,
                    fontSize: 22,
                    color: "#FFFFFF",
                    whiteSpace: "nowrap",
                  }}
                >
                  TOKYO • LIVE 94.7 FM
                </span>
              </div>
            </div>

            {/* Live Audio Equalizer Wave */}
            <div
              className="flex flex-col gap-3 rounded-2xl px-6 py-5"
              style={{
                backgroundColor: "rgba(4, 13, 26, 0.9)",
                border: "1px solid rgba(0, 255, 157, 0.28)",
              }}
            >
              <div className="flex items-center justify-between">
                <span
                  style={{
                    fontFamily: DISPLAY_FONT,
                    fontWeight: 800,
                    fontSize: 24,
                    color: "#FFFFFF",
                  }}
                >
                  Live Global Radio Stream
                </span>
                <span
                  style={{
                    fontFamily: BODY_FONT,
                    fontWeight: 700,
                    fontSize: 19,
                    color: "#00FF9D",
                  }}
                >
                  8,000+ CITIES
                </span>
              </div>

              <div className="flex h-20 items-end justify-between gap-2 pt-2">
                {Array.from({ length: 24 }).map((_, idx) => {
                  const wave =
                    0.28 +
                    0.72 *
                      Math.abs(Math.sin(frame * 0.28 + idx * 0.55) * Math.cos(frame * 0.14 - idx * 0.3));
                  const barHeight = Math.round(14 + wave * 60);
                  return (
                    <div
                      key={idx}
                      className="flex-1 rounded-t-md"
                      style={{
                        height: barHeight,
                        background: "linear-gradient(180deg, #00FF9D 0%, #00D8FF 100%)",
                      }}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </CyberBrowserWindow>
      </div>
    </AbsoluteFill>
  );
};


import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";
import { CyberBrowserWindow } from "./CyberBrowserWindow";

const ATTACK_ARCS = [
  {
    id: "us-eu",
    label: "US ➔ EU",
    path: "M 225 220 Q 355 110 475 185",
    endX: 475,
    endY: 185,
    color: "#FF3B5C",
    delay: 65,
  },
  {
    id: "asia-us",
    label: "ASIA ➔ US",
    path: "M 695 235 Q 460 65 210 215",
    endX: 210,
    endY: 215,
    color: "#00D8FF",
    delay: 105,
  },
  {
    id: "eu-latam",
    label: "EU ➔ SA",
    path: "M 485 190 Q 380 280 295 365",
    endX: 295,
    endY: 365,
    color: "#00FF9D",
    delay: 155,
  },
  {
    id: "asia-eu",
    label: "ASIA ➔ EU",
    path: "M 675 245 Q 580 120 490 180",
    endX: 490,
    endY: 180,
    color: "#FF3B5C",
    delay: 205,
  },
] as const;

export const CybermapBrowser: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 210 },
  });

  // Live threat counter ticking upward continuously
  const threatsDetected = Math.round(
    interpolate(frame, [0, 307], [1428400, 1439650], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  return (
    <AbsoluteFill>
      <div
        className="absolute inset-x-0 flex flex-col items-center px-12"
        style={{ top: 140 }}
      >
        {/* Top Site Pill */}
        <div
          className="mb-6 flex items-center gap-3 rounded-full px-7 py-3"
          style={{
            backgroundColor: "rgba(0, 216, 255, 0.14)",
            border: "2px solid #00D8FF",
            boxShadow: "0 0 26px rgba(0, 216, 255, 0.32)",
            scale: interpolate(headerSpring, [0, 1], [0.85, 1]),
          }}
        >
          <span
            style={{
              fontFamily: MONO_FONT,
              fontWeight: 800,
              fontSize: 22,
              letterSpacing: "0.08em",
              color: "#00D8FF",
            }}
          >
            #01 // KASPERSKY CYBERMAP
          </span>
        </div>

        <CyberBrowserWindow
          url="cybermap.kaspersky.com"
          tabLabel="LIVE THREATS"
          typingStartFrame={6}
          typingEndFrame={46}
          accentColor="#00D8FF"
        >
          <div className="flex flex-col gap-6 p-7" style={{ height: 950 }}>
            {/* Top Telemetry Header */}
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 700,
                    fontSize: 18,
                    color: "#00FF9D",
                  }}
                >
                  ● REAL-TIME THREAT STREAM
                </span>
                <span
                  style={{
                    fontFamily: DISPLAY_FONT,
                    fontWeight: 900,
                    fontSize: 42,
                    color: "#FFFFFF",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {threatsDetected.toLocaleString()}
                </span>
              </div>

              <div
                className="rounded-xl px-4 py-2.5 text-right"
                style={{
                  backgroundColor: "rgba(255, 59, 92, 0.14)",
                  border: "1px solid rgba(255, 59, 92, 0.55)",
                }}
              >
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 700,
                    fontSize: 16,
                    color: "#FF3B5C",
                  }}
                >
                  ACTIVE VECTORS
                </div>
                <div
                  style={{
                    fontFamily: DISPLAY_FONT,
                    fontWeight: 800,
                    fontSize: 26,
                    color: "#FFFFFF",
                  }}
                >
                  OAS · IDS · MAV
                </div>
              </div>
            </div>

            {/* 3D-Style Wireframe Globe / World Map SVG */}
            <div
              className="relative flex flex-1 items-center justify-center overflow-hidden rounded-2xl"
              style={{
                backgroundColor: "#040812",
                border: "1px solid rgba(0, 216, 255, 0.24)",
              }}
            >
              <svg viewBox="0 0 880 460" className="h-full w-full">
                {/* 3D Wireframe Globe Latitude/Longitude Grid */}
                <ellipse
                  cx="440"
                  cy="230"
                  rx="390"
                  ry="205"
                  fill="rgba(0, 216, 255, 0.04)"
                  stroke="#00D8FF"
                  strokeOpacity="0.28"
                  strokeWidth="2"
                />
                <ellipse
                  cx="440"
                  cy="230"
                  rx="260"
                  ry="205"
                  fill="none"
                  stroke="#00D8FF"
                  strokeOpacity="0.16"
                  strokeWidth="1.5"
                />
                <ellipse
                  cx="440"
                  cy="230"
                  rx="130"
                  ry="205"
                  fill="none"
                  stroke="#00D8FF"
                  strokeOpacity="0.16"
                  strokeWidth="1.5"
                />
                <line
                  x1="50"
                  y1="230"
                  x2="830"
                  y2="230"
                  stroke="#00D8FF"
                  strokeOpacity="0.2"
                  strokeWidth="1.5"
                />
                <ellipse
                  cx="440"
                  cy="230"
                  rx="390"
                  ry="102"
                  fill="none"
                  stroke="#00D8FF"
                  strokeOpacity="0.16"
                  strokeWidth="1.5"
                />

                {/* Stylized Wireframe Continents */}
                <g
                  fill="rgba(0, 216, 255, 0.14)"
                  stroke="#00D8FF"
                  strokeOpacity="0.55"
                  strokeWidth="1.8"
                >
                  {/* North America */}
                  <path d="M 140 135 L 250 115 L 290 165 L 245 235 L 195 245 L 155 190 Z" />
                  {/* South America */}
                  <path d="M 250 265 L 325 275 L 340 345 L 295 405 L 265 370 L 245 305 Z" />
                  {/* Europe */}
                  <path d="M 435 125 L 525 118 L 540 185 L 470 202 L 430 175 Z" />
                  {/* Africa */}
                  <path d="M 445 215 L 535 220 L 560 305 L 505 378 L 455 320 L 435 255 Z" />
                  {/* Asia */}
                  <path d="M 545 115 L 735 130 L 760 225 L 675 275 L 580 245 L 545 180 Z" />
                  {/* Australia */}
                  <path d="M 675 315 L 755 315 L 765 365 L 695 378 L 668 350 Z" />
                </g>

                {/* Animated Laser Attack Arcs & Impact Rings */}
                {ATTACK_ARCS.map((arc) => {
                  const local = (frame - arc.delay + 300) % 120;
                  const arcProgress = interpolate(local, [0, 48], [1, 0], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  });
                  const pulseR = interpolate(local, [42, 90], [4, 34], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  });
                  const pulseOp = interpolate(local, [42, 90], [0.9, 0], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  });

                  return (
                    <g key={arc.id}>
                      <path
                        d={arc.path}
                        fill="none"
                        stroke={arc.color}
                        strokeWidth="4.5"
                        strokeLinecap="round"
                        pathLength={1}
                        strokeDasharray="1"
                        strokeDashoffset={arcProgress}
                      />
                      <circle
                        cx={arc.endX}
                        cy={arc.endY}
                        r={pulseR}
                        fill="none"
                        stroke={arc.color}
                        strokeWidth="3"
                        strokeOpacity={pulseOp}
                      />
                      <circle
                        cx={arc.endX}
                        cy={arc.endY}
                        r="6"
                        fill={arc.color}
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Corner Overlay Legend */}
              <div
                className="absolute bottom-4 left-4 flex items-center gap-4 rounded-xl px-4 py-2"
                style={{
                  backgroundColor: "rgba(7, 11, 20, 0.85)",
                  border: "1px solid rgba(0, 216, 255, 0.3)",
                }}
              >
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 16,
                    fontWeight: 700,
                    color: "#FF3B5C",
                  }}
                >
                  ● DDoS / MALWARE
                </span>
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 16,
                    fontWeight: 700,
                    color: "#00D8FF",
                  }}
                >
                  ● NETWORK SCAN
                </span>
              </div>
            </div>

            {/* Live Threat Feed Ticker Cards */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { route: "US ➔ EU", type: "OAS-DETECT", color: "#FF3B5C", delay: 75 },
                { route: "ASIA ➔ US", type: "PORT-SCAN", color: "#00D8FF", delay: 115 },
                { route: "EU ➔ SA", type: "EXPLOIT", color: "#00FF9D", delay: 160 },
              ].map((item) => {
                const pop = spring({
                  frame: Math.max(0, frame - item.delay),
                  fps,
                  config: { damping: 14, stiffness: 220 },
                });
                return (
                  <div
                    key={item.route}
                    className="flex flex-col gap-1 rounded-2xl p-4"
                    style={{
                      backgroundColor: "rgba(15, 23, 42, 0.9)",
                      border: `1px solid ${item.color}55`,
                      scale: interpolate(pop, [0, 1], [0.85, 1]),
                    }}
                  >
                    <span
                      style={{
                        fontFamily: MONO_FONT,
                        fontWeight: 700,
                        fontSize: 16,
                        color: item.color,
                      }}
                    >
                      {item.type}
                    </span>
                    <span
                      style={{
                        fontFamily: BODY_FONT,
                        fontWeight: 800,
                        fontSize: 26,
                        color: "#FFFFFF",
                      }}
                    >
                      {item.route}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </CyberBrowserWindow>
      </div>
    </AbsoluteFill>
  );
};


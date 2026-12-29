import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";
import { CyberBrowserWindow } from "./CyberBrowserWindow";

const quadPoint = (
  t: number,
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
): [number, number] => {
  const mt = 1 - t;
  const x = mt * mt * p0[0] + 2 * mt * t * p1[0] + t * t * p2[0];
  const y = mt * mt * p0[1] + 2 * mt * t * p1[1] + t * t * p2[1];
  return [x, y];
};

export const LiveEarthHud: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 210 },
  });

  const radarSweep = (frame * 3.8) % 360;

  // Parametric progress along flight, shipping, and orbital paths
  const planeT = interpolate(frame, [30, 240], [0.05, 0.92], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shipT = interpolate(frame, [45, 250], [0.08, 0.88], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const satT = interpolate(frame, [15, 255], [0.1, 0.95], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const [planeX, planeY] = quadPoint(planeT, [90, 320], [420, 80], [770, 210]);
  const [shipX, shipY] = quadPoint(shipT, [160, 410], [430, 360], [720, 420]);
  const [satX, satY] = quadPoint(satT, [760, 75], [440, 210], [110, 120]);

  // Picture-in-picture "CAM-04 • TOKYO [REC ●]" pops in at frame 120 ("live cameras")
  const camDelay = 120;
  const camLocal = Math.max(0, frame - camDelay);
  const camSpring = spring({
    frame: camLocal,
    fps,
    config: { damping: 12, stiffness: 220, mass: 0.75 },
  });
  const recBlink = Math.floor(frame / 10) % 2 === 0;

  return (
    <AbsoluteFill>
      <div
        className="absolute inset-x-0 flex flex-col items-center px-12"
        style={{ top: 140 }}
      >
        <div
          className="mb-6 flex items-center gap-3 rounded-full px-7 py-3"
          style={{
            backgroundColor: "rgba(0, 255, 157, 0.14)",
            border: "2px solid #00FF9D",
            boxShadow: "0 0 26px rgba(0, 255, 157, 0.3)",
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
            #02 // LIVE EARTH MAP
          </span>
        </div>

        <CyberBrowserWindow
          url="liveearthmap.com"
          tabLabel="SATELLITE HUD"
          typingStartFrame={6}
          typingEndFrame={36}
          accentColor="#00FF9D"
        >
          <div className="relative flex flex-col gap-5 p-7" style={{ height: 950 }}>
            {/* Top Asset Filter Badges */}
            <div className="flex items-center justify-between gap-3">
              {[
                { label: "✈️ PLANES", count: "12,480", delay: 56, color: "#00D8FF" },
                { label: "🚢 SHIPS", count: "8,912", delay: 74, color: "#00FF9D" },
                { label: "🛰️ SATELLITES", count: "2,140", delay: 92, color: "#FFE047" },
              ].map((item) => {
                const pop = spring({
                  frame: Math.max(0, frame - item.delay),
                  fps,
                  config: { damping: 14, stiffness: 230 },
                });
                return (
                  <div
                    key={item.label}
                    className="flex flex-1 items-center justify-between rounded-xl px-4 py-3"
                    style={{
                      backgroundColor: "rgba(15, 23, 42, 0.92)",
                      border: `1.5px solid ${item.color}66`,
                      scale: interpolate(pop, [0, 1], [0.86, 1]),
                    }}
                  >
                    <span
                      style={{
                        fontFamily: BODY_FONT,
                        fontWeight: 800,
                        fontSize: 20,
                        color: "#FFFFFF",
                      }}
                    >
                      {item.label}
                    </span>
                    <span
                      style={{
                        fontFamily: MONO_FONT,
                        fontWeight: 700,
                        fontSize: 18,
                        color: item.color,
                      }}
                    >
                      {item.count}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Tactical Satellite Radar Canvas */}
            <div
              className="relative flex-1 overflow-hidden rounded-2xl"
              style={{
                backgroundColor: "#040914",
                border: "1px solid rgba(0, 255, 157, 0.28)",
                backgroundImage:
                  "linear-gradient(to right, rgba(0,255,157,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,255,157,0.06) 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            >
              <svg viewBox="0 0 880 540" className="h-full w-full">
                {/* Concentric Radar Rings */}
                <circle
                  cx="440"
                  cy="270"
                  r="230"
                  fill="none"
                  stroke="#00FF9D"
                  strokeOpacity="0.22"
                  strokeWidth="1.5"
                />
                <circle
                  cx="440"
                  cy="270"
                  r="150"
                  fill="none"
                  stroke="#00FF9D"
                  strokeOpacity="0.22"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                />
                <circle
                  cx="440"
                  cy="270"
                  r="75"
                  fill="none"
                  stroke="#00FF9D"
                  strokeOpacity="0.22"
                  strokeWidth="1.5"
                />

                {/* Sweeping Radar Beam */}
                <g transform={`rotate(${radarSweep} 440 270)`}>
                  <path
                    d="M 440 270 L 440 40 A 230 230 0 0 1 605 110 Z"
                    fill="rgba(0, 255, 157, 0.12)"
                  />
                  <line
                    x1="440"
                    y1="270"
                    x2="440"
                    y2="40"
                    stroke="#00FF9D"
                    strokeOpacity="0.7"
                    strokeWidth="2.5"
                  />
                </g>

                {/* Dotted Flight, Shipping & Satellite Orbit Paths */}
                <path
                  d="M 90 320 Q 420 80 770 210"
                  fill="none"
                  stroke="#00D8FF"
                  strokeWidth="3"
                  strokeDasharray="9 9"
                  strokeOpacity="0.75"
                />
                <path
                  d="M 160 410 Q 430 360 720 420"
                  fill="none"
                  stroke="#00FF9D"
                  strokeWidth="3"
                  strokeDasharray="9 9"
                  strokeOpacity="0.75"
                />
                <path
                  d="M 760 75 Q 440 210 110 120"
                  fill="none"
                  stroke="#FFE047"
                  strokeWidth="2.5"
                  strokeDasharray="7 9"
                  strokeOpacity="0.7"
                />

                {/* Moving Plane, Ship, and Satellite Markers */}
                <g transform={`translate(${planeX}, ${planeY})`}>
                  <circle r="24" fill="rgba(0, 216, 255, 0.22)" stroke="#00D8FF" strokeWidth="2" />
                  <text textAnchor="middle" dominantBaseline="central" fontSize="28">
                    ✈️
                  </text>
                </g>
                <g transform={`translate(${shipX}, ${shipY})`}>
                  <circle r="24" fill="rgba(0, 255, 157, 0.22)" stroke="#00FF9D" strokeWidth="2" />
                  <text textAnchor="middle" dominantBaseline="central" fontSize="28">
                    🚢
                  </text>
                </g>
                <g transform={`translate(${satX}, ${satY})`}>
                  <circle r="24" fill="rgba(255, 224, 71, 0.22)" stroke="#FFE047" strokeWidth="2" />
                  <text textAnchor="middle" dominantBaseline="central" fontSize="28">
                    🛰️
                  </text>
                </g>
              </svg>

              {/* Picture-in-Picture Live Camera Viewfinder: CAM-04 • TOKYO [REC ●] */}
              <div
                className="absolute bottom-5 right-5 flex w-[380px] flex-col overflow-hidden rounded-2xl"
                style={{
                  backgroundColor: "#070B14",
                  border: "2px solid #00D8FF",
                  boxShadow: "0 0 28px rgba(0, 216, 255, 0.4)",
                  scale: interpolate(camSpring, [0, 1], [0.7, 1]),
                  opacity: interpolate(camLocal, [0, 4], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                <div
                  className="flex items-center justify-between px-4 py-2.5"
                  style={{
                    backgroundColor: "rgba(15, 23, 42, 0.95)",
                    borderBottom: "1px solid rgba(0, 216, 255, 0.25)",
                  }}
                >
                  <span
                    style={{
                      fontFamily: MONO_FONT,
                      fontWeight: 800,
                      fontSize: 17,
                      color: "#FFFFFF",
                    }}
                  >
                    CAM-04 • TOKYO
                  </span>
                  <span
                    style={{
                      fontFamily: MONO_FONT,
                      fontWeight: 800,
                      fontSize: 17,
                      color: "#FF3B5C",
                      opacity: recBlink ? 1 : 0.3,
                    }}
                  >
                    [REC ●]
                  </span>
                </div>

                {/* Stylized Live Neon Skyline Viewfinder */}
                <div
                  className="relative flex h-36 items-end justify-around px-4 pb-0 pt-6"
                  style={{
                    background:
                      "linear-gradient(180deg, #0A1328 0%, #111D3A 100%)",
                  }}
                >
                  {[52, 86, 68, 104, 74, 92, 58].map((h, i) => (
                    <div
                      key={i}
                      className="w-8 rounded-t-md"
                      style={{
                        height: h,
                        backgroundColor: i % 2 === 0 ? "#1E293B" : "#0F172A",
                        borderTop: `3px solid ${i % 2 === 0 ? "#00D8FF" : "#00FF9D"}`,
                      }}
                    />
                  ))}
                  <span
                    className="absolute left-3 top-2.5"
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: 14,
                      color: "#00FF9D",
                    }}
                  >
                    35.6762° N, 139.6503° E
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Coordinate Strip */}
            <div className="flex items-center justify-between px-2">
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 600,
                  fontSize: 19,
                  color: "#94A3B8",
                }}
              >
                FEED: <span style={{ color: "#00FF9D" }}>GLOBAL TELEMETRY</span>
              </span>
              <span
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontWeight: 800,
                  fontSize: 20,
                  color: "#00D8FF",
                }}
              >
                ALL ON ONE SINGLE MAP
              </span>
            </div>
          </div>
        </CyberBrowserWindow>
      </div>
    </AbsoluteFill>
  );
};


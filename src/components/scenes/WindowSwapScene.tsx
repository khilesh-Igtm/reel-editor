import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";
import { CyberBrowserWindow } from "./CyberBrowserWindow";

const BOKEH_PARTICLES = [
  { x: 140, y: 240, r: 90, speed: 0.7, color: "rgba(251, 191, 36, 0.18)" },
  { x: 890, y: 310, r: 120, speed: 0.5, color: "rgba(244, 114, 182, 0.18)" },
  { x: 220, y: 1180, r: 110, speed: 0.6, color: "rgba(251, 146, 60, 0.16)" },
  { x: 860, y: 1080, r: 80, speed: 0.8, color: "rgba(253, 224, 71, 0.15)" },
] as const;

export const WindowSwapScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 210 },
  });

  // Midway "Next Window ➔" click animation around frames 104..118
  const CLICK_FRAME = 108;
  const isSwapped = frame >= CLICK_FRAME;
  const btnScale =
    frame < 102
      ? 1
      : frame < CLICK_FRAME
        ? interpolate(frame, [102, CLICK_FRAME], [1, 0.9], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : interpolate(frame, [CLICK_FRAME, 116], [0.9, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

  const swapFlash =
    frame >= CLICK_FRAME && frame <= CLICK_FRAME + 10
      ? interpolate(frame, [CLICK_FRAME, CLICK_FRAME + 10], [0.55, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  const cloudShift = (frame * 1.1) % 240;

  return (
    <AbsoluteFill
      className="overflow-hidden"
      style={{
        background: "linear-gradient(155deg, #1F1326 0%, #3B1D36 58%, #522637 100%)",
      }}
    >
      {/* Drifting Window-Light Bokeh Particles */}
      {BOKEH_PARTICLES.map((b, idx) => (
        <div
          key={idx}
          aria-hidden="true"
          className="pointer-events-none absolute rounded-full"
          style={{
            left: b.x,
            top: b.y,
            width: b.r * 2,
            height: b.r * 2,
            background: `radial-gradient(circle, ${b.color} 0%, transparent 72%)`,
            translate: `${Math.sin((frame / fps) * b.speed + idx) * 26}px ${Math.cos((frame / fps) * b.speed + idx) * 22}px`,
          }}
        />
      ))}

      <div
        className="absolute inset-x-0 flex flex-col items-center px-12"
        style={{ top: 140 }}
      >
        <div
          className="mb-6 rounded-full px-7 py-3"
          style={{
            backgroundColor: "rgba(251, 191, 36, 0.16)",
            border: "2px solid #FBBF24",
            boxShadow: "0 0 26px rgba(251, 191, 36, 0.34)",
            scale: interpolate(headerSpring, [0, 1], [0.85, 1]),
          }}
        >
          <span
            style={{
              fontFamily: MONO_FONT,
              fontWeight: 800,
              fontSize: 22,
              letterSpacing: "0.08em",
              color: "#FBBF24",
            }}
          >
            #02 // WINDOWSWAP
          </span>
        </div>

        <CyberBrowserWindow
          url="window-swap.com"
          tabLabel="COZY VIEW"
          typingStartFrame={4}
          typingEndFrame={32}
          accentColor="#FBBF24"
        >
          <div className="flex flex-col gap-5 p-7" style={{ height: 950 }}>
            {/* Cozy Framed Scenic Window View */}
            <div
              className="relative flex-1 overflow-hidden rounded-2xl"
              style={{
                border: "12px solid #2A1B2E",
                background: isSwapped
                  ? "linear-gradient(180deg, #1E293B 0%, #475569 52%, #0F172A 100%)"
                  : "linear-gradient(180deg, #312E81 0%, #C084FC 45%, #FDBA74 82%, #1E1B4B 100%)",
              }}
            >
              {/* Moving Clouds */}
              <svg viewBox="0 0 800 520" className="h-full w-full">
                <g transform={`translate(${cloudShift - 60}, 65)`} fill="#FFFFFF" fillOpacity={isSwapped ? 0.25 : 0.45}>
                  <ellipse cx="140" cy="40" rx="75" ry="28" />
                  <ellipse cx="180" cy="30" rx="55" ry="26" />
                  <ellipse cx="480" cy="70" rx="88" ry="30" />
                  <ellipse cx="530" cy="60" rx="60" ry="28" />
                </g>

                {/* Scenic Distant Mountains / Rooftops */}
                <path
                  d="M 0 360 L 140 270 L 290 345 L 440 245 L 620 330 L 800 260 L 800 520 L 0 520 Z"
                  fill={isSwapped ? "#0F172A" : "#2E1065"}
                  fillOpacity="0.85"
                />

                {/* City Silhouette & Warm Glowing Windows */}
                {[
                  { x: 40, w: 90, h: 170 },
                  { x: 145, w: 110, h: 210 },
                  { x: 270, w: 85, h: 140 },
                  { x: 375, w: 120, h: 225 },
                  { x: 515, w: 95, h: 165 },
                  { x: 630, w: 130, h: 195 },
                ].map((b, i) => (
                  <g key={i}>
                    <rect
                      x={b.x}
                      y={520 - b.h}
                      width={b.w}
                      height={b.h}
                      fill="#130D1E"
                    />
                    <rect
                      x={b.x + 18}
                      y={520 - b.h + 24}
                      width="18"
                      height="24"
                      rx="2"
                      fill="#FBBF24"
                      fillOpacity="0.85"
                    />
                    <rect
                      x={b.x + 48}
                      y={520 - b.h + 62}
                      width="18"
                      height="24"
                      rx="2"
                      fill="#FDE047"
                      fillOpacity="0.7"
                    />
                  </g>
                ))}

                {/* Animated Gentle Rain Streaks after switching to Rainy Tokyo */}
                {isSwapped
                  ? Array.from({ length: 18 }).map((_, idx) => {
                      const rx = (idx * 47 + 20) % 780;
                      const ry = ((frame * 14 + idx * 73) % 520) - 30;
                      return (
                        <line
                          key={idx}
                          x1={rx}
                          y1={ry}
                          x2={rx - 8}
                          y2={ry + 36}
                          stroke="#93C5FD"
                          strokeOpacity="0.45"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                      );
                    })
                  : null}
              </svg>

              {/* Window Pane Crossbars */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-1/2 w-3 -translate-x-1/2"
                style={{ backgroundColor: "rgba(30, 20, 36, 0.72)" }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-1/2 h-3 -translate-y-1/2"
                style={{ backgroundColor: "rgba(30, 20, 36, 0.72)" }}
              />

              {/* Swap flash overlay */}
              {swapFlash > 0 ? (
                <AbsoluteFill
                  style={{ backgroundColor: "#FFFFFF", opacity: swapFlash }}
                />
              ) : null}

              {/* Location Tag */}
              <div
                className="absolute left-5 top-5 rounded-full px-5 py-2.5"
                style={{
                  backgroundColor: "rgba(15, 10, 24, 0.88)",
                  border: "1.5px solid #FBBF24",
                }}
              >
                <span
                  style={{
                    fontFamily: BODY_FONT,
                    fontWeight: 700,
                    fontSize: 22,
                    color: "#FFFFFF",
                  }}
                >
                  {isSwapped
                    ? "📍 Kyoto, Japan — Rainy Balcony View"
                    : "📍 Zurich, Switzerland — Shared Window View"}
                </span>
              </div>
            </div>

            {/* Bottom Controls Bar with Animated "Next Window ➔" Click */}
            <div className="flex items-center justify-between pt-1">
              <div className="flex flex-col">
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 700,
                    fontSize: 17,
                    color: "#FDE68A",
                  }}
                >
                  OPEN SOMEONE ELSE’S WINDOW
                </span>
                <span
                  style={{
                    fontFamily: DISPLAY_FONT,
                    fontWeight: 800,
                    fontSize: 26,
                    color: "#FFFFFF",
                  }}
                >
                  Without Leaving Your Room
                </span>
              </div>

              <div
                className="rounded-full px-7 py-4"
                style={{
                  backgroundColor: "#FBBF24",
                  color: "#1F1326",
                  fontFamily: DISPLAY_FONT,
                  fontWeight: 900,
                  fontSize: 25,
                  boxShadow: "0 0 24px rgba(251, 191, 36, 0.45)",
                  scale: btnScale,
                }}
              >
                Next Window ➔
              </div>
            </div>
          </div>
        </CyberBrowserWindow>
      </div>
    </AbsoluteFill>
  );
};


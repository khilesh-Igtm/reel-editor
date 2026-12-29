import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";
import { CyberBrowserWindow } from "./CyberBrowserWindow";

const KEY_TRIGGERS = [
  { key: "A", frame: 48, color: "#00D8FF", x: 240, y: 200, shape: "circle" as const },
  { key: "S", frame: 96, color: "#FFE047", x: 640, y: 170, shape: "zigzag" as const },
  { key: "K", frame: 126, color: "#F472B6", x: 310, y: 310, shape: "star" as const },
  { key: "L", frame: 156, color: "#00FF9D", x: 600, y: 300, shape: "rings" as const },
] as const;

const QWERTY_ROW = ["A", "S", "D", "F", "G", "H", "J", "K", "L"] as const;

export const PatatapScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 210 },
  });

  // Determine the most recent key trigger for background synth pulse
  const activeTrigger = [...KEY_TRIGGERS].reverse().find((t) => frame >= t.frame);
  const pulseAge = activeTrigger ? frame - activeTrigger.frame : 99;
  const bgPulseOpacity =
    pulseAge < 28
      ? interpolate(pulseAge, [0, 28], [0.42, 0.08], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0.08;
  const pulseColor = activeTrigger ? activeTrigger.color : "#6366F1";

  return (
    <AbsoluteFill
      className="overflow-hidden"
      style={{
        background: "linear-gradient(155deg, #090D16 0%, #1E1B4B 70%, #090D16 100%)",
      }}
    >
      {/* Dynamic Synthwave Background Color Pulse on Keypress */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at 50% 42%, ${pulseColor} 0%, transparent 65%)`,
          opacity: bgPulseOpacity,
        }}
      />

      <div
        className="absolute inset-x-0 flex flex-col items-center px-12"
        style={{ top: 135 }}
      >
        <div
          className="mb-6 rounded-full px-7 py-3"
          style={{
            backgroundColor: "rgba(244, 114, 182, 0.16)",
            border: "2px solid #F472B6",
            boxShadow: "0 0 28px rgba(244, 114, 182, 0.35)",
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
            #02 // PATATAP
          </span>
        </div>

        <CyberBrowserWindow
          url="patatap.com"
          tabLabel="AUDIO SYNTH"
          typingStartFrame={4}
          typingEndFrame={28}
          accentColor="#F472B6"
        >
          <div className="flex flex-col gap-5 p-7" style={{ height: 950 }}>
            {/* Geometric Burst Canvas */}
            <div
              className="relative flex-1 overflow-hidden rounded-2xl"
              style={{
                backgroundColor: "#050711",
                border: "1px solid rgba(244, 114, 182, 0.28)",
              }}
            >
              <svg viewBox="0 0 880 460" className="h-full w-full">
                {KEY_TRIGGERS.map((burst) => {
                  const age = frame - burst.frame;
                  if (age < 0 || age > 70) {
                    return null;
                  }
                  const progress = interpolate(age, [0, 52], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  });
                  const opacity = interpolate(age, [0, 8, 52], [0, 1, 0], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  });

                  if (burst.shape === "circle") {
                    return (
                      <circle
                        key={burst.key}
                        cx={burst.x}
                        cy={burst.y}
                        r={30 + progress * 170}
                        fill="none"
                        stroke={burst.color}
                        strokeWidth={12 - progress * 8}
                        strokeOpacity={opacity}
                      />
                    );
                  }
                  if (burst.shape === "zigzag") {
                    return (
                      <path
                        key={burst.key}
                        d={`M ${burst.x - 140} ${burst.y} L ${burst.x - 70} ${burst.y - 55} L ${burst.x} ${burst.y + 45} L ${burst.x + 70} ${burst.y - 55} L ${burst.x + 140} ${burst.y}`}
                        fill="none"
                        stroke={burst.color}
                        strokeWidth="10"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeOpacity={opacity}
                        transform={`scale(${0.7 + progress * 0.55})`}
                        style={{ transformOrigin: `${burst.x}px ${burst.y}px` }}
                      />
                    );
                  }
                  if (burst.shape === "star") {
                    return (
                      <polygon
                        key={burst.key}
                        points={`${burst.x},${burst.y - 120} ${burst.x + 35},${burst.y - 35} ${burst.x + 120},${burst.y} ${burst.x + 35},${burst.y + 35} ${burst.x},${burst.y + 120} ${burst.x - 35},${burst.y + 35} ${burst.x - 120},${burst.y} ${burst.x - 35},${burst.y - 35}`}
                        fill={burst.color}
                        fillOpacity={opacity * 0.35}
                        stroke={burst.color}
                        strokeWidth="5"
                        strokeOpacity={opacity}
                        transform={`rotate(${progress * 55} ${burst.x} ${burst.y}) scale(${0.5 + progress * 0.85})`}
                        style={{ transformOrigin: `${burst.x}px ${burst.y}px` }}
                      />
                    );
                  }
                  return (
                    <g key={burst.key} strokeOpacity={opacity}>
                      <circle
                        cx={burst.x}
                        cy={burst.y}
                        r={25 + progress * 110}
                        fill="none"
                        stroke={burst.color}
                        strokeWidth="7"
                      />
                      <circle
                        cx={burst.x}
                        cy={burst.y}
                        r={60 + progress * 150}
                        fill="none"
                        stroke={burst.color}
                        strokeWidth="4"
                        strokeDasharray="16 14"
                      />
                    </g>
                  );
                })}
              </svg>

              <div
                className="absolute left-5 top-5 rounded-xl px-4 py-2"
                style={{
                  backgroundColor: "rgba(9, 13, 22, 0.85)",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  fontFamily: MONO_FONT,
                  fontWeight: 700,
                  fontSize: 18,
                  color: "#E2E8F0",
                }}
              >
                {activeTrigger
                  ? `KEY [${activeTrigger.key}] ➔ SOUND + VISUAL BURST`
                  : "PRESS ANY KEY TO PLAY"}
              </div>
            </div>

            {/* Animated QWERTY Mini-Keyboard */}
            <div className="flex justify-center gap-2.5">
              {QWERTY_ROW.map((k) => {
                const match = KEY_TRIGGERS.find(
                  (t) => t.key === k && frame >= t.frame && frame < t.frame + 24,
                );
                const keyColor = match ? match.color : "#1E293B";
                return (
                  <div
                    key={k}
                    className="flex h-20 flex-1 items-center justify-center rounded-2xl"
                    style={{
                      backgroundColor: match ? keyColor : "#0F172A",
                      border: `2px solid ${match ? "#FFFFFF" : "rgba(148, 163, 184, 0.3)"}`,
                      boxShadow: match
                        ? `0 0 26px ${keyColor}`
                        : "0 6px 0 #020617",
                      translate: match ? "0px 4px" : "0px 0px",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: DISPLAY_FONT,
                        fontWeight: 900,
                        fontSize: 30,
                        color: match ? "#090D16" : "#FFFFFF",
                      }}
                    >
                      {k}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Bouncing Audio Visualizer Bars */}
            <div
              className="flex flex-col gap-2.5 rounded-2xl px-6 py-4"
              style={{
                backgroundColor: "#050711",
                border: "1px solid rgba(0, 216, 255, 0.28)",
              }}
            >
              <div className="flex items-center justify-between">
                <span style={{ fontFamily: BODY_FONT, fontWeight: 700, fontSize: 20, color: "#E2E8F0" }}>
                  Keyboard = Interactive Instrument
                </span>
                <span style={{ fontFamily: MONO_FONT, fontWeight: 800, fontSize: 18, color: "#00FF9D" }}>
                  60+ SOUNDS
                </span>
              </div>
              <div className="flex h-16 items-end justify-between gap-2">
                {Array.from({ length: 22 }).map((_, i) => {
                  const amp =
                    0.22 +
                    0.78 *
                      Math.abs(Math.sin(frame * 0.34 + i * 0.6)) *
                      (pulseAge < 22 ? 1 : 0.45);
                  return (
                    <div
                      key={i}
                      className="flex-1 rounded-t-md"
                      style={{
                        height: Math.round(10 + amp * 50),
                        background:
                          i % 2 === 0
                            ? "linear-gradient(180deg, #F472B6, #6366F1)"
                            : "linear-gradient(180deg, #00FF9D, #00D8FF)",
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


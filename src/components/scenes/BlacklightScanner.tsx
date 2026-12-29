import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";
import { CyberBrowserWindow } from "./CyberBrowserWindow";

const TRACKER_ALERTS = [
  {
    icon: "⚠️",
    title: "14 AD TRACKERS FOUND",
    detail: "Cross-site ad networks active",
    delay: 98,
    color: "#FF3B5C",
  },
  {
    icon: "🍪",
    title: "22 THIRD-PARTY COOKIES",
    detail: "Persistent behavioral profiling",
    delay: 122,
    color: "#FFB020",
  },
  {
    icon: "👁️",
    title: "SESSION RECORDING DETECTED",
    detail: "Keystrokes & mouse movements logged",
    delay: 146,
    color: "#FF3B5C",
  },
] as const;

export const BlacklightScanner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 210 },
  });

  // Input bar types "example-site.com" across frames 36..64
  const targetDomain = "example-site.com";
  const typedCount = Math.floor(
    interpolate(frame, [36, 64], [0, targetDomain.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  // Laser scan bar sweeps 0% -> 100% across frames 66..96
  const scanPct = Math.round(
    interpolate(frame, [66, 96], [0, 100], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const scanDone = frame >= 96;

  return (
    <AbsoluteFill>
      <div
        className="absolute inset-x-0 flex flex-col items-center px-12"
        style={{ top: 140 }}
      >
        <div
          className="mb-6 flex items-center gap-3 rounded-full px-7 py-3"
          style={{
            backgroundColor: "rgba(255, 59, 92, 0.15)",
            border: "2px solid #FF3B5C",
            boxShadow: "0 0 26px rgba(255, 59, 92, 0.34)",
            scale: interpolate(headerSpring, [0, 1], [0.85, 1]),
          }}
        >
          <span
            style={{
              fontFamily: MONO_FONT,
              fontWeight: 800,
              fontSize: 22,
              letterSpacing: "0.08em",
              color: "#FF3B5C",
            }}
          >
            #03 // BLACKLIGHT PRIVACY SCANNER
          </span>
        </div>

        <CyberBrowserWindow
          url="themarkup.org/blacklight"
          tabLabel="INSPECTOR"
          typingStartFrame={4}
          typingEndFrame={32}
          accentColor="#FF3B5C"
        >
          <div className="flex flex-col gap-6 p-8" style={{ height: 950 }}>
            {/* URL Input Bar + Scan Trigger */}
            <div className="flex flex-col gap-4 rounded-2xl p-6" style={{ backgroundColor: "#050810", border: "1px solid rgba(148, 163, 184, 0.22)" }}>
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 700,
                  fontSize: 18,
                  color: "#94A3B8",
                }}
              >
                TARGET WEBSITE URL
              </span>

              <div className="flex items-center gap-4">
                <div
                  className="flex flex-1 items-center rounded-xl px-5 py-4"
                  style={{
                    backgroundColor: "#0B1222",
                    border: "2px solid #00D8FF",
                  }}
                >
                  <span
                    style={{
                      fontFamily: MONO_FONT,
                      fontWeight: 700,
                      fontSize: 28,
                      color: "#FFFFFF",
                    }}
                  >
                    {targetDomain.slice(0, typedCount)}
                  </span>
                </div>

                <div
                  className="rounded-xl px-6 py-4"
                  style={{
                    backgroundColor: scanDone ? "#FF3B5C" : "#00FF9D",
                    color: scanDone ? "#FFFFFF" : "#070B14",
                    fontFamily: DISPLAY_FONT,
                    fontWeight: 900,
                    fontSize: 24,
                  }}
                >
                  {scanDone ? "EXPOSED" : "SCANNING"}
                </div>
              </div>

              {/* Laser Progress Bar */}
              <div className="flex flex-col gap-2 pt-1">
                <div className="flex justify-between">
                  <span
                    style={{
                      fontFamily: MONO_FONT,
                      fontWeight: 700,
                      fontSize: 17,
                      color: scanDone ? "#FF3B5C" : "#00D8FF",
                    }}
                  >
                    {scanDone ? "AUDIT COMPLETE — TRACKERS DETECTED" : "DEEP PACKET & SCRIPT SCAN..."}
                  </span>
                  <span
                    style={{
                      fontFamily: MONO_FONT,
                      fontWeight: 800,
                      fontSize: 18,
                      color: "#FFFFFF",
                    }}
                  >
                    {scanPct}%
                  </span>
                </div>
                <div
                  className="h-4 w-full overflow-hidden rounded-full"
                  style={{ backgroundColor: "#1E293B" }}
                >
                  <div
                    className="h-full"
                    style={{
                      width: `${scanPct}%`,
                      background: scanDone
                        ? "linear-gradient(90deg, #FF3B5C 0%, #FFB020 100%)"
                        : "linear-gradient(90deg, #00D8FF 0%, #00FF9D 100%)",
                      boxShadow: "0 0 16px rgba(0, 216, 255, 0.7)",
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Security Report Findings */}
            <div className="flex flex-1 flex-col justify-center gap-5">
              {TRACKER_ALERTS.map((item) => {
                const local = Math.max(0, frame - item.delay);
                const pop = spring({
                  frame: local,
                  fps,
                  config: { damping: 12, stiffness: 230, mass: 0.72 },
                });
                const warningPulse =
                  frame >= item.delay
                    ? 0.65 + 0.35 * Math.sin(((frame - item.delay) / fps) * Math.PI * 3.5)
                    : 0;

                return (
                  <div
                    key={item.title}
                    className="flex items-center justify-between rounded-2xl px-7 py-6"
                    style={{
                      backgroundColor: "rgba(255, 59, 92, 0.12)",
                      border: `2px solid ${item.color}`,
                      boxShadow: `0 0 28px rgba(255, 59, 92, ${0.28 * warningPulse})`,
                      scale: interpolate(pop, [0, 1], [0.85, 1]),
                      opacity: interpolate(local, [0, 4], [0, 1], {
                        extrapolateLeft: "clamp",
                        extrapolateRight: "clamp",
                      }),
                    }}
                  >
                    <div className="flex items-center gap-5">
                      <span style={{ fontSize: 42, lineHeight: 1 }}>{item.icon}</span>
                      <div className="flex flex-col gap-1">
                        <span
                          style={{
                            fontFamily: DISPLAY_FONT,
                            fontWeight: 900,
                            fontSize: 31,
                            color: "#FFFFFF",
                          }}
                        >
                          {item.title}
                        </span>
                        <span
                          style={{
                            fontFamily: MONO_FONT,
                            fontWeight: 600,
                            fontSize: 19,
                            color: "#CBD5E1",
                          }}
                        >
                          {item.detail}
                        </span>
                      </div>
                    </div>

                    <span
                      className="rounded-lg px-3.5 py-1.5"
                      style={{
                        backgroundColor: item.color,
                        color: "#070B14",
                        fontFamily: MONO_FONT,
                        fontWeight: 800,
                        fontSize: 16,
                      }}
                    >
                      ALERT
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


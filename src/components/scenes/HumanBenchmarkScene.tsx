import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";
import { CyberBrowserWindow } from "./CyberBrowserWindow";

const BELL_CURVE_BARS = [
  { label: "150ms", height: 22, highlight: false },
  { label: "190ms", height: 48, highlight: false },
  { label: "220ms", height: 82, highlight: false },
  { label: "240ms", height: 100, highlight: true },
  { label: "275ms", height: 76, highlight: false },
  { label: "320ms", height: 46, highlight: false },
  { label: "380ms", height: 20, highlight: false },
] as const;

export const HumanBenchmarkScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 210 },
  });

  // Reaction Arena Timeline:
  // 0..64: Red WAIT phase ("test your reaction time")
  // 64..86: Bright Green CLICK! + rapid stopwatch counting up
  // 86+: Stopwatch locks at "0.24s ⚡"
  const isGreen = frame >= 64;
  const isLocked = frame >= 84;
  const timerValue = isGreen
    ? interpolate(frame, [64, 84], [0.01, 0.24], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  // Bell curve & TOP 4% badge reveal cleanly around "compare to everyone else on the internet" (frame 118+)
  const chartLocal = Math.max(0, frame - 114);
  const chartSpring = spring({
    frame: chartLocal,
    fps,
    config: { damping: 14, stiffness: 210, mass: 0.78 },
  });

  const badgeLocal = Math.max(0, frame - 146);
  const badgeSpring = spring({
    frame: badgeLocal,
    fps,
    config: { damping: 11, stiffness: 250, mass: 0.72 },
  });

  return (
    <AbsoluteFill
      className="overflow-hidden"
      style={{
        background:
          "linear-gradient(155deg, #0B192C 0%, #1E3A8A 72%, #0F2352 100%)",
      }}
    >
      {/* Competitive Grid Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(56, 189, 248, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.1) 1px, transparent 1px)",
          backgroundSize: "54px 54px",
        }}
      />

      <div
        className="absolute inset-x-0 flex flex-col items-center px-12"
        style={{ top: 135 }}
      >
        {/* Top Site Badge */}
        <div
          className="mb-6 rounded-full px-7 py-3"
          style={{
            backgroundColor: "rgba(56, 189, 248, 0.16)",
            border: "2px solid #38BDF8",
            boxShadow: "0 0 28px rgba(56, 189, 248, 0.36)",
            scale: interpolate(headerSpring, [0, 1], [0.85, 1]),
          }}
        >
          <span
            style={{
              fontFamily: MONO_FONT,
              fontWeight: 800,
              fontSize: 22,
              letterSpacing: "0.08em",
              color: "#7DD3FC",
            }}
          >
            #01 // HUMAN BENCHMARK
          </span>
        </div>

        <CyberBrowserWindow
          url="humanbenchmark.com"
          tabLabel="REACTION TEST"
          typingStartFrame={4}
          typingEndFrame={34}
          accentColor="#38BDF8"
        >
          <div className="flex flex-col gap-5 p-8" style={{ height: 940 }}>
            {/* Reaction Test Flash Arena */}
            <div
              className="flex flex-col items-center justify-center rounded-3xl px-8 py-9 text-center"
              style={{
                height: 390,
                backgroundColor: isGreen ? "#16A34A" : "#DC2626",
                border: `3px solid ${isGreen ? "#86EFAC" : "#FCA5A5"}`,
                boxShadow: isGreen
                  ? "0 0 46px rgba(34, 197, 94, 0.45)"
                  : "0 0 36px rgba(220, 38, 38, 0.35)",
              }}
            >
              <span
                className="mb-2 rounded-full px-4 py-1"
                style={{
                  backgroundColor: "rgba(0, 0, 0, 0.25)",
                  fontFamily: MONO_FONT,
                  fontWeight: 800,
                  fontSize: 18,
                  color: "#FFFFFF",
                  letterSpacing: "0.08em",
                }}
              >
                {isLocked
                  ? "REACTION LOCKED"
                  : isGreen
                    ? "GREEN SIGNAL!"
                    : "STEADY..."}
              </span>

              <h2
                className="m-0"
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontWeight: 900,
                  fontSize: isLocked ? 92 : 76,
                  lineHeight: 1.02,
                  color: "#FFFFFF",
                }}
              >
                {isLocked
                  ? "0.24s ⚡"
                  : isGreen
                    ? "CLICK!"
                    : "WAIT..."}
              </h2>

              <span
                className="mt-3"
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 700,
                  fontSize: 22,
                  color: "rgba(255, 255, 255, 0.9)",
                }}
              >
                {isGreen
                  ? `Stopwatch: ${timerValue.toFixed(2)}s (240 ms)`
                  : "Click as soon as the box turns green"}
              </span>
            </div>

            {/* Bell Curve / Internet Comparison Chart */}
            <div
              className="flex flex-1 flex-col justify-between rounded-3xl p-6"
              style={{
                backgroundColor: "#061020",
                border: "2px solid rgba(56, 189, 248, 0.35)",
                scale: interpolate(chartSpring, [0, 1], [0.9, 1]),
                opacity: interpolate(chartLocal, [0, 6], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              <div className="flex items-center justify-between">
                <span
                  style={{
                    fontFamily: BODY_FONT,
                    fontWeight: 800,
                    fontSize: 24,
                    color: "#E2E8F0",
                  }}
                >
                  Global Percentile Distribution
                </span>
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 800,
                    fontSize: 18,
                    color: "#38BDF8",
                  }}
                >
                  AVG: 273ms
                </span>
              </div>

              {/* Animated Bar Histogram */}
              <div className="flex h-44 items-end justify-between gap-3 px-2 pt-4">
                {BELL_CURVE_BARS.map((bar, idx) => {
                  const barFill = interpolate(
                    frame,
                    [118 + idx * 4, 134 + idx * 4],
                    [0, bar.height],
                    {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    },
                  );
                  return (
                    <div
                      key={bar.label}
                      className="flex flex-1 flex-col items-center gap-2"
                    >
                      <div className="flex h-36 w-full items-end">
                        <div
                          className="w-full rounded-t-xl"
                          style={{
                            height: `${barFill}%`,
                            backgroundColor: bar.highlight
                              ? "#FFE047"
                              : "rgba(56, 189, 248, 0.45)",
                            boxShadow: bar.highlight
                              ? "0 0 24px rgba(255, 224, 71, 0.55)"
                              : "none",
                          }}
                        />
                      </div>
                      <span
                        style={{
                          fontFamily: MONO_FONT,
                          fontWeight: bar.highlight ? 800 : 600,
                          fontSize: 15,
                          color: bar.highlight ? "#FFE047" : "#94A3B8",
                        }}
                      >
                        {bar.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* TOP 4% ON THE INTERNET 🏆 Badge */}
              <div className="flex justify-center pt-2">
                <div
                  className="rounded-2xl px-8 py-3.5"
                  style={{
                    backgroundColor: "#FFE047",
                    border: "3px solid #FFFFFF",
                    boxShadow: "0 0 32px rgba(255, 224, 71, 0.5)",
                    scale: interpolate(badgeSpring, [0, 1], [0.76, 1]),
                    opacity: interpolate(badgeLocal, [0, 4], [0, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }),
                  }}
                >
                  <span
                    style={{
                      fontFamily: DISPLAY_FONT,
                      fontWeight: 900,
                      fontSize: 30,
                      color: "#090D16",
                    }}
                  >
                    TOP 4% ON THE INTERNET 🏆
                  </span>
                </div>
              </div>
            </div>
          </div>
        </CyberBrowserWindow>
      </div>
    </AbsoluteFill>
  );
};


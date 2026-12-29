import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";
import { CyberBrowserWindow } from "./CyberBrowserWindow";

const TERMINAL_LINES = [
  { text: "> initializing 3_secret_websites.exe", start: 6, end: 42 },
  { text: "> checking syntax_requirement... [0 LINES NEEDED]", start: 44, end: 78 },
  { text: "> unlocking hacker_os_dashboard... ONLINE", start: 82, end: 112 },
] as const;

export const CyberHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Bold title "FEEL LIKE A HACKER" locks in around frame 58 ("feel like a hacker")
  const titleSpring = spring({
    frame: Math.max(0, frame - 54),
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.78 },
  });

  // Cyan scanline sweep across the title block (frames 56..90)
  const scanX = interpolate(frame, [56, 92], [-200, 1000], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Status pill pulse on "without writing a single line of code" (frame 108)
  const pillSpring = spring({
    frame: Math.max(0, frame - 104),
    fps,
    config: { damping: 12, stiffness: 240, mass: 0.7 },
  });

  return (
    <AbsoluteFill>
      <div
        className="absolute inset-x-0 flex flex-col items-center px-12"
        style={{ top: 145 }}
      >
        {/* Top Glowing Status Pill */}
        <div
          className="mb-7 flex items-center gap-3 rounded-full px-7 py-3"
          style={{
            backgroundColor: "rgba(0, 255, 157, 0.14)",
            border: "2px solid #00FF9D",
            boxShadow: "0 0 28px rgba(0, 255, 157, 0.32)",
            scale: interpolate(pillSpring, [0, 1], [0.85, 1]),
          }}
        >
          <span
            className="h-3.5 w-3.5 rounded-full"
            style={{
              backgroundColor: "#00FF9D",
              boxShadow: "0 0 12px #00FF9D",
            }}
          />
          <span
            style={{
              fontFamily: MONO_FONT,
              fontWeight: 700,
              fontSize: 22,
              letterSpacing: "0.1em",
              color: "#00FF9D",
            }}
          >
            NO CODE REQUIRED
          </span>
        </div>

        {/* Full-Width Cyber Terminal Window */}
        <CyberBrowserWindow
          url="cyber-os://terminal/boot"
          tabLabel="ROOT ACCESS"
          typingStartFrame={4}
          typingEndFrame={32}
          accentColor="#00FF9D"
        >
          <div className="relative flex flex-col gap-7 p-9" style={{ height: 920 }}>
            {/* Animated Terminal Prompt Lines */}
            <div
              className="flex flex-col gap-3 rounded-2xl p-6"
              style={{
                backgroundColor: "#050810",
                border: "1px solid rgba(0, 255, 157, 0.25)",
              }}
            >
              {TERMINAL_LINES.map((line, idx) => {
                const chars = Math.floor(
                  interpolate(frame, [line.start, line.end], [0, line.text.length], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                );
                if (frame < line.start) {
                  return null;
                }
                return (
                  <div
                    key={idx}
                    style={{
                      fontFamily: MONO_FONT,
                      fontWeight: 600,
                      fontSize: 24,
                      color: idx === 0 ? "#00D8FF" : "#00FF9D",
                    }}
                  >
                    {line.text.slice(0, chars)}
                  </div>
                );
              })}
            </div>

            {/* Bold Kinetic Title with Scanline Sweep */}
            <div
              className="relative flex flex-1 flex-col items-center justify-center overflow-hidden rounded-3xl px-8 py-10 text-center"
              style={{
                backgroundColor: "rgba(0, 216, 255, 0.07)",
                border: "2px solid rgba(0, 216, 255, 0.32)",
                scale: interpolate(titleSpring, [0, 1], [0.84, 1]),
                opacity: interpolate(Math.max(0, frame - 54), [0, 5], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              {/* Cyan scanline sweep */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-36"
                style={{
                  left: 0,
                  translate: `${scanX}px 0px`,
                  background:
                    "linear-gradient(90deg, rgba(0,216,255,0) 0%, rgba(0,216,255,0.45) 50%, rgba(0,216,255,0) 100%)",
                }}
              />

              <span
                className="mb-4 rounded-lg px-4 py-1.5"
                style={{
                  backgroundColor: "rgba(0, 216, 255, 0.16)",
                  fontFamily: MONO_FONT,
                  fontWeight: 700,
                  fontSize: 20,
                  letterSpacing: "0.14em",
                  color: "#00D8FF",
                }}
              >
                3 LIVE WEBSITES
              </span>

              <h1
                className="m-0"
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontWeight: 900,
                  fontSize: 82,
                  lineHeight: 1.0,
                  letterSpacing: "-0.03em",
                  color: "#FFFFFF",
                  textShadow: "0 0 32px rgba(0, 216, 255, 0.55)",
                }}
              >
                FEEL LIKE A{" "}
                <span style={{ color: "#00FF9D" }}>HACKER</span>
              </h1>

              <p
                className="m-0 mt-5"
                style={{
                  fontFamily: BODY_FONT,
                  fontWeight: 600,
                  fontSize: 30,
                  color: "#CBD5E1",
                }}
              >
                Zero programming. Instant real-time dashboards.
              </p>
            </div>

            {/* Bottom Telemetry Footer */}
            <div className="flex items-center justify-between px-2">
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 600,
                  fontSize: 20,
                  color: "#94A3B8",
                }}
              >
                STATUS: <span style={{ color: "#00FF9D" }}>3 TOOLS READY</span>
              </span>
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 600,
                  fontSize: 20,
                  color: "#00D8FF",
                }}
              >
                0 LINES OF CODE
              </span>
            </div>
          </div>
        </CyberBrowserWindow>
      </div>
    </AbsoluteFill>
  );
};


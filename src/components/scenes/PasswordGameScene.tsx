import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";
import { CyberBrowserWindow } from "./CyberBrowserWindow";

const RULES = [
  {
    text: "Rule 1: At least 5 characters ✅",
    pass: true,
    delay: 82,
  },
  {
    text: "Rule 5: Digits must add up to 25 ❌",
    pass: false,
    delay: 142,
  },
  {
    text: "Rule 16: Include the best chess move ♟️❌",
    pass: false,
    delay: 168,
  },
] as const;

export const PasswordGameScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 210 },
  });

  // Password box types "pass123" across frames 44..78 ("create a password")
  const pwd = "pass123";
  const pwdChars = Math.floor(
    interpolate(frame, [44, 78], [0, pwd.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  // Subtle warning red vignette pulses as rules escalate (frame 140+)
  const redVignette =
    frame >= 140
      ? 0.25 + 0.2 * Math.sin(((frame - 140) / fps) * Math.PI * 3.2)
      : 0;

  // "GETS RIDICULOUS 🤯" stamp slams in at frame 190 (right on "gets ridiculous" ~22.92s = local 195)
  const stampDelay = 186;
  const stampLocal = Math.max(0, frame - stampDelay);
  const stampSpring = spring({
    frame: stampLocal,
    fps,
    config: { damping: 10, stiffness: 260, mass: 0.7 },
  });

  return (
    <AbsoluteFill
      className="overflow-hidden"
      style={{
        background: "linear-gradient(155deg, #0B1120 0%, #1E293B 100%)",
      }}
    >
      {/* Warning Red Vignette Pulse */}
      {redVignette > 0 ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(239, 68, 68, 0) 45%, rgba(220, 38, 38, 0.55) 100%)",
            opacity: redVignette,
          }}
        />
      ) : null}

      <div
        className="absolute inset-x-0 flex flex-col items-center px-12"
        style={{ top: 135 }}
      >
        <div
          className="mb-6 rounded-full px-7 py-3"
          style={{
            backgroundColor: "rgba(239, 68, 68, 0.16)",
            border: "2px solid #EF4444",
            boxShadow: "0 0 26px rgba(239, 68, 68, 0.34)",
            scale: interpolate(headerSpring, [0, 1], [0.85, 1]),
          }}
        >
          <span
            style={{
              fontFamily: MONO_FONT,
              fontWeight: 800,
              fontSize: 22,
              letterSpacing: "0.08em",
              color: "#FCA5A5",
            }}
          >
            #03 // THE PASSWORD GAME
          </span>
        </div>

        <CyberBrowserWindow
          url="neal.fun/password-game"
          tabLabel="SECURITY CHECK"
          typingStartFrame={4}
          typingEndFrame={32}
          accentColor="#EF4444"
        >
          <div className="relative flex flex-col gap-5 p-8" style={{ height: 950 }}>
            {/* Password Input Box */}
            <div
              className="flex flex-col gap-2.5 rounded-2xl p-6"
              style={{
                backgroundColor: "#060B16",
                border: "2px solid rgba(148, 163, 184, 0.35)",
              }}
            >
              <div className="flex items-center justify-between">
                <span
                  style={{
                    fontFamily: BODY_FONT,
                    fontWeight: 700,
                    fontSize: 22,
                    color: "#94A3B8",
                  }}
                >
                  Please choose a password
                </span>
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 800,
                    fontSize: 20,
                    color: "#38BDF8",
                  }}
                >
                  {pwdChars} chars
                </span>
              </div>

              <div
                className="flex items-center rounded-xl px-5 py-4"
                style={{
                  backgroundColor: "#0F172A",
                  border: "2px solid #38BDF8",
                }}
              >
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 800,
                    fontSize: 38,
                    color: "#FFFFFF",
                    letterSpacing: "0.06em",
                  }}
                >
                  {pwd.slice(0, pwdChars)}
                  <span style={{ color: "#38BDF8" }}>|</span>
                </span>
              </div>
            </div>

            {/* Cascading Validation Rule Cards */}
            <div className="flex flex-1 flex-col gap-4 pt-2">
              {RULES.map((rule) => {
                const local = Math.max(0, frame - rule.delay);
                const pop = spring({
                  frame: local,
                  fps,
                  config: { damping: 13, stiffness: 230, mass: 0.74 },
                });

                return (
                  <div
                    key={rule.text}
                    className="flex items-center justify-between rounded-2xl px-6 py-5"
                    style={{
                      backgroundColor: rule.pass
                        ? "rgba(34, 197, 94, 0.16)"
                        : "rgba(239, 68, 68, 0.16)",
                      border: `2px solid ${rule.pass ? "#22C55E" : "#EF4444"}`,
                      scale: interpolate(pop, [0, 1], [0.85, 1]),
                      opacity: interpolate(local, [0, 4], [0, 1], {
                        extrapolateLeft: "clamp",
                        extrapolateRight: "clamp",
                      }),
                    }}
                  >
                    <span
                      style={{
                        fontFamily: BODY_FONT,
                        fontWeight: 800,
                        fontSize: 29,
                        color: "#FFFFFF",
                      }}
                    >
                      {rule.text}
                    </span>
                    <span
                      className="shrink-0 rounded-lg px-3 py-1"
                      style={{
                        backgroundColor: rule.pass ? "#22C55E" : "#EF4444",
                        color: "#060B16",
                        fontFamily: MONO_FONT,
                        fontWeight: 800,
                        fontSize: 16,
                      }}
                    >
                      {rule.pass ? "PASS" : "FAIL"}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* "GETS RIDICULOUS 🤯" Stamp */}
            <div className="flex justify-center pb-2">
              <div
                className="rounded-2xl px-10 py-4"
                style={{
                  backgroundColor: "#FFE047",
                  border: "5px solid #FFFFFF",
                  boxShadow: "0 0 36px rgba(255, 224, 71, 0.5)",
                  scale: interpolate(stampSpring, [0, 1], [1.4, 1]),
                  opacity: interpolate(stampLocal, [0, 3], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                  rotate: "-2deg",
                }}
              >
                <span
                  style={{
                    fontFamily: DISPLAY_FONT,
                    fontWeight: 900,
                    fontSize: 40,
                    color: "#0B1120",
                  }}
                >
                  GETS RIDICULOUS 🤯
                </span>
              </div>
            </div>
          </div>
        </CyberBrowserWindow>
      </div>
    </AbsoluteFill>
  );
};


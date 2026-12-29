import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";

const PILLS = [
  { label: "Fiverr", tag: "OVERCROWDED", accent: "#8B1E24" },
  { label: "Upwork", tag: "RUSH TO BOTTOM", accent: "#18181B" },
] as const;

export const MoneyHookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Immediately visible from Frame 0 with snappy settle
  const heroSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.78 },
  });
  const heroScale = interpolate(heroSpring, [0, 1], [1.04, 1]);

  // Red X strikes at ~1.1s (frame 33, synced with wrong-answer-buzzer.mp3)
  const strikeStart = 33;
  const line1Offset = interpolate(frame, [strikeStart, strikeStart + 7], [180, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const line2Offset = interpolate(
    frame,
    [strikeStart + 5, strikeStart + 12],
    [180, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  // Subtle damped screen shake when red X hits (frames 33..50)
  const shakeLocal = frame - strikeStart;
  const shakeActive = shakeLocal >= 0 && shakeLocal <= 17;
  const shakeX = shakeActive
    ? Math.sin(shakeLocal * 2.9) * Math.exp(-shakeLocal * 0.22) * 14
    : 0;
  const shakeY = shakeActive
    ? Math.cos(shakeLocal * 3.4) * Math.exp(-shakeLocal * 0.24) * 9
    : 0;

  // Sub-banner & B-roll comparison strip pop in cleanly after cross-out (~frame 44)
  const subLocal = Math.max(0, frame - 44);
  const subSpring = spring({
    frame: subLocal,
    fps,
    config: { damping: 13, stiffness: 240, mass: 0.74 },
  });

  const counterVal = Math.round(
    interpolate(frame, [52, 115], [0, 150], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const pillsCrossed = frame >= strikeStart + 4;

  return (
    <AbsoluteFill
      style={{
        translate: `${shakeX}px ${shakeY}px`,
      }}
    >
      <div
        className="absolute inset-x-0 flex flex-col items-center gap-7 px-11 text-center"
        style={{ top: 155 }}
      >
        {/* Top Tag Pill — visible at opacity 1 from Frame 0 */}
        <div
          className="rounded-lg px-6 py-2.5"
          style={{
            backgroundColor: "#8B1E24",
            border: "1.5px solid #18181B",
            boxShadow: "4px 4px 0px #18181B",
            scale: heroScale,
            opacity: 1,
          }}
        >
          <span
            style={{
              fontFamily: MONO_FONT,
              fontWeight: 800,
              fontSize: 21,
              letterSpacing: "0.08em",
              color: "#FFFFFF",
            }}
          >
            [3] SIDE-INCOME WEBSITES
          </span>
        </div>

        {/* Bold Editorial Headline Card — visible at opacity 1 from Frame 0 */}
        <div
          className="w-full rounded-2xl px-8 py-7"
          style={{
            backgroundColor: "#FFFFFF",
            border: "2px solid #18181B",
            boxShadow: "6px 6px 0px #18181B",
            scale: heroScale,
            opacity: 1,
          }}
        >
          <h1
            className="m-0"
            style={{
              fontFamily: DISPLAY_FONT,
              fontWeight: 900,
              fontSize: 74,
              lineHeight: 1.02,
              letterSpacing: "-0.03em",
              color: "#18181B",
            }}
          >
            FORGET <span style={{ color: "#8B1E24" }}>FIVERR</span> &amp;{" "}
            <span style={{ color: "#8B1E24" }}>UPWORK!</span>
          </h1>
        </div>

        {/* Two Editorial Pill Cards Crossed Out With Animated Red X */}
        <div className="flex w-full items-center justify-center gap-6">
          {PILLS.map((pill) => (
            <div
              key={pill.label}
              className="relative flex flex-1 flex-col items-center justify-center overflow-hidden rounded-2xl px-6 py-7"
              style={{
                backgroundColor: "#FFFFFF",
                border: `2px solid ${pillsCrossed ? "#DC2626" : "#18181B"}`,
                boxShadow: "5px 5px 0px #18181B",
                opacity: pillsCrossed ? 0.78 : 1,
                scale: heroScale,
              }}
            >
              <span
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontWeight: 900,
                  fontSize: 48,
                  color: "#18181B",
                }}
              >
                {pill.label}
              </span>
              <span
                className="mt-2 rounded-md px-3.5 py-1"
                style={{
                  backgroundColor: "#F4F4F2",
                  border: "1.5px solid #18181B",
                  fontFamily: MONO_FONT,
                  fontWeight: 700,
                  fontSize: 15,
                  color: pill.accent,
                }}
              >
                {pill.tag}
              </span>

              {/* Animated Red SVG X Overlay */}
              {frame >= strikeStart ? (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 120 120"
                  className="pointer-events-none absolute inset-0 h-full w-full p-3"
                  fill="none"
                >
                  <line
                    x1="14"
                    y1="14"
                    x2="106"
                    y2="106"
                    stroke="#DC2626"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray={180}
                    strokeDashoffset={line1Offset}
                  />
                  <line
                    x1="106"
                    y1="14"
                    x2="14"
                    y2="106"
                    stroke="#DC2626"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray={180}
                    strokeDashoffset={line2Offset}
                  />
                </svg>
              ) : null}
            </div>
          ))}
        </div>

        {/* Dedicated B-Roll Earnings Preview Card Revealed After Cross-Out */}
        <div
          className="flex w-full items-center justify-between gap-4 rounded-2xl px-7 py-6"
          style={{
            backgroundColor: "#18181B",
            border: "2px solid #18181B",
            boxShadow: "6px 6px 0px #15803D",
            scale: interpolate(subSpring, [0, 1], [0.82, 1]),
            opacity: interpolate(subLocal, [0, 5], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div className="flex flex-col items-start text-left">
            <span
              style={{
                fontFamily: MONO_FONT,
                fontWeight: 800,
                fontSize: 16,
                color: "#FFE047",
                letterSpacing: "0.08em",
              }}
            >
              LESSER-KNOWN PLATFORMS
            </span>
            <span
              style={{
                fontFamily: BODY_FONT,
                fontWeight: 800,
                fontSize: 30,
                color: "#FFFFFF",
              }}
            >
              Make Money Online 💸
            </span>
          </div>

          <div
            className="rounded-xl px-5 py-3"
            style={{
              backgroundColor: "#15803D",
              border: "1.5px solid #FFFFFF",
            }}
          >
            <span
              style={{
                fontFamily: MONO_FONT,
                fontWeight: 900,
                fontSize: 30,
                color: "#FFFFFF",
              }}
            >
              UP TO ${counterVal}+
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

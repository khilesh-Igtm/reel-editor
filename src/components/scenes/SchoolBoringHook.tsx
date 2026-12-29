import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";

const CHALK_DOODLES = [
  { text: "E = mc²", top: 200, left: 80, rotate: "-7deg" },
  { text: "a² + b² = c²", top: 310, right: 90, rotate: "6deg" },
  { text: "∫ f(x) dx = F(x) + C", top: 640, left: 70, rotate: "-4deg" },
  { text: "H₂O + CO₂ → H₂CO₃", top: 960, right: 80, rotate: "5deg" },
  { text: "F = G · (m₁m₂)/r²", top: 1140, left: 100, rotate: "-6deg" },
] as const;

export const SchoolBoringHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Sharp RGB glitch-flash transition right before "school feel boring" (frames 28..35)
  const isGlitching = frame >= 26 && frame <= 35;
  const cyberProgress = interpolate(frame, [28, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const flashOpacity =
    frame >= 28 && frame <= 34
      ? interpolate(frame, [28, 31, 34], [0, 0.72, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  const glitchShift = isGlitching ? Math.sin(frame * 2.9) * 18 : 0;

  const topBadgeSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 230, mass: 0.75 },
  });

  // Kinetic stamp "SCHOOL = BORING ⚡" snaps in cleanly at frame 32 ("school feel boring")
  const stampDelay = 31;
  const stampLocal = Math.max(0, frame - stampDelay);
  const stampSpring = spring({
    frame: stampLocal,
    fps,
    config: { damping: 11, stiffness: 260, mass: 0.7 },
  });

  const previewChips = [
    { label: "01. Reaction Arena", color: "#38BDF8", delay: 40 },
    { label: "02. 3D Bio Zoom", color: "#00FF9D", delay: 47 },
    { label: "03. Cosmic Scale", color: "#FFE047", delay: 54 },
  ] as const;

  return (
    <AbsoluteFill className="overflow-hidden" style={{ backgroundColor: "#1E2226" }}>
      {/* Layer 1: Dull Grey Classroom Chalkboard + Faint Doodles */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 35%, #272C31 0%, #1E2226 68%, #16191C 100%)",
          opacity: 1 - cyberProgress,
        }}
      >
        {/* Subtle Chalk Dust Texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255, 255, 255, 0.05) 1.5px, transparent 1.5px)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* Chalk Doodles */}
        {CHALK_DOODLES.map((doodle, idx) => (
          <span
            key={idx}
            aria-hidden="true"
            className="pointer-events-none absolute"
            style={{
              top: doodle.top,
              left: "left" in doodle ? doodle.left : undefined,
              right: "right" in doodle ? doodle.right : undefined,
              rotate: doodle.rotate,
              fontFamily: MONO_FONT,
              fontWeight: 600,
              fontSize: 30,
              color: "rgba(226, 232, 240, 0.16)",
              letterSpacing: "0.04em",
            }}
          >
            {doodle.text}
          </span>
        ))}
      </AbsoluteFill>

      {/* Layer 2: Vibrant Neon Cyber Backdrop (#090D16) */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 36%, #131E3A 0%, #090D16 68%, #05070D 100%)",
          opacity: cyberProgress,
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0, 255, 157, 0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.09) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
          }}
        />
      </AbsoluteFill>

      {/* RGB Glitch Slice Bars During Transition */}
      {isGlitching ? (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div
            className="absolute inset-x-0"
            style={{
              top: 380,
              height: 44,
              backgroundColor: "rgba(0, 255, 255, 0.42)",
              translate: `${glitchShift}px 0px`,
            }}
          />
          <div
            className="absolute inset-x-0"
            style={{
              top: 690,
              height: 36,
              backgroundColor: "rgba(255, 0, 128, 0.42)",
              translate: `${-glitchShift * 1.2}px 0px`,
            }}
          />
          <div
            className="absolute inset-x-0"
            style={{
              top: 980,
              height: 28,
              backgroundColor: "rgba(0, 255, 157, 0.45)",
              translate: `${glitchShift * 0.8}px 0px`,
            }}
          />
        </div>
      ) : null}

      {/* White Glitch Flash */}
      {flashOpacity > 0 ? (
        <AbsoluteFill
          className="pointer-events-none"
          style={{ backgroundColor: "#FFFFFF", opacity: flashOpacity }}
        />
      ) : null}

      {/* Foreground Content */}
      <div
        className="absolute inset-x-0 flex flex-col items-center gap-8 px-12"
        style={{ top: 210 }}
      >
        {/* Top Badge: 3 INSANE WEBSITES */}
        <div
          className="rounded-full px-8 py-3"
          style={{
            backgroundColor:
              cyberProgress > 0.5
                ? "rgba(0, 255, 157, 0.16)"
                : "rgba(255, 255, 255, 0.1)",
            border: `2px solid ${cyberProgress > 0.5 ? "#00FF9D" : "#94A3B8"}`,
            boxShadow:
              cyberProgress > 0.5
                ? "0 0 32px rgba(0, 255, 157, 0.35)"
                : "none",
            scale: interpolate(topBadgeSpring, [0, 1], [0.8, 1]),
          }}
        >
          <span
            style={{
              fontFamily: MONO_FONT,
              fontWeight: 800,
              fontSize: 24,
              letterSpacing: "0.1em",
              color: cyberProgress > 0.5 ? "#00FF9D" : "#E2E8F0",
            }}
          >
            3 INSANE WEBSITES
          </span>
        </div>

        {/* Chalkboard Placeholder Prompt Before Flash */}
        {frame < 33 ? (
          <div
            className="flex w-full flex-col items-center rounded-[30px] px-10 py-14 text-center"
            style={{
              maxWidth: 880,
              backgroundColor: "rgba(30, 34, 38, 0.85)",
              border: "3px dashed rgba(226, 232, 240, 0.32)",
              opacity: 1 - cyberProgress,
              translate: `${glitchShift * 0.5}px 0px`,
            }}
          >
            <span style={{ fontSize: 64 }}>📚</span>
            <h2
              className="m-0 mt-4"
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 800,
                fontSize: 52,
                color: "#CBD5E1",
              }}
            >
              TEXTBOOK LEARNING...
            </h2>
          </div>
        ) : null}

        {/* Kinetic Stamp: SCHOOL = BORING ⚡ */}
        {frame >= stampDelay ? (
          <div
            className="flex w-full flex-col items-center rounded-[34px] px-9 py-12 text-center"
            style={{
              maxWidth: 920,
              backgroundColor: "rgba(9, 13, 22, 0.94)",
              border: "4px solid #FFE047",
              boxShadow:
                "0 0 60px rgba(255, 224, 71, 0.38), 0 28px 60px rgba(0, 0, 0, 0.85)",
              scale: interpolate(stampSpring, [0, 1], [1.28, 1]),
              opacity: interpolate(stampLocal, [0, 3], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              rotate: "-1.5deg",
            }}
          >
            <span
              className="mb-4 rounded-xl px-5 py-1.5"
              style={{
                backgroundColor: "rgba(239, 68, 68, 0.2)",
                border: "1.5px solid #EF4444",
                fontFamily: MONO_FONT,
                fontWeight: 800,
                fontSize: 19,
                letterSpacing: "0.08em",
                color: "#FCA5A5",
              }}
            >
              SKIP THE TEXTBOOK
            </span>

            <h1
              className="m-0"
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 82,
                lineHeight: 1.02,
                letterSpacing: "-0.03em",
                color: "#FFFFFF",
              }}
            >
              SCHOOL ={" "}
              <span style={{ color: "#FFE047" }}>BORING</span> ⚡
            </h1>

            <p
              className="m-0 mt-4"
              style={{
                fontFamily: BODY_FONT,
                fontWeight: 700,
                fontSize: 28,
                color: "#94A3B8",
              }}
            >
              Try these interactive labs instead
            </p>
          </div>
        ) : null}

        {/* Quick Topic Preview Chips */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          {previewChips.map((chip) => {
            const local = Math.max(0, frame - chip.delay);
            const pop = spring({
              frame: local,
              fps,
              config: { damping: 13, stiffness: 250, mass: 0.7 },
            });
            return (
              <div
                key={chip.label}
                className="rounded-2xl px-6 py-3"
                style={{
                  backgroundColor: "rgba(15, 23, 42, 0.92)",
                  border: `2px solid ${chip.color}`,
                  boxShadow: `0 0 22px ${chip.color}2A`,
                  scale: interpolate(pop, [0, 1], [0.75, 1]),
                  opacity: interpolate(local, [0, 4], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 800,
                    fontSize: 22,
                    color: chip.color,
                  }}
                >
                  {chip.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};


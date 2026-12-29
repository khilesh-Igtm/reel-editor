import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";

const WATERMARKS = [
  { text: "FAKE?", x: 70, y: 200, rot: -8, color: "rgba(244, 63, 94, 0.22)" },
  { text: "100% REAL", x: 660, y: 270, rot: 7, color: "rgba(0, 255, 157, 0.22)" },
  { text: "FAKE?", x: 740, y: 1050, rot: -6, color: "rgba(244, 63, 94, 0.18)" },
  { text: "100% REAL", x: 80, y: 1120, rot: 5, color: "rgba(0, 216, 255, 0.2)" },
] as const;

export const FakeRealHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.78 },
  });

  // Stamp pops in right on "completely real" (~2.5s / frame 72)
  const stampDelay = 68;
  const stampLocal = Math.max(0, frame - stampDelay);
  const stampSpring = spring({
    frame: stampLocal,
    fps,
    config: { damping: 10, stiffness: 250, mass: 0.7 },
  });

  // Sharp cyan/magenta scanline sweep
  const scanY = interpolate(frame, [0, 118], [-120, 1450], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      className="overflow-hidden"
      style={{
        backgroundColor: "#0A0A12",
        backgroundImage:
          "linear-gradient(to right, rgba(0, 216, 255, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(236, 72, 153, 0.08) 1px, transparent 1px)",
        backgroundSize: "56px 56px",
      }}
    >
      {/* Floating "FAKE?" vs "100% REAL" Watermark Badges */}
      {WATERMARKS.map((w, idx) => (
        <div
          key={idx}
          aria-hidden="true"
          className="pointer-events-none absolute rounded-xl px-5 py-2"
          style={{
            left: w.x,
            top: w.y,
            border: `2px solid ${w.color}`,
            color: w.color,
            fontFamily: MONO_FONT,
            fontWeight: 800,
            fontSize: 28,
            rotate: `${w.rot}deg`,
            translate: `0px ${Math.sin(frame / 10 + idx) * 10}px`,
          }}
        >
          {w.text}
        </div>
      ))}

      {/* Sharp Cyan/Magenta Scanline Sweep */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 h-24"
        style={{
          top: 0,
          translate: `0px ${scanY}px`,
          background:
            "linear-gradient(180deg, rgba(0,216,255,0) 0%, rgba(236,72,153,0.28) 45%, rgba(0,216,255,0.34) 55%, rgba(0,216,255,0) 100%)",
        }}
      />

      {/* Foreground Kinetic Title & Stamp */}
      <div
        className="absolute inset-x-0 flex flex-col items-center px-10 text-center"
        style={{ top: 290 }}
      >
        <div
          className="mb-7 rounded-full px-7 py-3"
          style={{
            backgroundColor: "rgba(244, 63, 94, 0.16)",
            border: "2px solid #FB7185",
            boxShadow: "0 0 28px rgba(244, 63, 94, 0.34)",
          }}
        >
          <span
            style={{
              fontFamily: MONO_FONT,
              fontWeight: 800,
              fontSize: 22,
              letterSpacing: "0.1em",
              color: "#FDA4AF",
            }}
          >
            WAIT FOR #3 👀
          </span>
        </div>

        <div
          className="w-full rounded-3xl px-9 py-12"
          style={{
            maxWidth: 920,
            backgroundColor: "rgba(15, 17, 29, 0.9)",
            border: "2px solid rgba(0, 216, 255, 0.45)",
            boxShadow:
              "0 0 54px rgba(236, 72, 153, 0.25), 0 28px 60px rgba(0, 0, 0, 0.78)",
            scale: interpolate(titleSpring, [0, 1], [0.82, 1]),
          }}
        >
          <h1
            className="m-0"
            style={{
              fontFamily: DISPLAY_FONT,
              fontWeight: 900,
              fontSize: 74,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "#FFFFFF",
            }}
          >
            3 WEBSITES THAT{" "}
            <span style={{ color: "#FB7185" }}>FEEL FAKE</span>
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
            Zero CGI. Live right now in your browser.
          </p>
        </div>

        {/* Snappy Stamp: "BUT ARE 100% REAL ✅" */}
        <div
          className="mt-8 rounded-2xl px-10 py-5"
          style={{
            backgroundColor: "#00FF9D",
            border: "5px solid #FFFFFF",
            boxShadow: "0 0 42px rgba(0, 255, 157, 0.55)",
            scale: interpolate(stampSpring, [0, 1], [1.45, 1]),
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
              letterSpacing: "0.02em",
              color: "#0A0A12",
            }}
          >
            BUT ARE 100% REAL ✅
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};


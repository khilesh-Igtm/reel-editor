import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";

const WATERMARKS = [
  { text: "CHEAT CODE UNLOCKED", top: 130, left: 60, rotate: "-8deg", delay: 4 },
  { text: "CHEAT CODE UNLOCKED", top: 340, right: 40, rotate: "6deg", delay: 12 },
  { text: "CHEAT CODE UNLOCKED", top: 1090, left: 90, rotate: "-5deg", delay: 20 },
  { text: "CHEAT CODE UNLOCKED", top: 1210, right: 70, rotate: "7deg", delay: 28 },
] as const;

const UNLOCK_PILLS = [
  { label: "Save Money", icon: "💸", accent: "#00FF9D", delay: 36 },
  { label: "Quick Meals", icon: "🍳", accent: "#F59E0B", delay: 50 },
  { label: "Instant Streaming", icon: "🎬", accent: "#38BDF8", delay: 64 },
] as const;

export const CheatCodesHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.78 },
  });

  // Hero card snaps in right as "feel like a cheat code" approaches
  const heroDelay = 10;
  const heroLocal = Math.max(0, frame - heroDelay);
  const heroSpring = spring({
    frame: heroLocal,
    fps,
    config: { damping: 13, stiffness: 230, mass: 0.76 },
  });

  // Neon-green scanline sweep across the scene
  const scanlineY = interpolate(frame, [0, 112], [-180, 1980], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      className="overflow-hidden"
      style={{
        background: "linear-gradient(155deg, #06120E 0%, #0E241C 62%, #071A13 100%)",
      }}
    >
      {/* Subtle Cyber Grid Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0, 255, 157, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 157, 0.08) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* Crisp Neon-Green Scanline Sweep */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0"
        style={{
          top: scanlineY,
          height: 120,
          background:
            "linear-gradient(180deg, transparent 0%, rgba(0, 255, 157, 0.24) 50%, rgba(0, 255, 157, 0.7) 52%, transparent 100%)",
        }}
      />

      {/* Floating Watermark Tags */}
      {WATERMARKS.map((tag, idx) => {
        const local = Math.max(0, frame - tag.delay);
        const opacity = interpolate(local, [0, 10], [0, 0.18], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const floatY = Math.sin((frame / fps) * 1.8 + idx) * 8;

        return (
          <div
            key={`${tag.text}-${idx}`}
            aria-hidden="true"
            className="pointer-events-none absolute rounded-xl px-4 py-2"
            style={{
              top: tag.top,
              left: "left" in tag ? tag.left : undefined,
              right: "right" in tag ? tag.right : undefined,
              rotate: tag.rotate,
              translate: `0px ${floatY}px`,
              opacity,
              border: "1.5px solid #00FF9D",
              backgroundColor: "rgba(0, 255, 157, 0.08)",
              fontFamily: MONO_FONT,
              fontWeight: 800,
              fontSize: 18,
              letterSpacing: "0.1em",
              color: "#00FF9D",
            }}
          >
            {tag.text}
          </div>
        );
      })}

      {/* Main Foreground Content */}
      <div
        className="absolute inset-x-0 flex flex-col items-center gap-7 px-12"
        style={{ top: 180 }}
      >
        {/* Top Tag Pill */}
        <div
          className="rounded-full px-7 py-3"
          style={{
            backgroundColor: "rgba(0, 255, 157, 0.16)",
            border: "2px solid #00FF9D",
            boxShadow: "0 0 32px rgba(0, 255, 157, 0.36)",
            scale: interpolate(badgeSpring, [0, 1], [0.8, 1]),
          }}
        >
          <span
            style={{
              fontFamily: MONO_FONT,
              fontWeight: 800,
              fontSize: 22,
              letterSpacing: "0.1em",
              color: "#00FF9D",
            }}
          >
            3 HIDDEN TOOLS // BOOKMARK NOW
          </span>
        </div>

        {/* Hero Cheat Codes Card */}
        <div
          className="flex w-full flex-col items-center rounded-[32px] px-9 py-10 text-center"
          style={{
            maxWidth: 940,
            backgroundColor: "rgba(6, 18, 14, 0.92)",
            border: "3px solid #00FF9D",
            boxShadow:
              "0 0 56px rgba(0, 255, 157, 0.34), 0 28px 60px rgba(0, 0, 0, 0.8)",
            scale: interpolate(heroSpring, [0, 1], [0.78, 1]),
            opacity: interpolate(heroLocal, [0, 5], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div
            className="mb-4 flex items-center gap-3 rounded-2xl px-5 py-2"
            style={{
              backgroundColor: "rgba(255, 224, 71, 0.16)",
              border: "1.5px solid #FFE047",
            }}
          >
            <span style={{ fontSize: 28 }}>🎮</span>
            <span
              style={{
                fontFamily: MONO_FONT,
                fontWeight: 800,
                fontSize: 20,
                color: "#FFE047",
                letterSpacing: "0.08em",
              }}
            >
              CHEAT MODE: ON
            </span>
          </div>

          <h1
            className="m-0"
            style={{
              fontFamily: DISPLAY_FONT,
              fontWeight: 900,
              fontSize: 70,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "#FFFFFF",
            }}
          >
            EVERYDAY LIFE{" "}
            <span style={{ color: "#00FF9D" }}>CHEAT CODES</span> 🎮
          </h1>

          <p
            className="m-0 mt-4"
            style={{
              fontFamily: BODY_FONT,
              fontWeight: 600,
              fontSize: 28,
              color: "#A7F3D0",
            }}
          >
            3 free websites that solve daily problems fast
          </p>
        </div>

        {/* 3 Glowing Unlock Pills */}
        <div className="flex w-full flex-col gap-4" style={{ maxWidth: 880 }}>
          {UNLOCK_PILLS.map((pill, idx) => {
            const local = Math.max(0, frame - pill.delay);
            const pop = spring({
              frame: local,
              fps,
              config: { damping: 12, stiffness: 250, mass: 0.7 },
            });

            return (
              <div
                key={pill.label}
                className="flex items-center justify-between rounded-2xl px-7 py-5"
                style={{
                  backgroundColor: "rgba(10, 28, 21, 0.94)",
                  border: `2.5px solid ${pill.accent}`,
                  boxShadow: `0 0 28px ${pill.accent}33, 0 14px 32px rgba(0, 0, 0, 0.6)`,
                  scale: interpolate(pop, [0, 1], [0.76, 1]),
                  opacity: interpolate(local, [0, 4], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                <div className="flex items-center gap-4">
                  <span style={{ fontSize: 38 }}>{pill.icon}</span>
                  <span
                    style={{
                      fontFamily: DISPLAY_FONT,
                      fontWeight: 800,
                      fontSize: 34,
                      color: "#FFFFFF",
                    }}
                  >
                    {pill.label}
                  </span>
                </div>
                <span
                  className="rounded-xl px-4 py-1.5"
                  style={{
                    backgroundColor: `${pill.accent}22`,
                    border: `1.5px solid ${pill.accent}`,
                    fontFamily: MONO_FONT,
                    fontWeight: 800,
                    fontSize: 18,
                    color: pill.accent,
                  }}
                >
                  UNLOCKED #{idx + 1}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};


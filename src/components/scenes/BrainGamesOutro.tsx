import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY_FONT, DISPLAY_FONT } from "../../utils/fonts";
import { CutoutElement } from "../CutoutElement";

const GAME_SUMMARY = [
  {
    badge: "1. Connections",
    desc: "16 words • 4 hidden groups",
    accent: "#F9DF6D",
    icon: "🟨",
    delayFrames: 4,
  },
  {
    badge: "2. Murdle",
    desc: "Who, where & how logic puzzle",
    accent: "#22D3EE",
    icon: "🕵️",
    delayFrames: 16,
  },
  {
    badge: "3. Fermi",
    desc: "Smart guessing, close enough wins",
    accent: "#86EFAC",
    icon: "🎯",
    delayFrames: 28,
  },
] as const;

export const BrainGamesOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ctaDelay = 96;
  const ctaLocal = Math.max(0, frame - ctaDelay);
  const ctaSpring = spring({
    frame: ctaLocal,
    fps,
    config: { damping: 10, stiffness: 240, mass: 0.72 },
  });

  // Gentle emphasis bounce after CTA lands
  const ctaPulse =
    frame > ctaDelay + 18
      ? 1 + 0.03 * Math.sin(((frame - ctaDelay - 18) / fps) * Math.PI * 2.5)
      : 1;

  return (
    <div
      className="absolute inset-x-0 flex flex-col items-center gap-7"
      style={{ top: 185, paddingLeft: 64, paddingRight: 64 }}
    >
      {/* Split Summary Card of all 3 Games */}
      <CutoutElement
        className="w-full"
        style={{ maxWidth: 940 }}
        entranceDirection="bottom"
        borderRadius={34}
      >
        <div
          className="flex flex-col gap-5 p-9"
          style={{ backgroundColor: "#FFFDF8" }}
        >
          <div className="text-center">
            <span
              className="inline-block rounded-full px-5 py-2 uppercase"
              style={{
                backgroundColor: "#18181B",
                color: "#FFE047",
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 22,
                letterSpacing: "0.08em",
              }}
            >
              CHALLENGE YOUR BRAIN
            </span>
            <h2
              className="m-0 mt-3"
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 52,
                lineHeight: 1.08,
                letterSpacing: "-0.025em",
                color: "#18181B",
              }}
            >
              3 Games Better Than Scrolling
            </h2>
          </div>

          <div className="flex flex-col gap-4 pt-2">
            {GAME_SUMMARY.map((item) => {
              const local = Math.max(0, frame - item.delayFrames);
              const pop = spring({
                frame: local,
                fps,
                config: { damping: 14, stiffness: 220, mass: 0.75 },
              });

              return (
                <div
                  key={item.badge}
                  className="flex items-center justify-between rounded-2xl px-7 py-5"
                  style={{
                    backgroundColor: item.accent,
                    border: "4px solid #18181B",
                    boxShadow: "0 7px 0 #18181B",
                    scale: interpolate(pop, [0, 1], [0.82, 1]),
                    opacity: interpolate(local, [0, 4], [0, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }),
                  }}
                >
                  <div className="flex items-center gap-4">
                    <span style={{ fontSize: 38, lineHeight: 1 }}>
                      {item.icon}
                    </span>
                    <div className="flex flex-col">
                      <span
                        style={{
                          fontFamily: DISPLAY_FONT,
                          fontWeight: 900,
                          fontSize: 34,
                          color: "#18181B",
                        }}
                      >
                        {item.badge}
                      </span>
                      <span
                        style={{
                          fontFamily: BODY_FONT,
                          fontWeight: 700,
                          fontSize: 23,
                          color: "#27272A",
                        }}
                      >
                        {item.desc}
                      </span>
                    </div>
                  </div>
                  <span
                    className="rounded-xl px-4 py-1.5"
                    style={{
                      backgroundColor: "#18181B",
                      color: "#FFFFFF",
                      fontFamily: DISPLAY_FONT,
                      fontWeight: 800,
                      fontSize: 20,
                    }}
                  >
                    PLAY →
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </CutoutElement>

      {/* Bold Animated CTA Button */}
      <div
        className="flex items-center justify-center rounded-full px-12 py-6"
        style={{
          backgroundColor: "#FF4D4D",
          border: "8px solid #FFFFFF",
          boxShadow: "0 20px 40px rgba(255, 77, 77, 0.38)",
          scale:
            interpolate(ctaSpring, [0, 1], [0.4, 1]) * ctaPulse,
          opacity: interpolate(ctaLocal, [0, 4], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <span
          style={{
            fontFamily: DISPLAY_FONT,
            fontWeight: 900,
            fontSize: 42,
            letterSpacing: "0.02em",
            color: "#FFFFFF",
            whiteSpace: "nowrap",
          }}
        >
          SAVE FOR LATER 🔖
        </span>
      </div>
    </div>
  );
};


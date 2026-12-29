import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";

const WEBSITE_DOCK = [
  { num: "01", url: "cybermap.kaspersky.com", tag: "CYBERMAP", color: "#00D8FF", delay: 4 },
  { num: "02", url: "liveearthmap.com", tag: "LIVE EARTH", color: "#00FF9D", delay: 14 },
  { num: "03", url: "themarkup.org/blacklight", tag: "BLACKLIGHT", color: "#FF3B5C", delay: 24 },
] as const;

export const CyberCta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const btnDelay = 42;
  const btnLocal = Math.max(0, frame - btnDelay);
  const btnSpring = spring({
    frame: btnLocal,
    fps,
    config: { damping: 12, stiffness: 240, mass: 0.72 },
  });

  // Animated press dip at frames 58..68 -> switches to BOOKMARKED ✓
  const isPressed = frame >= 60;
  const pressScale =
    frame < 56
      ? 1
      : frame < 62
        ? interpolate(frame, [56, 62], [1, 0.92], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : interpolate(frame, [62, 70], [0.92, 1.04], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

  return (
    <AbsoluteFill>
      <div
        className="absolute inset-x-0 flex flex-col items-center gap-7 px-12"
        style={{ top: 185 }}
      >
        <div
          className="rounded-full px-7 py-3"
          style={{
            backgroundColor: "rgba(0, 216, 255, 0.14)",
            border: "2px solid #00D8FF",
            boxShadow: "0 0 24px rgba(0, 216, 255, 0.28)",
          }}
        >
          <span
            style={{
              fontFamily: MONO_FONT,
              fontWeight: 800,
              fontSize: 22,
              letterSpacing: "0.08em",
              color: "#00D8FF",
            }}
          >
            COMMAND DOCK // 3 WEBSITES
          </span>
        </div>

        {/* Summary Glassmorphic Dock */}
        <div
          className="flex w-full flex-col gap-5 rounded-3xl p-8"
          style={{
            maxWidth: 940,
            backgroundColor: "rgba(11, 18, 34, 0.92)",
            border: "2px solid rgba(0, 216, 255, 0.35)",
            boxShadow: "0 0 40px rgba(0, 216, 255, 0.2), 0 28px 60px rgba(0, 0, 0, 0.72)",
          }}
        >
          {WEBSITE_DOCK.map((site) => {
            const local = Math.max(0, frame - site.delay);
            const pop = spring({
              frame: local,
              fps,
              config: { damping: 14, stiffness: 230 },
            });
            return (
              <div
                key={site.num}
                className="flex items-center justify-between rounded-2xl px-7 py-6"
                style={{
                  backgroundColor: "#050810",
                  border: `2px solid ${site.color}66`,
                  boxShadow: `0 0 20px ${site.color}1C`,
                  scale: interpolate(pop, [0, 1], [0.85, 1]),
                  opacity: interpolate(local, [0, 4], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                <div className="flex items-center gap-5">
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: `${site.color}22`,
                      border: `1.5px solid ${site.color}`,
                      fontFamily: MONO_FONT,
                      fontWeight: 800,
                      fontSize: 22,
                      color: site.color,
                    }}
                  >
                    {site.num}
                  </span>
                  <span
                    style={{
                      fontFamily: MONO_FONT,
                      fontWeight: 700,
                      fontSize: 30,
                      color: "#FFFFFF",
                    }}
                  >
                    {site.url}
                  </span>
                </div>

                <span
                  className="rounded-lg px-3.5 py-1.5"
                  style={{
                    backgroundColor: `${site.color}22`,
                    fontFamily: MONO_FONT,
                    fontWeight: 800,
                    fontSize: 16,
                    color: site.color,
                  }}
                >
                  {site.tag}
                </span>
              </div>
            );
          })}
        </div>

        {/* Animated Glowing BOOKMARK / SAVE 🔖 Button */}
        <div
          className="mt-2 flex items-center justify-center rounded-full px-12 py-6"
          style={{
            backgroundColor: isPressed ? "#00FF9D" : "#FFE047",
            border: "4px solid #FFFFFF",
            boxShadow: isPressed
              ? "0 0 42px rgba(0, 255, 157, 0.7)"
              : "0 0 36px rgba(255, 224, 71, 0.55)",
            scale: interpolate(btnSpring, [0, 1], [0.6, 1]) * pressScale,
            opacity: interpolate(btnLocal, [0, 4], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <span
            style={{
              fontFamily: DISPLAY_FONT,
              fontWeight: 900,
              fontSize: 40,
              letterSpacing: "0.02em",
              color: "#070B14",
              whiteSpace: "nowrap",
            }}
          >
            {isPressed ? "BOOKMARKED ✓" : "BOOKMARK / SAVE 🔖"}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};


import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";

const WEBSITES = [
  {
    num: "1.",
    url: "humanbenchmark.com",
    tag: "REACTION ARENA",
    color: "#38BDF8",
    delay: 2,
  },
  {
    num: "2.",
    url: "simbiotiks.com",
    tag: "3D ANATOMY",
    color: "#2DD4BF",
    delay: 8,
  },
  {
    num: "3.",
    url: "scaleofuniverse.com",
    tag: "COSMIC ZOOM",
    color: "#C084FC",
    delay: 14,
  },
] as const;

export const SchoolSitesCta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Comment prompt bar enters early (~frame 20)
  const barLocal = Math.max(0, frame - 20);
  const barSpring = spring({
    frame: barLocal,
    fps,
    config: { damping: 13, stiffness: 235 },
  });

  // Animated cursor moves to comment button (frames 28..50), clicks at frame 54
  const cursorX = interpolate(frame, [28, 50], [260, 190], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cursorY = interpolate(frame, [28, 50], [180, 12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cursorOpacity = interpolate(frame, [24, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const isClicked = frame >= 56;
  const buttonScale =
    frame < 52
      ? 1
      : frame < 57
        ? interpolate(frame, [52, 57], [1, 0.9], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : interpolate(frame, [57, 64], [0.9, 1.04], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

  return (
    <AbsoluteFill
      className="overflow-hidden"
      style={{ backgroundColor: "#090D16" }}
    >
      {/* Focused Radial Spotlight Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[860px] w-[860px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(56, 189, 248, 0.16) 0%, rgba(192, 132, 252, 0.1) 46%, transparent 72%)",
        }}
      />

      <div
        className="absolute inset-x-0 flex flex-col items-center gap-7 px-12"
        style={{ top: 185 }}
      >
        {/* Stacked Summary Pills */}
        <div
          className="flex w-full flex-col gap-4 rounded-3xl p-7"
          style={{
            maxWidth: 940,
            backgroundColor: "rgba(15, 23, 42, 0.92)",
            border: "2px solid rgba(148, 163, 184, 0.28)",
            boxShadow: "0 24px 56px rgba(0, 0, 0, 0.72)",
          }}
        >
          {WEBSITES.map((site) => {
            const local = Math.max(0, frame - site.delay);
            const pop = spring({
              frame: local,
              fps,
              config: { damping: 14, stiffness: 250 },
            });
            return (
              <div
                key={site.url}
                className="flex items-center justify-between gap-3 rounded-2xl px-6 py-5"
                style={{
                  backgroundColor: "#050810",
                  border: `2px solid ${site.color}88`,
                  scale: interpolate(pop, [0, 1], [0.85, 1]),
                  opacity: interpolate(local, [0, 3], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                <div className="flex items-center gap-4 overflow-hidden">
                  <span
                    style={{
                      fontFamily: MONO_FONT,
                      fontWeight: 800,
                      fontSize: 28,
                      color: site.color,
                    }}
                  >
                    {site.num}
                  </span>
                  <span
                    className="truncate"
                    style={{
                      fontFamily: MONO_FONT,
                      fontWeight: 700,
                      fontSize: 28,
                      color: "#FFFFFF",
                    }}
                  >
                    {site.url}
                  </span>
                </div>
                <span
                  className="shrink-0 rounded-lg px-3.5 py-1.5"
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

        {/* Interactive Comment Prompt Bar + Animated Cursor */}
        <div
          className="relative flex w-full items-center justify-between gap-4 rounded-3xl px-7 py-5"
          style={{
            maxWidth: 900,
            backgroundColor: "rgba(15, 23, 42, 0.96)",
            border: `3px solid ${isClicked ? "#00FF9D" : "#FFE047"}`,
            boxShadow: isClicked
              ? "0 0 40px rgba(0, 255, 157, 0.4)"
              : "0 0 34px rgba(255, 224, 71, 0.3)",
            scale: interpolate(barSpring, [0, 1], [0.8, 1]),
            opacity: interpolate(barLocal, [0, 4], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <span
            style={{
              fontFamily: BODY_FONT,
              fontWeight: 800,
              fontSize: 30,
              color: "#FFFFFF",
            }}
          >
            💬 Comment 1, 2, or 3 below!
          </span>

          <div className="relative">
            <div
              className="rounded-2xl px-6 py-3"
              style={{
                backgroundColor: isClicked ? "#00FF9D" : "#FFE047",
                scale: buttonScale,
              }}
            >
              <span
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontWeight: 900,
                  fontSize: 24,
                  color: "#090D16",
                  whiteSpace: "nowrap",
                }}
              >
                {isClicked ? "POSTED ✓" : "COMMENT"}
              </span>
            </div>

            {/* Animated Cursor Hovering / Clicking */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2"
              style={{
                opacity: cursorOpacity,
                translate: `${cursorX}px ${cursorY}px`,
                scale: frame >= 52 && frame <= 57 ? 0.85 : 1,
                fontSize: 44,
              }}
            >
              👆
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};


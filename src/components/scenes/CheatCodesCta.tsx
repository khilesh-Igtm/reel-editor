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
    url: "alternativeto.net",
    tag: "FREE SOFTWARE",
    color: "#38BDF8",
    delay: 2,
  },
  {
    num: "2.",
    url: "myfridgefood.com",
    tag: "PANTRY RECIPES",
    color: "#F59E0B",
    delay: 9,
  },
  {
    num: "3.",
    url: "justwatch.com",
    tag: "WHERE TO STREAM",
    color: "#FACC15",
    delay: 16,
  },
] as const;

export const CheatCodesCta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Subtitle pill pops around frame 24
  const subSpring = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: { damping: 14, stiffness: 220 },
  });

  // Bookmark button enters early and performs click press at frame 38..48
  const saveSpring = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 12, stiffness: 250 },
  });

  const isSaved = frame >= 45;
  const pressScale =
    frame < 38
      ? 1
      : frame < 44
        ? interpolate(frame, [38, 44], [1, 0.9], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : interpolate(frame, [44, 52], [0.9, 1.04], {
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
            "radial-gradient(circle, rgba(0, 255, 157, 0.16) 0%, rgba(56, 189, 248, 0.08) 45%, transparent 72%)",
        }}
      />

      <div
        className="absolute inset-x-0 flex flex-col items-center gap-7 px-12"
        style={{ top: 185 }}
      >
        {/* Stacked Clickable-Style Website Pills */}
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
              config: { damping: 14, stiffness: 245 },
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

        {/* Handy Someday Note Pill */}
        <div
          className="rounded-2xl px-8 py-4 text-center"
          style={{
            backgroundColor: "rgba(56, 189, 248, 0.14)",
            border: "2px solid #38BDF8",
            scale: interpolate(subSpring, [0, 1], [0.8, 1]),
            opacity: interpolate(Math.max(0, frame - 24), [0, 5], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <span
            style={{
              fontFamily: BODY_FONT,
              fontWeight: 800,
              fontSize: 28,
              color: "#E0F2FE",
            }}
          >
            ⚡ They&apos;ll come in handy someday
          </span>
        </div>

        {/* Animated Glowing SAVE FOR LATER Bookmark Button */}
        <div
          className="flex items-center justify-center rounded-full px-12 py-5"
          style={{
            backgroundColor: isSaved ? "#00FF9D" : "#FFE047",
            border: "4px solid #FFFFFF",
            boxShadow: isSaved
              ? "0 0 42px rgba(0, 255, 157, 0.65)"
              : "0 0 32px rgba(255, 224, 71, 0.52)",
            scale: interpolate(saveSpring, [0, 1], [0.68, 1]) * pressScale,
          }}
        >
          <span
            style={{
              fontFamily: DISPLAY_FONT,
              fontWeight: 900,
              fontSize: 38,
              color: "#090D16",
              whiteSpace: "nowrap",
            }}
          >
            {isSaved ? "SAVED FOR LATER ✓" : "SAVE FOR LATER 🔖"}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};


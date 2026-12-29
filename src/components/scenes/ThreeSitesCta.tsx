import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";

const WEBSITES = [
  { num: "1.", url: "quickdraw.withgoogle.com", tag: "AI DOODLE", color: "#FDE047", delay: 2 },
  { num: "2.", url: "patatap.com", tag: "SYNTH KEYS", color: "#F472B6", delay: 9 },
  { num: "3.", url: "neal.fun/password-game", tag: "CHAOS RULES", color: "#EF4444", delay: 16 },
] as const;

export const ThreeSitesCta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Pulsing comment prompt ("Which one are you trying first?")
  const commentSpring = spring({
    frame: Math.max(0, frame - 22),
    fps,
    config: { damping: 12, stiffness: 230 },
  });
  const commentPulse =
    frame >= 36
      ? 1 + 0.025 * Math.sin(((frame - 36) / fps) * Math.PI * 3)
      : 1;

  // Bookmark click right on "Save this for later" (local frame 58 = ~25.95s)
  const saveDelay = 48;
  const saveSpring = spring({
    frame: Math.max(0, frame - saveDelay),
    fps,
    config: { damping: 12, stiffness: 240 },
  });
  const isSaved = frame >= 66;
  const pressScale =
    frame < 62
      ? 1
      : frame < 67
        ? interpolate(frame, [62, 67], [1, 0.91], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : interpolate(frame, [67, 74], [0.91, 1.03], {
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
        className="pointer-events-none absolute left-1/2 top-1/3 h-[840px] w-[840px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(253, 224, 71, 0.16) 0%, rgba(244, 114, 182, 0.08) 45%, transparent 72%)",
        }}
      />

      <div
        className="absolute inset-x-0 flex flex-col items-center gap-6 px-12"
        style={{ top: 155 }}
      >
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
              config: { damping: 14, stiffness: 240 },
            });
            return (
              <div
                key={site.url}
                className="flex items-center justify-between gap-3 rounded-2xl px-6 py-5"
                style={{
                  backgroundColor: "#050810",
                  border: `2px solid ${site.color}77`,
                  scale: interpolate(pop, [0, 1], [0.86, 1]),
                  opacity: interpolate(local, [0, 3], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                <div className="flex items-center gap-3.5 overflow-hidden">
                  <span
                    style={{
                      fontFamily: MONO_FONT,
                      fontWeight: 800,
                      fontSize: 26,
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
                      fontSize: 26,
                      color: "#FFFFFF",
                    }}
                  >
                    {site.url}
                  </span>
                </div>
                <span
                  className="shrink-0 rounded-lg px-3 py-1.5"
                  style={{
                    backgroundColor: `${site.color}22`,
                    fontFamily: MONO_FONT,
                    fontWeight: 800,
                    fontSize: 15,
                    color: site.color,
                  }}
                >
                  {site.tag}
                </span>
              </div>
            );
          })}
        </div>

        {/* Pulsing Comment Prompt */}
        <div
          className="rounded-3xl px-9 py-5 text-center"
          style={{
            backgroundColor: "rgba(56, 189, 248, 0.16)",
            border: "2px solid #38BDF8",
            boxShadow: "0 0 32px rgba(56, 189, 248, 0.3)",
            scale: interpolate(commentSpring, [0, 1], [0.68, 1]) * commentPulse,
          }}
        >
          <span
            style={{
              fontFamily: BODY_FONT,
              fontWeight: 800,
              fontSize: 32,
              color: "#FFFFFF",
            }}
          >
            💬 Which one are you trying first?
          </span>
        </div>

        {/* Animated SAVE FOR LATER 🔖 Bookmark Click */}
        <div
          className="flex items-center justify-center rounded-full px-12 py-5"
          style={{
            backgroundColor: isSaved ? "#00FF9D" : "#FFE047",
            border: "4px solid #FFFFFF",
            boxShadow: isSaved
              ? "0 0 38px rgba(0, 255, 157, 0.6)"
              : "0 0 30px rgba(255, 224, 71, 0.5)",
            scale: interpolate(saveSpring, [0, 1], [0.65, 1]) * pressScale,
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


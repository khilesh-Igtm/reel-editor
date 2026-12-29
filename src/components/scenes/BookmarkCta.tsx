import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";

const SITE_SUMMARY = [
  { num: "1.", url: "radio.garden", tag: "LIVE RADIO", color: "#00FF9D", delay: 4 },
  { num: "2.", url: "window-swap.com", tag: "WINDOW VIEWS", color: "#FBBF24", delay: 14 },
  { num: "3.", url: "ifixit.com", tag: "DIY REPAIRS", color: "#38BDF8", delay: 24 },
] as const;

export const BookmarkCta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Animated bookmark click at frames 38..48
  const btnDelay = 30;
  const btnSpring = spring({
    frame: Math.max(0, frame - btnDelay),
    fps,
    config: { damping: 12, stiffness: 240 },
  });
  const isSaved = frame >= 46;
  const pressScale =
    frame < 42
      ? 1
      : frame < 47
        ? interpolate(frame, [42, 47], [1, 0.91], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : interpolate(frame, [47, 56], [0.91, 1.03], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

  // Pulsing comment prompt ("and tell me, have you...") around frame 60
  const commentDelay = 58;
  const commentLocal = Math.max(0, frame - commentDelay);
  const commentSpring = spring({
    frame: commentLocal,
    fps,
    config: { damping: 11, stiffness: 230 },
  });
  const commentPulse =
    frame >= commentDelay + 14
      ? 1 + 0.025 * Math.sin(((frame - commentDelay - 14) / fps) * Math.PI * 3)
      : 1;

  return (
    <AbsoluteFill
      className="overflow-hidden"
      style={{
        backgroundColor: "#090D16",
      }}
    >
      {/* Subtle Radial Spotlight Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[860px] w-[860px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 224, 71, 0.14) 0%, rgba(0, 216, 255, 0.08) 42%, transparent 72%)",
        }}
      />

      <div
        className="absolute inset-x-0 flex flex-col items-center gap-6 px-12"
        style={{ top: 155 }}
      >
        {/* Summary Pills Card */}
        <div
          className="flex w-full flex-col gap-4 rounded-3xl p-8"
          style={{
            maxWidth: 920,
            backgroundColor: "rgba(15, 23, 42, 0.9)",
            border: "2px solid rgba(148, 163, 184, 0.28)",
            boxShadow: "0 24px 56px rgba(0, 0, 0, 0.72)",
          }}
        >
          {SITE_SUMMARY.map((site) => {
            const local = Math.max(0, frame - site.delay);
            const pop = spring({
              frame: local,
              fps,
              config: { damping: 14, stiffness: 230 },
            });
            return (
              <div
                key={site.url}
                className="flex items-center justify-between rounded-2xl px-7 py-5"
                style={{
                  backgroundColor: "#050810",
                  border: `2px solid ${site.color}66`,
                  scale: interpolate(pop, [0, 1], [0.85, 1]),
                  opacity: interpolate(local, [0, 4], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                <div className="flex items-center gap-4">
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
                    style={{
                      fontFamily: MONO_FONT,
                      fontWeight: 700,
                      fontSize: 32,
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

        {/* Animated SAVE FOR LATER 🔖 Bookmark Click */}
        <div
          className="flex items-center justify-center rounded-full px-12 py-5"
          style={{
            backgroundColor: isSaved ? "#00FF9D" : "#FFE047",
            border: "4px solid #FFFFFF",
            boxShadow: isSaved
              ? "0 0 36px rgba(0, 255, 157, 0.6)"
              : "0 0 30px rgba(255, 224, 71, 0.5)",
            scale: interpolate(btnSpring, [0, 1], [0.65, 1]) * pressScale,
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
            {isSaved ? "SAVED TO BOOKMARKS ✓" : "SAVE FOR LATER 🔖"}
          </span>
        </div>

        {/* Pulsing Comment Prompt Bubble */}
        <div
          className="rounded-3xl px-9 py-5 text-center"
          style={{
            backgroundColor: "rgba(56, 189, 248, 0.16)",
            border: "2px solid #38BDF8",
            boxShadow: "0 0 32px rgba(56, 189, 248, 0.3)",
            scale: interpolate(commentSpring, [0, 1], [0.65, 1]) * commentPulse,
            opacity: interpolate(commentLocal, [0, 4], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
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
            💬 Have you tried any of these?
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};


import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";
import { CutoutElement } from "../CutoutElement";

export const DoomscrollAlert: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Animated continuous vertical feed scroll behind blur
  const feedScrollY = interpolate(frame, [0, 156], [0, -260], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Warning badge spring pop
  const badgeSpring = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.78 },
  });

  // Subtle alert border pulse (deterministic sine wave)
  const alertPulse = 0.72 + 0.28 * Math.sin((frame / fps) * Math.PI * 3.5);

  // "3 Brain Games 🧠" sticker pop-in synced to "try these three brain games" (~3.2s)
  const stickerDelay = 96;
  const stickerLocal = Math.max(0, frame - stickerDelay);
  const stickerSpring = spring({
    frame: stickerLocal,
    fps,
    config: { damping: 11, stiffness: 230, mass: 0.7 },
  });

  const mockPosts = [
    {
      handle: "@infinite.feed",
      gradient: "linear-gradient(135deg, #F58529 0%, #DD2A7B 55%, #8134AF 100%)",
      likes: "48.2K",
    },
    {
      handle: "@random.clips",
      gradient: "linear-gradient(135deg, #38BDF8 0%, #6366F1 55%, #A855F7 100%)",
      likes: "19.7K",
    },
    {
      handle: "@scroll.forever",
      gradient: "linear-gradient(135deg, #FB7185 0%, #F97316 100%)",
      likes: "92.1K",
    },
  ];

  return (
    <div
      className="absolute inset-x-0 flex flex-col items-center"
      style={{ top: 155, paddingLeft: 70, paddingRight: 70 }}
    >
      {/* Sleek Red/Amber Warning Badge */}
      <div
        className="mb-6 flex items-center gap-3 rounded-full px-8 py-4"
        style={{
          background: "linear-gradient(90deg, #DC2626 0%, #F59E0B 100%)",
          border: "5px solid #FFFFFF",
          boxShadow: `0 14px 32px rgba(220, 38, 38, ${0.32 * alertPulse})`,
          scale: interpolate(badgeSpring, [0, 1], [0.7, 1]),
          opacity: interpolate(Math.max(0, frame - 6), [0, 4], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <span style={{ fontSize: 32, lineHeight: 1 }}>⚠️</span>
        <span
          style={{
            fontFamily: DISPLAY_FONT,
            fontWeight: 900,
            fontSize: 30,
            letterSpacing: "0.06em",
            color: "#FFFFFF",
          }}
        >
          STOP DOOMSCROLLING
        </span>
      </div>

      {/* Stylized Instagram-style Feed Blur Mockup */}
      <CutoutElement
        className="w-full"
        style={{ maxWidth: 880 }}
        entranceDirection="bottom"
        borderRadius={36}
      >
        <div
          className="relative overflow-hidden"
          style={{
            height: 760,
            backgroundColor: "#FAFAFA",
          }}
        >
          {/* App Top Bar */}
          <div
            className="relative z-10 flex items-center justify-between border-b px-8 py-5"
            style={{
              backgroundColor: "#FFFFFF",
              borderColor: "#E4E4E7",
            }}
          >
            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 32,
                letterSpacing: "-0.03em",
                color: "#18181B",
              }}
            >
              SocialFeed
            </span>
            <div className="flex items-center gap-4">
              <span
                className="rounded-full px-4 py-1.5"
                style={{
                  backgroundColor: "#FEF2F2",
                  color: "#DC2626",
                  fontFamily: MONO_FONT,
                  fontWeight: 700,
                  fontSize: 20,
                }}
              >
                2h 47m wasted
              </span>
            </div>
          </div>

          {/* Blurred Scrolling Feed */}
          <div
            className="flex flex-col gap-6 px-8 pt-6"
            style={{
              translate: `0px ${feedScrollY}px`,
              filter: "blur(5px)",
              opacity: 0.72,
            }}
          >
            {mockPosts.map((post, idx) => (
              <div
                key={idx}
                className="overflow-hidden rounded-3xl border bg-white"
                style={{ borderColor: "#E4E4E7" }}
              >
                <div className="flex items-center gap-3 px-5 py-3.5">
                  <div
                    className="h-10 w-10 rounded-full"
                    style={{ background: post.gradient }}
                  />
                  <span
                    style={{
                      fontFamily: BODY_FONT,
                      fontWeight: 700,
                      fontSize: 22,
                      color: "#27272A",
                    }}
                  >
                    {post.handle}
                  </span>
                </div>
                <div
                  className="h-64 w-full"
                  style={{ background: post.gradient }}
                />
                <div className="flex items-center justify-between px-5 py-3.5">
                  <span
                    style={{
                      fontFamily: BODY_FONT,
                      fontWeight: 700,
                      fontSize: 20,
                      color: "#52525B",
                    }}
                  >
                    ❤️ {post.likes}   💬 412   ✈️
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Frosted Glass Screen-Time Lock Overlay */}
          <div
            className="absolute inset-0 z-20 flex flex-col items-center justify-center px-10 text-center"
            style={{
              backgroundColor: "rgba(24, 24, 27, 0.42)",
              backdropFilter: "blur(3px)",
            }}
          >
            <div
              className="rounded-3xl px-9 py-7"
              style={{
                backgroundColor: "rgba(255, 253, 248, 0.96)",
                border: "4px solid #18181B",
                boxShadow: "0 16px 36px rgba(0, 0, 0, 0.28)",
              }}
            >
              <div
                className="mb-2 uppercase"
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 700,
                  fontSize: 20,
                  letterSpacing: "0.08em",
                  color: "#DC2626",
                }}
              >
                Time Limit Reached
              </div>
              <div
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontWeight: 900,
                  fontSize: 44,
                  lineHeight: 1.12,
                  color: "#18181B",
                }}
              >
                Try These Instead ↓
              </div>
            </div>
          </div>

          {/* Spring Pop-In Sticker: "3 Brain Games 🧠" */}
          <div
            className="absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3 rounded-full px-8 py-4"
            style={{
              backgroundColor: "#FFE047",
              border: "6px solid #FFFFFF",
              boxShadow: "0 18px 36px rgba(0, 0, 0, 0.28)",
              scale: interpolate(stickerSpring, [0, 1], [0.45, 1]),
              opacity: interpolate(stickerLocal, [0, 3], [0, 1], {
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
                fontSize: 38,
                color: "#18181B",
                whiteSpace: "nowrap",
              }}
            >
              3 Brain Games 🧠
            </span>
          </div>
        </div>
      </CutoutElement>
    </div>
  );
};


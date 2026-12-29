import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";

const FEED_CARDS = [
  { handle: "@doom.scroll", bg: "linear-gradient(135deg, #F59E0B, #EC4899)" },
  { handle: "@endless.reels", bg: "linear-gradient(135deg, #6366F1, #06B6D4)" },
  { handle: "@same.clips", bg: "linear-gradient(135deg, #EF4444, #8B5CF6)" },
] as const;

export const BoredHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Blurred vertical social cards scroll continuously then dim out
  const scrollY = interpolate(frame, [0, 50], [0, -180], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bgDim = interpolate(frame, [30, 50], [0.75, 0.22], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Phone/feed mockup swipes away left at frames 36..52 (right before "try these three websites")
  const swipeX = interpolate(frame, [36, 54], [0, -1100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  const swipeRot = interpolate(frame, [36, 54], [0, -12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Kinetic title slams in on "try these three websites instead" (frame 40)
  const titleDelay = 38;
  const titleLocal = Math.max(0, frame - titleDelay);
  const titleSpring = spring({
    frame: titleLocal,
    fps,
    config: { damping: 12, stiffness: 230, mass: 0.78 },
  });

  return (
    <AbsoluteFill
      className="overflow-hidden"
      style={{
        background: "linear-gradient(155deg, #0F0A1F 0%, #261036 65%, #3B124F 100%)",
      }}
    >
      {/* Blurred Social Scroll Cards Sliding By */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 flex flex-col items-center gap-6 px-20"
        style={{
          top: 120,
          translate: `0px ${scrollY}px`,
          filter: "blur(7px)",
          opacity: bgDim,
        }}
      >
        {FEED_CARDS.map((card) => (
          <div
            key={card.handle}
            className="w-full overflow-hidden rounded-3xl p-6"
            style={{
              maxWidth: 760,
              backgroundColor: "rgba(15, 23, 42, 0.78)",
              border: "1px solid rgba(255, 255, 255, 0.16)",
            }}
          >
            <div className="mb-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full" style={{ background: card.bg }} />
              <span style={{ fontFamily: BODY_FONT, fontWeight: 700, fontSize: 22, color: "#E2E8F0" }}>
                {card.handle}
              </span>
            </div>
            <div className="h-56 w-full rounded-2xl" style={{ background: card.bg }} />
          </div>
        ))}
      </div>

      {/* Interactive Phone/Feed Mockup: "BORED OF SCROLLING? 😴" */}
      <div
        className="absolute inset-x-0 flex justify-center px-14"
        style={{
          top: 210,
          translate: `${swipeX}px 0px`,
          rotate: `${swipeRot}deg`,
        }}
      >
        <div
          className="flex w-full flex-col gap-5 rounded-[42px] p-8"
          style={{
            maxWidth: 700,
            backgroundColor: "rgba(15, 10, 31, 0.92)",
            border: "4px solid rgba(244, 114, 182, 0.65)",
            boxShadow: "0 0 46px rgba(236, 72, 153, 0.35), 0 28px 60px rgba(0, 0, 0, 0.75)",
          }}
        >
          <div className="flex items-center justify-between border-b pb-4" style={{ borderColor: "rgba(255,255,255,0.14)" }}>
            <span style={{ fontFamily: DISPLAY_FONT, fontWeight: 900, fontSize: 30, color: "#FFFFFF" }}>
              SocialFeed
            </span>
            <span
              className="rounded-full px-4 py-1.5"
              style={{
                backgroundColor: "rgba(239, 68, 68, 0.2)",
                color: "#FCA5A5",
                fontFamily: MONO_FONT,
                fontWeight: 700,
                fontSize: 18,
              }}
            >
              2h 14m TODAY
            </span>
          </div>

          <div
            className="flex h-80 flex-col items-center justify-center rounded-3xl px-8 text-center"
            style={{
              background: "linear-gradient(135deg, rgba(236, 72, 153, 0.25), rgba(99, 102, 241, 0.25))",
              border: "2px dashed rgba(255, 255, 255, 0.3)",
            }}
          >
            <span style={{ fontSize: 64 }}>😴</span>
            <h2
              className="m-0 mt-3"
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 48,
                lineHeight: 1.08,
                color: "#FFFFFF",
              }}
            >
              BORED OF SCROLLING?
            </h2>
          </div>

          <div className="flex justify-center">
            <span
              style={{
                fontFamily: MONO_FONT,
                fontWeight: 700,
                fontSize: 20,
                color: "#F472B6",
              }}
            >
              SWIPING AWAY ➔
            </span>
          </div>
        </div>
      </div>

      {/* Foreground Kinetic Title: "TRY THESE 3 WEBSITES INSTEAD 🚀" */}
      <div
        className="absolute inset-x-0 flex flex-col items-center px-10 text-center"
        style={{ top: 320 }}
      >
        <div
          className="w-full rounded-3xl px-9 py-12"
          style={{
            maxWidth: 920,
            backgroundColor: "rgba(15, 10, 31, 0.92)",
            border: "3px solid #00FF9D",
            boxShadow: "0 0 54px rgba(0, 255, 157, 0.35), 0 28px 60px rgba(0, 0, 0, 0.8)",
            scale: interpolate(titleSpring, [0, 1], [0.76, 1]),
            opacity: interpolate(titleLocal, [0, 4], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <span
            className="mb-5 inline-block rounded-full px-6 py-2"
            style={{
              backgroundColor: "rgba(0, 255, 157, 0.16)",
              border: "1.5px solid #00FF9D",
              fontFamily: MONO_FONT,
              fontWeight: 800,
              fontSize: 21,
              letterSpacing: "0.1em",
              color: "#00FF9D",
            }}
          >
            INSTEAD OF DOOMSCROLLING
          </span>
          <h1
            className="m-0"
            style={{
              fontFamily: DISPLAY_FONT,
              fontWeight: 900,
              fontSize: 72,
              lineHeight: 1.04,
              letterSpacing: "-0.03em",
              color: "#FFFFFF",
            }}
          >
            TRY THESE <span style={{ color: "#FFE047" }}>3 WEBSITES</span> INSTEAD 🚀
          </h1>
        </div>
      </div>
    </AbsoluteFill>
  );
};


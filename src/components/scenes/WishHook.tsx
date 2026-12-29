import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";

const PREVIEW_CARDS = [
  {
    url: "radio.garden",
    tag: "LIVE GLOBAL RADIO",
    color: "#00FF9D",
    delay: 4,
    startX: -140,
    top: 390,
  },
  {
    url: "window-swap.com",
    tag: "WORLD WINDOW VIEWS",
    color: "#FBBF24",
    delay: 16,
    startX: 160,
    top: 560,
  },
  {
    url: "ifixit.com",
    tag: "DIY REPAIR GUIDES",
    color: "#38BDF8",
    delay: 28,
    startX: -120,
    top: 730,
  },
] as const;

export const WishHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const gridOffset = (frame * 5) % 80;
  const badgeSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 220 },
  });

  // Kinetic title locks in around frame 44 ("wish you knew earlier")
  const titleDelay = 42;
  const titleLocal = Math.max(0, frame - titleDelay);
  const titleSpring = spring({
    frame: titleLocal,
    fps,
    config: { damping: 12, stiffness: 230, mass: 0.76 },
  });

  // Montage cards zoom past across frames 4..56 then softly recede behind title
  const montageFade = interpolate(frame, [42, 62], [1, 0.28], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      className="overflow-hidden"
      style={{
        background: "linear-gradient(155deg, #0B0F19 0%, #1E1B4B 62%, #312E81 100%)",
      }}
    >
      {/* Animated Indigo-Violet Mesh Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-[520px] w-[520px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(139, 92, 246, 0.38) 0%, transparent 70%)",
          translate: `${Math.sin(frame / 18) * 30}px ${Math.cos(frame / 20) * 24}px`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-52 h-[540px] w-[540px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(56, 189, 248, 0.28) 0%, transparent 70%)",
          translate: `${-Math.cos(frame / 16) * 28}px ${Math.sin(frame / 18) * 24}px`,
        }}
      />

      {/* Moving Perspective Grid Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[920px]"
        style={{
          perspective: "520px",
          opacity: 0.48,
        }}
      >
        <div
          style={{
            width: "160%",
            height: "160%",
            marginLeft: "-30%",
            transform: "rotateX(62deg)",
            transformOrigin: "bottom center",
            backgroundImage:
              "linear-gradient(to right, rgba(129, 140, 248, 0.35) 2px, transparent 2px), linear-gradient(to bottom, rgba(129, 140, 248, 0.35) 2px, transparent 2px)",
            backgroundSize: "80px 80px",
            backgroundPosition: `0px ${gridOffset}px`,
          }}
        />
      </div>

      {/* Fast 1.5s Montage: Floating Blurred Browser Preview Cards */}
      <div style={{ opacity: montageFade }}>
        {PREVIEW_CARDS.map((card) => {
          const local = Math.max(0, frame - card.delay);
          const zoom = interpolate(local, [0, 26], [0.76, 1.06], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const slideX = interpolate(local, [0, 20], [card.startX, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const cardOpacity = interpolate(local, [0, 4], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          return (
            <div
              key={card.url}
              className="absolute inset-x-0 mx-auto flex items-center justify-between rounded-2xl px-7 py-5"
              style={{
                top: card.top,
                maxWidth: 820,
                backgroundColor: "rgba(15, 23, 42, 0.85)",
                border: `2px solid ${card.color}77`,
                boxShadow: `0 0 36px ${card.color}28`,
                filter: frame >= 44 ? "blur(3px)" : "blur(0.5px)",
                scale: zoom,
                translate: `${slideX}px 0px`,
                opacity: cardOpacity,
              }}
            >
              <div className="flex items-center gap-4">
                <span className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: card.color }} />
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 700,
                    fontSize: 30,
                    color: "#FFFFFF",
                  }}
                >
                  {card.url}
                </span>
              </div>
              <span
                className="rounded-lg px-3.5 py-1.5"
                style={{
                  backgroundColor: `${card.color}22`,
                  fontFamily: MONO_FONT,
                  fontWeight: 800,
                  fontSize: 17,
                  color: card.color,
                }}
              >
                {card.tag}
              </span>
            </div>
          );
        })}
      </div>

      {/* Foreground Hook Badge & Kinetic Title */}
      <div
        className="absolute inset-x-0 flex flex-col items-center px-10 text-center"
        style={{ top: 155 }}
      >
        <div
          className="mb-8 rounded-full px-8 py-3.5"
          style={{
            backgroundColor: "rgba(255, 224, 71, 0.16)",
            border: "2px solid #FFE047",
            boxShadow: "0 0 28px rgba(255, 224, 71, 0.35)",
            scale: interpolate(badgeSpring, [0, 1], [0.8, 1]),
          }}
        >
          <span
            style={{
              fontFamily: MONO_FONT,
              fontWeight: 800,
              fontSize: 23,
              letterSpacing: "0.08em",
              color: "#FFE047",
            }}
          >
            3 WEBSITES WORTH BOOKMARKING
          </span>
        </div>

        <div
          className="mt-28 rounded-3xl px-10 py-11"
          style={{
            maxWidth: 920,
            backgroundColor: "rgba(11, 15, 25, 0.86)",
            border: "2px solid rgba(165, 180, 252, 0.45)",
            boxShadow: "0 0 56px rgba(99, 102, 241, 0.4), 0 24px 50px rgba(0,0,0,0.65)",
            scale: interpolate(titleSpring, [0, 1], [0.78, 1]),
            opacity: interpolate(titleLocal, [0, 5], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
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
            WISH YOU KNEW{" "}
            <span style={{ color: "#FFE047" }}>EARLIER</span> 🤯
          </h1>
          <p
            className="m-0 mt-4"
            style={{
              fontFamily: BODY_FONT,
              fontWeight: 600,
              fontSize: 29,
              color: "#C7D2FE",
            }}
          >
            Three tabs you’ll keep pinned forever.
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
};


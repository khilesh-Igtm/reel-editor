import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";
import { Part2BrollFrame } from "./Part2BrollFrame";

const HOOK_PREVIEW_CARDS = [
  {
    num: "01",
    domain: "oneforma.com",
    tag: "AI TASKS",
    accent: "#0284C7",
    delay: 0,
    left: 64,
    top: 720,
    rot: "-4deg",
  },
  {
    num: "02",
    domain: "pond5.com",
    tag: "ROYALTIES",
    accent: "#15803D",
    delay: 7,
    left: 368,
    top: 790,
    rot: "2.5deg",
  },
  {
    num: "03",
    domain: "gengo.com",
    tag: "TRANSLATE",
    accent: "#8B1E24",
    delay: 14,
    left: 672,
    top: 728,
    rot: "-3deg",
  },
] as const;

const FLOATING_CURRENCIES = [
  { text: "$", left: 82, top: 170, size: 42, color: "#15803D", phase: 0.2, rot: "-12deg" },
  { text: "💸", left: 890, top: 165, size: 44, color: "#18181B", phase: 1.4, rot: "10deg" },
  { text: "+EARN", left: 810, top: 615, size: 22, color: "#8B1E24", phase: 2.3, rot: "5deg" },
  { text: "$$$", left: 76, top: 625, size: 28, color: "#15803D", phase: 3.1, rot: "-7deg" },
] as const;

/**
 * Scene 1 (0.0s - 3.6s): Scroll-stopping Hook with floating currency badges,
 * staggered preview mini-browser cards, fast glow sweep, and yellow/red highlight pill.
 */
export const Part2HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Frame 0 starts at opacity 1 with punchy spring scale settle
  const heroSpring = spring({
    frame,
    fps,
    config: { damping: 13, stiffness: 240, mass: 0.76 },
  });
  const heroScale = interpolate(heroSpring, [0, 1], [1.06, 1]);

  // Fast glow / light sweep synced to whoosh at 0.0s
  const sweepX = interpolate(frame, [2, 26], [-320, 1180], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const highlightPop = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 12, stiffness: 250, mass: 0.72 },
  });

  return (
    <AbsoluteFill className="overflow-hidden">
      {/* Floating Animated Currency & Earnings Badges */}
      {FLOATING_CURRENCIES.map((item) => {
        const floatY = Math.sin((frame / fps) * 2.4 + item.phase) * 12;
        const floatX = Math.cos((frame / fps) * 1.8 + item.phase) * 6;
        return (
          <div
            key={item.text + item.left}
            className="pointer-events-none absolute rounded-xl px-4 py-2"
            style={{
              left: item.left,
              top: item.top,
              backgroundColor: "#FFFFFF",
              border: "2px solid #18181B",
              boxShadow: "4px 4px 0px #18181B",
              rotate: item.rot,
              translate: `${floatX}px ${floatY}px`,
              opacity: 0.92,
            }}
          >
            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: item.size,
                color: item.color,
                lineHeight: 1,
              }}
            >
              {item.text}
            </span>
          </div>
        );
      })}

      {/* Main Bold Hook Headline Card (opacity 1 at Frame 0) */}
      <div
        className="absolute inset-x-0 flex flex-col items-center gap-5 px-10 text-center"
        style={{
          top: 235,
          scale: heroScale,
          opacity: 1,
        }}
      >
        <div
          className="rounded-xl px-6 py-2"
          style={{
            backgroundColor: "#8B1E24",
            border: "2px solid #18181B",
            boxShadow: "4px 4px 0px #18181B",
          }}
        >
          <span
            style={{
              fontFamily: MONO_FONT,
              fontWeight: 800,
              fontSize: 20,
              letterSpacing: "0.08em",
              color: "#FFFFFF",
            }}
          >
            PART 2 // HIDDEN SIDE-INCOME SITES
          </span>
        </div>

        <div
          className="relative w-full overflow-hidden rounded-3xl px-8 py-8"
          style={{
            backgroundColor: "#FFFFFF",
            border: "2.5px solid #18181B",
            boxShadow: "8px 8px 0px #18181B, 0 22px 46px rgba(24, 24, 27, 0.14)",
          }}
        >
          {/* Fast light glow sweep */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0"
            style={{
              left: sweepX,
              width: 220,
              background:
                "linear-gradient(90deg, transparent, rgba(255, 224, 71, 0.45), transparent)",
              transform: "skewX(-18deg)",
            }}
          />

          <h1
            className="relative m-0 flex flex-col items-center gap-4"
            style={{
              fontFamily: DISPLAY_FONT,
              fontWeight: 900,
              fontSize: 64,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              color: "#18181B",
            }}
          >
            <span>3 MONEY-MAKING WEBSITES</span>
            <span
              className="inline-block rounded-2xl px-7 py-2.5"
              style={{
                backgroundColor: "#FFE047",
                color: "#8B1E24",
                border: "2.5px solid #8B1E24",
                boxShadow: "5px 5px 0px #8B1E24",
                scale: interpolate(highlightPop, [0, 1], [0.95, 1]),
              }}
            >
              NOBODY TALKS ABOUT
            </span>
          </h1>
        </div>
      </div>

      {/* Staggered Floating Blurred Website Preview Cards Below Hook */}
      {HOOK_PREVIEW_CARDS.map((card, index) => {
        const local = Math.max(0, frame - card.delay);
        const pop = spring({
          frame: local,
          fps,
          config: { damping: 14, stiffness: 220, mass: 0.78 },
        });
        const floatY = Math.sin((frame / fps) * 2.1 + index * 1.4) * 8;

        return (
          <div
            key={card.domain}
            className="absolute flex flex-col gap-2.5 rounded-2xl p-4"
            style={{
              left: card.left,
              top: card.top,
              width: 342,
              backgroundColor: "rgba(255, 255, 255, 0.94)",
              border: "2px solid #18181B",
              boxShadow: "5px 5px 0px #18181B",
              rotate: card.rot,
              scale: interpolate(pop, [0, 1], [0.9, 1]),
              translate: `0px ${interpolate(pop, [0, 1], [24, 0]) + floatY}px`,
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </div>
              <span
                className="rounded px-2 py-0.5"
                style={{
                  backgroundColor: card.accent,
                  fontFamily: MONO_FONT,
                  fontWeight: 800,
                  fontSize: 12,
                  color: "#FFFFFF",
                }}
              >
                {card.tag}
              </span>
            </div>

            {/* Subtle blurred wireframe site skeleton preview */}
            <div
              className="flex flex-col gap-2 rounded-xl p-3"
              style={{
                backgroundColor: "#F4F4F2",
                border: "1.5px solid rgba(24, 24, 27, 0.16)",
                filter: "blur(0.4px)",
              }}
            >
              <div
                className="h-3 w-3/4 rounded"
                style={{ backgroundColor: "rgba(24, 24, 27, 0.22)" }}
              />
              <div
                className="h-2.5 w-1/2 rounded"
                style={{ backgroundColor: "rgba(139, 30, 36, 0.28)" }}
              />
            </div>

            <span
              style={{
                fontFamily: MONO_FONT,
                fontWeight: 800,
                fontSize: 17,
                color: "#18181B",
              }}
            >
              {card.num} • {card.domain}
            </span>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const FloatingChip: React.FC<{
  text: string;
  bg: string;
  color: string;
  delayFrames: number;
  style: React.CSSProperties;
}> = ({ text, bg, color, delayFrames, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const local = Math.max(0, frame - delayFrames);
  const pop = spring({
    frame: local,
    fps,
    config: { damping: 12, stiffness: 260, mass: 0.72 },
  });
  const floatY = Math.sin((frame / fps) * 2.5 + delayFrames * 0.2) * 5;

  return (
    <div
      className="absolute z-30 rounded-2xl px-5 py-2.5"
      style={{
        backgroundColor: bg,
        border: "2px solid #18181B",
        boxShadow: "4px 4px 0px #18181B",
        scale: interpolate(pop, [0, 1], [0.7, 1]),
        opacity: interpolate(local, [0, 4], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        translate: `0px ${interpolate(pop, [0, 1], [18, 0]) + floatY}px`,
        ...style,
      }}
    >
      <span
        style={{
          fontFamily: BODY_FONT,
          fontWeight: 900,
          fontSize: 25,
          color,
        }}
      >
        {text}
      </span>
    </div>
  );
};

/**
 * Scene 2 (3.60s - 10.52s): 1. OneForma inside animated browser frame + synced AI/Voice chips.
 */
export const Part2OneFormaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const total = Math.max(durationInFrames - 1, 1);

  const scale = interpolate(frame, [0, total], [1.03, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(frame, [0, total], [6, -12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Synced to voiceover: "AI training tasks" (~6.00s -> local 2.40s -> f72), "recording your voice" (~7.24s -> local 3.64s -> f109)
  const aiTaskDelay = Math.round(2.1 * fps);
  const voiceDelay = Math.round(3.64 * fps);

  return (
    <AbsoluteFill>
      <div
        className="absolute inset-x-0 flex justify-center px-13"
        style={{ top: 280 }}
      >
        <div className="relative w-full">
          <Part2BrollFrame
            rankLabel="1. OneForma"
            domain="oneforma.com"
            accentColor="#0284C7"
            screenshotPaths={[
              "money-websites-part2/screenshots/oneforma.png",
              "money-webites/screenshots/oneforma.png",
            ]}
            imageScale={scale}
            imageTranslateY={translateY}
            perspectiveTiltDeg={-1.2}
          />

          <FloatingChip
            text="AI Data Tasks 🤖"
            bg="#FFE047"
            color="#18181B"
            delayFrames={aiTaskDelay}
            style={{ bottom: -32, left: 16, rotate: "-3deg" }}
          />

          <FloatingChip
            text="Voice Recording 🎙️"
            bg="#0284C7"
            color="#FFFFFF"
            delayFrames={voiceDelay}
            style={{ bottom: -40, right: 16, rotate: "2.5deg" }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 3 (10.52s - 18.92s): 2. Pond5 with horizontal pan, Videos/Music/Royalties chips,
 * and micro zoom-punch when "earn royalties" hits (~15.34s global).
 */
export const Part2Pond5Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const total = Math.max(durationInFrames - 1, 1);

  // "earn royalties" starts at 15.34s -> local 4.82s
  const royaltyFrame = Math.round(4.82 * fps);
  const zoomPunch = interpolate(
    frame,
    [royaltyFrame - 2, royaltyFrame + 5, royaltyFrame + 16],
    [1.0, 1.05, 1.0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const panX = interpolate(frame, [0, total], [18, -18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Spoken timestamps: "videos" 12.86s (+2.34s), "music" 13.68s (+3.16s), "earn royalties" 15.34s (+4.82s)
  const videosDelay = Math.round(2.1 * fps);
  const musicDelay = Math.round(3.1 * fps);
  const royaltiesDelay = Math.round(4.82 * fps);

  return (
    <AbsoluteFill>
      <div
        className="absolute inset-x-0 flex justify-center px-13"
        style={{ top: 280 }}
      >
        <div className="relative w-full">
          <Part2BrollFrame
            rankLabel="2. Pond5"
            domain="pond5.com"
            accentColor="#15803D"
            screenshotPaths={[
              "money-websites-part2/screenshots/pond5.png",
              "money-webites/screenshots/pond5.png",
            ]}
            imageScale={1.05 * zoomPunch}
            imageTranslateX={panX}
            perspectiveTiltDeg={1.2}
          />

          <FloatingChip
            text="Videos 🎥"
            bg="#FFFFFF"
            color="#18181B"
            delayFrames={videosDelay}
            style={{ bottom: -32, left: 12, rotate: "-3deg" }}
          />

          <FloatingChip
            text="Music 🎵"
            bg="#FFE047"
            color="#18181B"
            delayFrames={musicDelay}
            style={{ bottom: -46, left: 268, rotate: "2deg" }}
          />

          <FloatingChip
            text="Royalties 💸"
            bg="#15803D"
            color="#FFFFFF"
            delayFrames={royaltiesDelay}
            style={{ bottom: -32, right: 12, rotate: "-2.5deg" }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 4 (18.92s - 26.32s): 3. Gengo inside animated browser frame + translation badge + Pass Test pill.
 */
export const Part2GengoScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const total = Math.max(durationInFrames - 1, 1);

  const scale = interpolate(frame, [0, total], [1.0, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // "more than one language?" (~20.5s -> +1.58s), "qualification test" (~22.44s -> +3.52s)
  const langDelay = Math.round(1.5 * fps);
  const testDelay = Math.round(3.52 * fps);

  return (
    <AbsoluteFill>
      <div
        className="absolute inset-x-0 flex justify-center px-13"
        style={{ top: 280 }}
      >
        <div className="relative w-full">
          <Part2BrollFrame
            rankLabel="3. Gengo"
            domain="gengo.com"
            accentColor="#8B1E24"
            screenshotPaths={[
              "money-websites-part2/screenshots/gengo.png",
              "money-webites/screenshots/gengo.png",
            ]}
            imageScale={scale}
            perspectiveTiltDeg={-1.0}
          />

          <FloatingChip
            text="EN ⇄ ES / HI / JP"
            bg="#FFE047"
            color="#18181B"
            delayFrames={langDelay}
            style={{ bottom: -36, left: 16, rotate: "-2.5deg" }}
          />

          <FloatingChip
            text="Pass Test ✓"
            bg="#8B1E24"
            color="#FFFFFF"
            delayFrames={testDelay}
            style={{ bottom: -34, right: 16, rotate: "2.5deg" }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const CTA_RECAP_CARDS = [
  {
    num: "1.",
    name: "OneForma",
    meta: "oneforma.com • AI Tasks",
    accent: "#0284C7",
    delay: 0,
  },
  {
    num: "2.",
    name: "Pond5",
    meta: "pond5.com • Stock Royalties",
    accent: "#15803D",
    delay: 6,
  },
  {
    num: "3.",
    name: "Gengo",
    meta: "gengo.com • Translation",
    accent: "#8B1E24",
    delay: 12,
  },
] as const;

/**
 * Scene 5 (26.32s - 29.546s): Stacked visual recap of the 3 website cards + bouncing FOLLOW FOR MORE pill.
 */
export const Part2CtaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ctaDelay = 16;
  const ctaLocal = Math.max(0, frame - ctaDelay);
  const bounceSpring = spring({
    frame: ctaLocal,
    fps,
    config: { damping: 10, stiffness: 245, mass: 0.74 },
  });
  const idlePulse = 1 + Math.sin((frame / fps) * 3.5) * 0.025;

  return (
    <AbsoluteFill>
      <div
        className="absolute inset-x-0 flex flex-col items-center gap-5 px-12"
        style={{ top: 235 }}
      >
        {/* Stacked Recap Cards */}
        <div className="flex w-full flex-col gap-4" style={{ maxWidth: 940 }}>
          {CTA_RECAP_CARDS.map((card) => {
            const local = Math.max(0, frame - card.delay);
            const pop = spring({
              frame: local,
              fps,
              config: { damping: 14, stiffness: 230, mass: 0.76 },
            });

            return (
              <div
                key={card.name}
                className="flex items-center justify-between gap-4 rounded-2xl px-7 py-5"
                style={{
                  backgroundColor: "#FFFFFF",
                  border: "2.5px solid #18181B",
                  boxShadow: "6px 6px 0px #18181B",
                  scale: interpolate(pop, [0, 1], [0.92, 1]),
                  translate: `0px ${interpolate(pop, [0, 1], [24, 0])}px`,
                  opacity: interpolate(local, [0, 5], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                <div className="flex items-center gap-4">
                  <span
                    style={{
                      fontFamily: DISPLAY_FONT,
                      fontWeight: 900,
                      fontSize: 38,
                      color: card.accent,
                    }}
                  >
                    {card.num}
                  </span>
                  <div className="flex flex-col">
                    <span
                      style={{
                        fontFamily: DISPLAY_FONT,
                        fontWeight: 900,
                        fontSize: 34,
                        color: "#18181B",
                        lineHeight: 1.05,
                      }}
                    >
                      {card.name}
                    </span>
                    <span
                      style={{
                        fontFamily: MONO_FONT,
                        fontWeight: 700,
                        fontSize: 17,
                        color: "#52525B",
                      }}
                    >
                      {card.meta}
                    </span>
                  </div>
                </div>

                <div
                  className="rounded-xl px-4 py-2"
                  style={{
                    backgroundColor: card.accent,
                    border: "1.5px solid #18181B",
                  }}
                >
                  <span
                    style={{
                      fontFamily: MONO_FONT,
                      fontWeight: 800,
                      fontSize: 15,
                      color: "#FFFFFF",
                    }}
                  >
                    TRY NOW ↗
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bouncing FOLLOW FOR MORE Pill Button */}
        <div
          className="mt-3 rounded-full px-12 py-5"
          style={{
            backgroundColor: "#8B1E24",
            border: "2.5px solid #18181B",
            boxShadow:
              "0 18px 36px rgba(139, 30, 36, 0.25), 6px 6px 0px #18181B",
            scale: interpolate(bounceSpring, [0, 1], [0.84, 1]) * idlePulse,
            opacity: interpolate(ctaLocal, [0, 5], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <span
            style={{
              fontFamily: DISPLAY_FONT,
              fontWeight: 900,
              fontSize: 48,
              letterSpacing: "-0.01em",
              color: "#FFFFFF",
            }}
          >
            FOLLOW FOR MORE ✨
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

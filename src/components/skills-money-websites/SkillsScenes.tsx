import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";
import { UnusualBrowserFrame } from "../unusual-money-websites/UnusualBrowserFrame";

const HOOK_PREVIEW_CARDS = [
  {
    num: "01",
    domain: "studypool.com",
    tag: "NOTES PAY",
    accent: "#0284C7",
    delay: 0,
    left: 54,
    top: 790,
    rot: "-4deg",
  },
  {
    num: "02",
    domain: "topcoder.com",
    tag: "CHALLENGES",
    accent: "#0F766E",
    delay: 6,
    left: 368,
    top: 865,
    rot: "2.5deg",
  },
  {
    num: "03",
    domain: "gumroad.com",
    tag: "PRODUCTS",
    accent: "#DB2777",
    delay: 12,
    left: 682,
    top: 795,
    rot: "-3deg",
  },
] as const;

const FLOATING_BADGES = [
  { text: "📄", left: 74, top: 185, size: 42, color: "#18181B", phase: 0.2, rot: "-12deg" },
  { text: "💵", left: 892, top: 180, size: 42, color: "#15803D", phase: 1.4, rot: "10deg" },
  { text: "$10/VIEW", left: 780, top: 675, size: 22, color: "#15803D", phase: 2.3, rot: "5deg" },
  { text: "📝 NOTES", left: 72, top: 680, size: 24, color: "#8B1E24", phase: 3.1, rot: "-7deg" },
] as const;

/**
 * Scene 1 (0.0s - 5.45s): Bold Hook with yellow/red "MAKE YOU MONEY" highlight pill,
 * floating document/dollar badges, and staggered preview mini-cards.
 */
export const SkillsHookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const heroSpring = spring({
    frame,
    fps,
    config: { damping: 13, stiffness: 240, mass: 0.76 },
  });
  const heroScale = interpolate(heroSpring, [0, 1], [1.05, 1]);

  // Highlight pop around "make you money?" (~2.25s -> frame 68, synced with pop SFX)
  const pillPop = spring({
    frame: Math.max(0, frame - 66),
    fps,
    config: { damping: 11, stiffness: 270, mass: 0.7 },
  });
  const pillScale =
    frame < 66 ? 1 : interpolate(pillPop, [0, 0.5, 1], [1, 1.07, 1]);

  const sweepX = interpolate(frame, [2, 26], [-320, 1180], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill className="overflow-hidden">
      {/* Soft Glow Backdrop Behind Hook */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 rounded-full"
        style={{
          top: 250,
          height: 540,
          background:
            "radial-gradient(ellipse at center, rgba(255, 224, 71, 0.28) 0%, rgba(139, 30, 36, 0.14) 50%, rgba(244, 244, 242, 0) 75%)",
          filter: "blur(28px)",
        }}
      />

      {FLOATING_BADGES.map((item) => {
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
              opacity: 0.94,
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

      {/* Main Hook Headline Card (opacity 1 at Frame 0) */}
      <div
        className="absolute inset-x-0 flex flex-col items-center gap-5 px-10 text-center"
        style={{
          top: 270,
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
            [3] SKILL-TO-INCOME WEBSITES
          </span>
        </div>

        <div
          className="relative w-full overflow-hidden rounded-3xl px-8 py-9"
          style={{
            backgroundColor: "#FFFFFF",
            border: "2.5px solid #18181B",
            boxShadow:
              "8px 8px 0px #18181B, 0 24px 48px rgba(24, 24, 27, 0.14)",
          }}
        >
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
              fontSize: 62,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#18181B",
            }}
          >
            <span>YOUR OLD NOTES COULD</span>
            <span
              className="inline-block rounded-2xl px-7 py-2.5"
              style={{
                backgroundColor: "#FFE047",
                color: "#8B1E24",
                border: "2.5px solid #8B1E24",
                boxShadow: "5px 5px 0px #8B1E24",
                scale: pillScale,
              }}
            >
              MAKE YOU MONEY!
            </span>
          </h1>
        </div>
      </div>

      {/* Staggered Blurred Website Preview Mini-Cards */}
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
              width: 344,
              backgroundColor: "rgba(255, 255, 255, 0.96)",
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
    config: { damping: 12, stiffness: 255, mass: 0.72 },
  });
  const floatY = Math.sin((frame / fps) * 2.4 + delayFrames * 0.18) * 5;

  return (
    <div
      className="absolute z-30 rounded-2xl px-7 py-3.5"
      style={{
        backgroundColor: bg,
        border: "2.5px solid #18181B",
        boxShadow: "5px 5px 0px #18181B",
        scale: interpolate(pop, [0, 1], [0.72, 1]),
        opacity: interpolate(local, [0, 4], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        translate: `0px ${interpolate(pop, [0, 1], [20, 0]) + floatY}px`,
        ...style,
      }}
    >
      <span
        style={{
          fontFamily: BODY_FONT,
          fontWeight: 900,
          fontSize: 30,
          color,
        }}
      >
        {text}
      </span>
    </div>
  );
};

/**
 * Scene 2 (5.45s - 11.40s): 1. Studypool inside animated browser frame + Study Notes & $10/view chips.
 */
export const SkillsStudypoolScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const total = Math.max(durationInFrames - 1, 1);

  const scale = interpolate(frame, [0, total], [1.03, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(frame, [0, total], [6, -12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Spoken cues: "study notes" 8.04s (+2.59s), "ten dollars" 9.56s (+4.11s)
  const notesDelay = Math.round(2.3 * fps);
  const viewPayDelay = Math.round(4.11 * fps);

  return (
    <AbsoluteFill>
      <div
        className="absolute inset-x-0 flex justify-center px-11"
        style={{ top: 320 }}
      >
        <div className="relative flex w-full justify-center">
          <UnusualBrowserFrame
            rankLabel="1. Studypool"
            domain="studypool.com"
            tagline="UPLOAD STUDY NOTES • EARN PER VIEW"
            accentColor="#0284C7"
            screenshotPaths={[
              "skills-money-websites/screenshots/studypool.png",
              "money-webites/screenshots/studypool.png",
            ]}
            imageScale={scale}
            imageTranslateY={translateY}
            perspectiveTiltDeg={-1.1}
          />

          <FloatingChip
            text="Study Notes 📝"
            bg="#FFE047"
            color="#18181B"
            delayFrames={notesDelay}
            style={{ bottom: -56, left: 14, rotate: "-2.5deg" }}
          />

          <FloatingChip
            text="Up to $10/view 💵"
            bg="#15803D"
            color="#FFFFFF"
            delayFrames={viewPayDelay}
            style={{ bottom: -62, right: 14, rotate: "2.5deg" }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 3 (11.40s - 17.30s): 2. Topcoder with whip-slide, smooth horizontal pan,
 * and Coding Challenges / Cash Prizes chips.
 */
export const SkillsTopcoderScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const total = Math.max(durationInFrames - 1, 1);

  // "cash prizes" at 16.24s global -> 4.84s local
  const prizeFrame = Math.round(4.84 * fps);
  const zoomPunch = interpolate(
    frame,
    [prizeFrame - 2, prizeFrame + 5, prizeFrame + 16],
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

  // Spoken: "coding" 13.54s (+2.14s), "cash prizes" 16.24s (+4.84s)
  const codingDelay = Math.round(2.1 * fps);
  const prizesDelay = Math.round(4.84 * fps);

  return (
    <AbsoluteFill>
      <div
        className="absolute inset-x-0 flex justify-center px-11"
        style={{ top: 320 }}
      >
        <div className="relative flex w-full justify-center">
          <UnusualBrowserFrame
            rankLabel="2. Topcoder"
            domain="topcoder.com"
            tagline="CODING & DESIGN CHALLENGES • PRIZES"
            accentColor="#0F766E"
            screenshotPaths={[
              "skills-money-websites/screenshots/topcoder.png",
              "money-webites/screenshots/topcoder.png",
            ]}
            imageScale={1.05 * zoomPunch}
            imageTranslateX={panX}
            perspectiveTiltDeg={1.1}
          />

          <FloatingChip
            text="Coding Challenges 💻"
            bg="#FFE047"
            color="#18181B"
            delayFrames={codingDelay}
            style={{ bottom: -56, left: 14, rotate: "-2.5deg" }}
          />

          <FloatingChip
            text="Cash Prizes 🏆"
            bg="#8B1E24"
            color="#FFFFFF"
            delayFrames={prizesDelay}
            style={{ bottom: -62, right: 14, rotate: "2.5deg" }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 4 (17.30s - 23.35s): 3. Gumroad inside animated browser frame + Ebooks & Digital Courses chips.
 */
export const SkillsGumroadScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const total = Math.max(durationInFrames - 1, 1);

  const scale = interpolate(frame, [0, total], [1.0, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Spoken: "ebook" 20.42s (+3.12s), "digital course" 21.04s (+3.74s)
  const ebooksDelay = Math.round(2.9 * fps);
  const coursesDelay = Math.round(3.8 * fps);

  return (
    <AbsoluteFill>
      <div
        className="absolute inset-x-0 flex justify-center px-11"
        style={{ top: 320 }}
      >
        <div className="relative flex w-full justify-center">
          <UnusualBrowserFrame
            rankLabel="3. Gumroad"
            domain="gumroad.com"
            tagline="SELL EBOOKS & COURSES • GLOBAL PAYOUTS"
            accentColor="#DB2777"
            screenshotPaths={[
              "skills-money-websites/screenshots/gumroad.png",
              "money-webites/screenshots/gumroad.png",
            ]}
            imageScale={scale}
            perspectiveTiltDeg={-1.0}
          />

          <FloatingChip
            text="Ebooks 📚"
            bg="#FFE047"
            color="#18181B"
            delayFrames={ebooksDelay}
            style={{ bottom: -56, left: 14, rotate: "-2.5deg" }}
          />

          <FloatingChip
            text="Digital Courses 🎓"
            bg="#DB2777"
            color="#FFFFFF"
            delayFrames={coursesDelay}
            style={{ bottom: -62, right: 14, rotate: "2.5deg" }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const CTA_RECAP_CARDS = [
  {
    num: "1.",
    name: "Studypool",
    meta: "studypool.com • Study Notes",
    accent: "#0284C7",
    delay: 0,
  },
  {
    num: "2.",
    name: "Topcoder",
    meta: "topcoder.com • Coding Contests",
    accent: "#0F766E",
    delay: 6,
  },
  {
    num: "3.",
    name: "Gumroad",
    meta: "gumroad.com • Digital Products",
    accent: "#DB2777",
    delay: 12,
  },
] as const;

/**
 * Scene 5 (23.35s - 26.176s): Stacked recap of all 3 website cards + animated bouncing FOLLOW FOR MORE pill.
 */
export const SkillsCtaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ctaDelay = 10;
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
        className="absolute inset-x-0 flex flex-col items-center gap-6 px-11"
        style={{ top: 290 }}
      >
        <div className="flex w-full flex-col gap-5" style={{ maxWidth: 960 }}>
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
                className="flex items-center justify-between gap-4 rounded-2xl px-7 py-6"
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
                <div className="flex items-center gap-5">
                  <span
                    style={{
                      fontFamily: DISPLAY_FONT,
                      fontWeight: 900,
                      fontSize: 42,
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
                        fontSize: 38,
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
                        fontSize: 18,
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
                      fontSize: 16,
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

        <div
          className="mt-4 rounded-full px-14 py-6"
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
              fontSize: 50,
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


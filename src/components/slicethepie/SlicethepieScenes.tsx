import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  EDITORIAL_SANS_FONT,
  EDITORIAL_SERIF_ITALIC_FONT,
} from "../../utils/editorialFonts";
import { MONO_FONT } from "../../utils/fonts";
import { resolvePart2StaticAsset } from "../money-websites-part2/Part2BrollFrame";

type HeadlineProps = {
  lead: string;
  accent: string;
  pillBg?: string;
  immediate?: boolean;
};

/**
 * Founder-Wise-inspired editorial headline pairing bold sans-serif with an
 * italic serif keyword wrapped inside a warm rounded highlight pill.
 */
const EditorialHeadline: React.FC<HeadlineProps> = ({
  lead,
  accent,
  pillBg = "#F6C945",
  immediate = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const s = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 225, mass: 0.78 },
  });

  const accentPop = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 12, stiffness: 255, mass: 0.7 },
  });

  return (
    <div
      className="flex w-full flex-col items-center text-center"
      style={{
        opacity: immediate
          ? 1
          : interpolate(frame, [0, 5], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
        translate: immediate
          ? "0px 0px"
          : `0px ${interpolate(s, [0, 1], [18, 0])}px`,
        scale: immediate
          ? interpolate(s, [0, 1], [0.97, 1])
          : interpolate(s, [0, 1], [0.95, 1]),
      }}
    >
      <h1
        className="m-0 flex flex-wrap items-center justify-center gap-x-4 gap-y-2.5"
        style={{
          fontFamily: EDITORIAL_SANS_FONT,
          fontWeight: 800,
          fontSize: 60,
          lineHeight: 1.15,
          letterSpacing: "-0.03em",
          color: "#1A1A1A",
        }}
      >
        <span>{lead}</span>
        <span
          className="inline-flex items-center justify-center rounded-2xl px-6 py-1.5"
          style={{
            backgroundColor: pillBg,
            border: "1.5px solid #222222",
            boxShadow: "4px 4px 0px #222222",
            fontFamily: EDITORIAL_SERIF_ITALIC_FONT,
            fontStyle: "italic",
            fontWeight: 700,
            fontSize: 64,
            color: "#1A1A1A",
            scale: immediate ? 1 : interpolate(accentPop, [0, 1], [0.9, 1]),
          }}
        >
          {accent}
        </span>
      </h1>
    </div>
  );
};

/**
 * Scene 1 (0.00s - 2.35s): Hook — "Get paid to listen to *music?*"
 * Crisp stacked editorial equation card: HEADPHONES -> + -> EXTRA CASH (mustard #F6C945).
 */
export const SlicethepieHookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const card1Spring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 230, mass: 0.78 },
  });
  const plusSpring = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 12, stiffness: 260, mass: 0.72 },
  });
  const card2Spring = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 13, stiffness: 240, mass: 0.76 },
  });

  const floatA = Math.sin((frame / fps) * 2.4) * 4;
  const floatB = Math.cos((frame / fps) * 2.2) * 4;

  return (
    <AbsoluteFill>
      <div
        className="absolute inset-x-0 flex flex-col items-center gap-9 px-[72px]"
        style={{ top: 230 }}
      >
        <EditorialHeadline
          lead="Get paid to listen to"
          accent="music?"
          pillBg="#F6C945"
          immediate
        />

        {/* Stacked Editorial Equation Card */}
        <div
          className="flex w-full flex-col items-center gap-5"
          style={{ maxWidth: 880 }}
        >
          <div
            className="flex w-full items-center justify-between rounded-[22px] px-9 py-8"
            style={{
              backgroundColor: "#FFFFFF",
              border: "1.5px solid #222222",
              boxShadow: "6px 6px 0px #222222",
              scale: interpolate(card1Spring, [0, 1], [0.94, 1]),
              translate: `0px ${floatA}px`,
              opacity: 1,
            }}
          >
            <div className="flex items-center gap-5">
              <span style={{ fontSize: 54 }}>🎧</span>
              <div className="flex flex-col">
                <span
                  style={{
                    fontFamily: EDITORIAL_SANS_FONT,
                    fontWeight: 800,
                    fontSize: 40,
                    letterSpacing: "-0.02em",
                    color: "#1A1A1A",
                  }}
                >
                  HEADPHONES
                </span>
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 600,
                    fontSize: 18,
                    color: "#57534E",
                  }}
                >
                  LISTEN TO NEW TRACKS
                </span>
              </div>
            </div>
            <span
              className="rounded-xl px-4 py-1.5"
              style={{
                backgroundColor: "#F5F0E6",
                border: "1.5px solid #222222",
                fontFamily: MONO_FONT,
                fontWeight: 700,
                fontSize: 16,
                color: "#1A1A1A",
              }}
            >
              INPUT
            </span>
          </div>

          <div
            className="flex h-16 w-16 items-center justify-center rounded-full"
            style={{
              backgroundColor: "#F4A261",
              border: "1.5px solid #222222",
              boxShadow: "3px 3px 0px #222222",
              scale: interpolate(plusSpring, [0, 1], [0.6, 1]),
              opacity: interpolate(frame, [6, 12], [0.4, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <span
              style={{
                fontFamily: EDITORIAL_SANS_FONT,
                fontWeight: 800,
                fontSize: 34,
                color: "#1A1A1A",
                lineHeight: 1,
              }}
            >
              +
            </span>
          </div>

          <div
            className="flex w-full items-center justify-between rounded-[22px] px-9 py-8"
            style={{
              backgroundColor: "#F6C945",
              border: "1.5px solid #222222",
              boxShadow: "6px 6px 0px #222222",
              scale: interpolate(card2Spring, [0, 1], [0.92, 1]),
              translate: `0px ${floatB}px`,
              opacity: interpolate(frame, [12, 18], [0.7, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <div className="flex items-center gap-5">
              <span style={{ fontSize: 54 }}>💵</span>
              <div className="flex flex-col">
                <span
                  style={{
                    fontFamily: EDITORIAL_SANS_FONT,
                    fontWeight: 800,
                    fontSize: 40,
                    letterSpacing: "-0.02em",
                    color: "#1A1A1A",
                  }}
                >
                  EXTRA CASH
                </span>
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 700,
                    fontSize: 18,
                    color: "#1A1A1A",
                  }}
                >
                  SHARE YOUR HONEST REVIEW
                </span>
              </div>
            </div>
            <span
              className="rounded-xl px-4 py-1.5"
              style={{
                backgroundColor: "#1A1A1A",
                fontFamily: MONO_FONT,
                fontWeight: 700,
                fontSize: 16,
                color: "#FFFFFF",
              }}
            >
              REWARD
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 2 (2.35s - 6.00s): Website Reveal — "The website is called *Slicethepie*"
 * Framed slicethepie-home.png with smooth Ken Burns zoom & pan.
 */
export const SlicethepieWebsiteScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const total = Math.max(durationInFrames - 1, 1);

  const src = resolvePart2StaticAsset([
    "slicethepie/screenshots/slicethepie-home.png",
  ]);

  const cardSpring = spring({
    frame: Math.max(0, frame - 3),
    fps,
    config: { damping: 16, stiffness: 205, mass: 0.84 },
  });

  const zoom = interpolate(frame, [0, total], [1.02, 1.1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const panX = interpolate(frame, [0, total], [14, -220], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 2s beat pill popping on "pays you to review new songs" (~1.85s local)
  const tagDelay = Math.round(1.7 * fps);
  const tagLocal = Math.max(0, frame - tagDelay);
  const tagSpring = spring({
    frame: tagLocal,
    fps,
    config: { damping: 12, stiffness: 255, mass: 0.72 },
  });

  return (
    <AbsoluteFill>
      <div
        className="absolute inset-x-0 flex flex-col items-center gap-7 px-[72px]"
        style={{ top: 215 }}
      >
        <EditorialHeadline
          lead="The website is called"
          accent="Slicethepie"
          pillBg="#F4A261"
        />

        <div
          className="relative w-full"
          style={{
            maxWidth: 936,
            scale: interpolate(cardSpring, [0, 1], [0.94, 1]),
            translate: `0px ${interpolate(cardSpring, [0, 1], [24, 0])}px`,
          }}
        >
          {/* Crisp white-bordered rounded frame */}
          <div
            className="w-full overflow-hidden rounded-[20px] p-3"
            style={{
              backgroundColor: "#FFFFFF",
              border: "1.5px solid #222222",
              boxShadow: "6px 6px 0px #222222, 0 18px 36px rgba(26,26,26,0.08)",
            }}
          >
            {/* Address Pill Header */}
            <div
              className="mb-3 flex items-center justify-between rounded-xl px-4 py-2"
              style={{
                backgroundColor: "#F5F0E6",
                border: "1.5px solid #222222",
              }}
            >
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 700,
                  fontSize: 18,
                  color: "#1A1A1A",
                }}
              >
                🔒 slicethepie.com
              </span>
              <span
                className="rounded-md px-2.5 py-0.5"
                style={{
                  backgroundColor: "#F6C945",
                  border: "1.2px solid #222222",
                  fontFamily: MONO_FONT,
                  fontWeight: 700,
                  fontSize: 13,
                  color: "#1A1A1A",
                }}
              >
                PAID MUSIC REVIEWS
              </span>
            </div>

            {/* Tall 4:3 Screenshot Container */}
            <div
              className="relative w-full overflow-hidden rounded-xl"
              style={{
                aspectRatio: "4 / 3",
                backgroundColor: "#0B1626",
              }}
            >
              <div
                className="relative h-full"
                style={{
                  aspectRatio: "1896 / 862",
                  left: "-4%",
                  scale: zoom,
                  translate: `${panX}px 0px`,
                }}
              >
                {src ? (
                  <Img
                    src={src}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                ) : null}
              </div>
            </div>
          </div>

          {/* Staggered editorial callout pill */}
          <div
            className="absolute -bottom-6 right-5 rounded-2xl px-6 py-3"
            style={{
              backgroundColor: "#F6C945",
              border: "1.5px solid #222222",
              boxShadow: "4px 4px 0px #222222",
              scale: interpolate(tagSpring, [0, 1], [0.78, 1]),
              opacity: interpolate(tagLocal, [0, 4], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <span
              style={{
                fontFamily: EDITORIAL_SANS_FONT,
                fontWeight: 800,
                fontSize: 24,
                color: "#1A1A1A",
              }}
            >
              🎵 REVIEW NEW SONGS
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const HOW_STEPS = [
  {
    num: "01",
    title: "Create an account",
    sub: "Free signup in under 2 minutes",
    delaySec: 0.1,
    hasProgress: false,
  },
  {
    num: "02",
    title: "Listen for 30+ seconds",
    sub: "Minimum track playback required",
    delaySec: 1.44,
    hasProgress: true,
  },
  {
    num: "03",
    title: "Share honest feedback",
    sub: "Write specific notes on the song",
    delaySec: 3.55,
    hasProgress: false,
  },
] as const;

/**
 * Scene 3 (6.00s - 11.20s): How It Works — 3-Step Icon Card Stack revealing
 * one by one synced strictly to voiceover, with animated 30s progress bar on step 02.
 */
export const SlicethepieHowItWorksScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const step2Start = Math.round(HOW_STEPS[1].delaySec * fps);
  const progressPct = interpolate(
    frame,
    [step2Start + 4, step2Start + 56],
    [0, 100],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const secCounter = Math.min(
    30,
    Math.round((progressPct / 100) * 30),
  );

  return (
    <AbsoluteFill>
      <div
        className="absolute inset-x-0 flex flex-col items-center gap-8 px-[72px]"
        style={{ top: 225 }}
      >
        <EditorialHeadline
          lead="How it actually"
          accent="works"
          pillBg="#F6C945"
        />

        <div
          className="flex w-full flex-col gap-5"
          style={{ maxWidth: 920 }}
        >
          {HOW_STEPS.map((step, idx) => {
            const delayF = Math.round(step.delaySec * fps);
            const local = Math.max(0, frame - delayF);
            const pop = spring({
              frame: local,
              fps,
              config: { damping: 14, stiffness: 230, mass: 0.78 },
            });

            return (
              <div
                key={step.num}
                className="flex w-full flex-col gap-4 rounded-[20px] px-7 py-6"
                style={{
                  backgroundColor: "#FFFFFF",
                  border: "1.5px solid #222222",
                  boxShadow: "5px 5px 0px #222222",
                  scale: interpolate(pop, [0, 1], [0.93, 1]),
                  translate: `0px ${interpolate(pop, [0, 1], [26, 0])}px`,
                  opacity: interpolate(local, [0, 5], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                <div className="flex items-center gap-5">
                  <div
                    className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl"
                    style={{
                      backgroundColor: idx === 1 ? "#F6C945" : idx === 2 ? "#F4A261" : "#F5F0E6",
                      border: "1.5px solid #222222",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: MONO_FONT,
                        fontWeight: 800,
                        fontSize: 26,
                        color: "#1A1A1A",
                      }}
                    >
                      {step.num}
                    </span>
                  </div>

                  <div className="flex flex-col gap-0.5">
                    <span
                      style={{
                        fontFamily: EDITORIAL_SANS_FONT,
                        fontWeight: 800,
                        fontSize: 34,
                        letterSpacing: "-0.02em",
                        color: "#1A1A1A",
                        lineHeight: 1.12,
                      }}
                    >
                      {step.title}
                    </span>
                    <span
                      style={{
                        fontFamily: EDITORIAL_SANS_FONT,
                        fontWeight: 600,
                        fontSize: 20,
                        color: "#57534E",
                      }}
                    >
                      {step.sub}
                    </span>
                  </div>
                </div>

                {step.hasProgress ? (
                  <div className="flex items-center gap-4">
                    <div
                      className="h-4 flex-1 overflow-hidden rounded-full"
                      style={{
                        backgroundColor: "#F5F0E6",
                        border: "1.5px solid #222222",
                      }}
                    >
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${progressPct}%`,
                          background:
                            "linear-gradient(90deg, #F4A261 0%, #F6C945 100%)",
                        }}
                      />
                    </div>
                    <span
                      style={{
                        fontFamily: MONO_FONT,
                        fontWeight: 700,
                        fontSize: 18,
                        color: "#1A1A1A",
                        minWidth: 52,
                        textAlign: "right",
                      }}
                    >
                      {secCounter}s
                    </span>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 4 (11.20s - 17.40s): Payout / Reality Check — "Better reviews = *more pay*"
 * 2-card comparison stack + compact framed slicethepie-payout.png preview below.
 */
export const SlicethepiePayoutScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const total = Math.max(durationInFrames - 1, 1);

  const payoutSrc = resolvePart2StaticAsset([
    "slicethepie/screenshots/slicethepie-payout.png",
  ]);

  const card1Spring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 230, mass: 0.78 },
  });

  // "You won't get rich" starts at 13.92s global (+2.72s local)
  const card2Delay = Math.round(2.6 * fps);
  const card2Local = Math.max(0, frame - card2Delay);
  const card2Spring = spring({
    frame: card2Local,
    fps,
    config: { damping: 14, stiffness: 230, mass: 0.78 },
  });

  // Compact framed payout visual zooming/panning cleanly below
  const frameDelay = Math.round(1.1 * fps);
  const frameLocal = Math.max(0, frame - frameDelay);
  const frameSpring = spring({
    frame: frameLocal,
    fps,
    config: { damping: 15, stiffness: 210, mass: 0.82 },
  });
  const payoutZoom = interpolate(frame, [0, total], [1.09, 1.16], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const payoutPanX = interpolate(frame, [0, total], [12, -28], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <div
        className="absolute inset-x-0 flex flex-col items-center gap-6 px-[72px]"
        style={{ top: 205 }}
      >
        <EditorialHeadline
          lead="Better reviews ="
          accent="more pay"
          pillBg="#F6C945"
        />

        {/* 2-Card Editorial Comparison Stack */}
        <div
          className="flex w-full flex-col gap-4"
          style={{ maxWidth: 920 }}
        >
          {/* Top Highlighted Mustard Yellow Card */}
          <div
            className="flex items-center justify-between gap-4 rounded-[20px] px-7 py-5"
            style={{
              backgroundColor: "#F6C945",
              border: "1.5px solid #222222",
              boxShadow: "5px 5px 0px #222222",
              scale: interpolate(card1Spring, [0, 1], [0.93, 1]),
              translate: `0px ${interpolate(card1Spring, [0, 1], [22, 0])}px`,
            }}
          >
            <div className="flex items-center gap-4">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-xl"
                style={{
                  backgroundColor: "#1A1A1A",
                  color: "#FFFFFF",
                  fontFamily: EDITORIAL_SANS_FONT,
                  fontWeight: 800,
                  fontSize: 24,
                }}
              >
                ✓
              </div>
              <span
                style={{
                  fontFamily: EDITORIAL_SANS_FONT,
                  fontWeight: 800,
                  fontSize: 32,
                  color: "#1A1A1A",
                }}
              >
                Quality Feedback
              </span>
            </div>
            <span
              style={{
                fontFamily: EDITORIAL_SERIF_ITALIC_FONT,
                fontStyle: "italic",
                fontWeight: 700,
                fontSize: 30,
                color: "#1A1A1A",
              }}
            >
              Higher earnings
            </span>
          </div>

          {/* Bottom Crisp White Reality Card */}
          <div
            className="flex items-center justify-between gap-4 rounded-[20px] px-7 py-5"
            style={{
              backgroundColor: "#FFFFFF",
              border: "1.5px solid #222222",
              boxShadow: "5px 5px 0px #222222",
              scale: interpolate(card2Spring, [0, 1], [0.93, 1]),
              translate: `0px ${interpolate(card2Spring, [0, 1], [22, 0])}px`,
              opacity: interpolate(card2Local, [0, 5], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <div className="flex items-center gap-4">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-xl"
                style={{
                  backgroundColor: "#F4A261",
                  border: "1.5px solid #222222",
                  color: "#1A1A1A",
                  fontFamily: EDITORIAL_SANS_FONT,
                  fontWeight: 800,
                  fontSize: 22,
                }}
              >
                ✕
              </div>
              <span
                style={{
                  fontFamily: EDITORIAL_SANS_FONT,
                  fontWeight: 800,
                  fontSize: 32,
                  color: "#1A1A1A",
                }}
              >
                Minimum Cashout
              </span>
            </div>
            <span
              style={{
                fontFamily: EDITORIAL_SERIF_ITALIC_FONT,
                fontStyle: "italic",
                fontWeight: 700,
                fontSize: 30,
                color: "#57534E",
              }}
            >
              $20 withdrawal
            </span>
          </div>
        </div>

        {/* Clean Framed slicethepie-payout.png Strip */}
        <div
          className="w-full overflow-hidden rounded-[20px] p-2.5"
          style={{
            maxWidth: 920,
            backgroundColor: "#FFFFFF",
            border: "1.5px solid #222222",
            boxShadow: "5px 5px 0px #222222",
            scale: interpolate(frameSpring, [0, 1], [0.94, 1]),
            opacity: interpolate(frameLocal, [0, 6], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div
            className="relative w-full overflow-hidden rounded-xl"
            style={{
              aspectRatio: "1901 / 552",
              backgroundColor: "#0B1626",
            }}
          >
            {payoutSrc ? (
              <Img
                src={payoutSrc}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  scale: payoutZoom,
                  translate: `${payoutPanX}px 0px`,
                }}
              />
            ) : null}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 5 (17.40s - 19.772s): Outro / CTA — "Want more hidden *gems?*"
 * Centered Slicethepie card + bouncing dark charcoal FOLLOW FOR MORE button.
 */
export const SlicethepieCtaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 225, mass: 0.78 },
  });

  const btnDelay = 8;
  const btnLocal = Math.max(0, frame - btnDelay);
  const bounceSpring = spring({
    frame: btnLocal,
    fps,
    config: { damping: 10, stiffness: 245, mass: 0.74 },
  });
  const idlePulse = 1 + Math.sin((frame / fps) * 3.8) * 0.025;

  return (
    <AbsoluteFill>
      <div
        className="absolute inset-x-0 flex flex-col items-center gap-8 px-[72px]"
        style={{ top: 270 }}
      >
        <EditorialHeadline
          lead="Want more hidden"
          accent="gems?"
          pillBg="#F4A261"
        />

        <div
          className="flex w-full flex-col items-center gap-4 rounded-[24px] px-10 py-11 text-center"
          style={{
            maxWidth: 880,
            backgroundColor: "#FFFFFF",
            border: "1.5px solid #222222",
            boxShadow: "6px 6px 0px #222222",
            scale: interpolate(cardSpring, [0, 1], [0.92, 1]),
            translate: `0px ${interpolate(cardSpring, [0, 1], [24, 0])}px`,
          }}
        >
          <span
            className="rounded-xl px-4 py-1.5"
            style={{
              backgroundColor: "#F6C945",
              border: "1.5px solid #222222",
              fontFamily: MONO_FONT,
              fontWeight: 700,
              fontSize: 17,
              color: "#1A1A1A",
            }}
          >
            MUSIC REVIEW SITE
          </span>

          <h2
            className="m-0"
            style={{
              fontFamily: EDITORIAL_SANS_FONT,
              fontWeight: 800,
              fontSize: 74,
              letterSpacing: "-0.03em",
              color: "#1A1A1A",
              lineHeight: 1.05,
            }}
          >
            Slicethepie
          </h2>

          <span
            style={{
              fontFamily: MONO_FONT,
              fontWeight: 700,
              fontSize: 28,
              color: "#57534E",
            }}
          >
            slicethepie.com
          </span>
        </div>

        <div
          className="rounded-full px-14 py-6"
          style={{
            backgroundColor: "#1A1A1A",
            border: "1.5px solid #222222",
            boxShadow: "6px 6px 0px #F6C945",
            scale: interpolate(bounceSpring, [0, 1], [0.84, 1]) * idlePulse,
            opacity: interpolate(btnLocal, [0, 5], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <span
            style={{
              fontFamily: EDITORIAL_SANS_FONT,
              fontWeight: 800,
              fontSize: 44,
              letterSpacing: "-0.01em",
              color: "#FFFFFF",
            }}
          >
            FOLLOW FOR MORE
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

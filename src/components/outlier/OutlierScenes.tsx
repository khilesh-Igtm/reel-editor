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

const OutlierHeadline: React.FC<HeadlineProps> = ({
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
 * Scene 1 (0.00s - 3.45s): Hook — "Get paid to *fix AI*"
 * Stacked editorial cards: AI MAKES MISTAKES (white) -> GET PAID TO FIX THEM (mustard #F6C945).
 */
export const OutlierHookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const card1Spring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 230, mass: 0.78 },
  });
  const arrowSpring = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 12, stiffness: 255, mass: 0.72 },
  });
  // Card 2 pops around "paying people to fix them" (~1.42s -> frame 42, visible softly before then)
  const card2Spring = spring({
    frame: Math.max(0, frame - 24),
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
        <OutlierHeadline
          lead="Get paid to"
          accent="fix AI"
          pillBg="#F6C945"
          immediate
        />

        <div
          className="flex w-full flex-col items-center gap-5"
          style={{ maxWidth: 890 }}
        >
          <div
            className="flex w-full items-center justify-between gap-4 rounded-[22px] px-8 py-8"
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
              <div
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl"
                style={{
                  backgroundColor: "#F4A261",
                  border: "1.5px solid #222222",
                  fontFamily: EDITORIAL_SANS_FONT,
                  fontWeight: 800,
                  fontSize: 32,
                  color: "#1A1A1A",
                }}
              >
                ✕
              </div>
              <div className="flex flex-col">
                <span
                  style={{
                    fontFamily: EDITORIAL_SANS_FONT,
                    fontWeight: 800,
                    fontSize: 36,
                    letterSpacing: "-0.02em",
                    color: "#1A1A1A",
                  }}
                >
                  AI MAKES MISTAKES
                </span>
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 600,
                    fontSize: 18,
                    color: "#57534E",
                  }}
                >
                  HALLUCINATIONS & WRONG ANSWERS
                </span>
              </div>
            </div>
          </div>

          <div
            className="flex h-16 w-16 items-center justify-center rounded-full"
            style={{
              backgroundColor: "#F4A261",
              border: "1.5px solid #222222",
              boxShadow: "3px 3px 0px #222222",
              scale: interpolate(arrowSpring, [0, 1], [0.6, 1]),
            }}
          >
            <span
              style={{
                fontFamily: EDITORIAL_SANS_FONT,
                fontWeight: 800,
                fontSize: 32,
                color: "#1A1A1A",
                lineHeight: 1,
              }}
            >
              ↓
            </span>
          </div>

          <div
            className="flex w-full items-center justify-between gap-4 rounded-[22px] px-8 py-8"
            style={{
              backgroundColor: "#F6C945",
              border: "1.5px solid #222222",
              boxShadow: "6px 6px 0px #222222",
              scale: interpolate(card2Spring, [0, 1], [0.92, 1]),
              translate: `0px ${floatB}px`,
              opacity: interpolate(frame, [20, 28], [0.55, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <div className="flex items-center gap-5">
              <div
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl"
                style={{
                  backgroundColor: "#1A1A1A",
                  border: "1.5px solid #222222",
                  fontFamily: EDITORIAL_SANS_FONT,
                  fontWeight: 800,
                  fontSize: 32,
                  color: "#FFFFFF",
                }}
              >
                ✓
              </div>
              <div className="flex flex-col">
                <span
                  style={{
                    fontFamily: EDITORIAL_SANS_FONT,
                    fontWeight: 800,
                    fontSize: 36,
                    letterSpacing: "-0.02em",
                    color: "#1A1A1A",
                  }}
                >
                  GET PAID TO FIX THEM
                </span>
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 700,
                    fontSize: 18,
                    color: "#1A1A1A",
                  }}
                >
                  HUMAN FEEDBACK PAYS REAL CASH
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 2 (3.45s - 7.05s): Website Reveal — "The website is called *Outlier*"
 * Framed outlier-home.png with smooth Ken Burns zoom & gentle pan.
 */
export const OutlierWebsiteScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const total = Math.max(durationInFrames - 1, 1);

  const src = resolvePart2StaticAsset([
    "outlier/screenshots/outlier-home.png",
  ]);

  const cardSpring = spring({
    frame: Math.max(0, frame - 3),
    fps,
    config: { damping: 16, stiffness: 205, mass: 0.84 },
  });

  const zoom = interpolate(frame, [0, total], [1.05, 1.13], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const panY = interpolate(frame, [0, total], [8, -16], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 2s beat pill on "paid AI training projects" (~2.0s local)
  const tagDelay = Math.round(1.9 * fps);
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
        <OutlierHeadline
          lead="The website is called"
          accent="Outlier"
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
          <div
            className="w-full overflow-hidden rounded-[20px] p-3"
            style={{
              backgroundColor: "#FFFFFF",
              border: "1.5px solid #222222",
              boxShadow: "6px 6px 0px #222222, 0 18px 36px rgba(26,26,26,0.08)",
            }}
          >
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
                🔒 outlier.ai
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
                SCALE AI PLATFORM
              </span>
            </div>

            <div
              className="relative w-full overflow-hidden rounded-xl"
              style={{
                aspectRatio: "4 / 3",
                backgroundColor: "#FAF7F4",
              }}
            >
              <div
                className="relative h-full"
                style={{
                  aspectRatio: "1897 / 866",
                  left: "-29%",
                  scale: zoom,
                  translate: `0px ${panY}px`,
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
              $600M+ PAID TO EXPERTS
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const TASK_STEPS = [
  {
    num: "01",
    title: "Compare AI responses",
    sub: "Evaluate side-by-side outputs",
    delaySec: 0.0,
  },
  {
    num: "02",
    title: "Spot incorrect info",
    sub: "Catch factual errors & hallucinations",
    delaySec: 0.7,
  },
  {
    num: "03",
    title: "Improve & rank answers",
    sub: "Write clearer, accurate reasoning",
    delaySec: 2.35,
  },
] as const;

/**
 * Scene 3 (7.05s - 13.15s): The Work — "What you actually *do*"
 * Alternates cleanly from framed outlier-tasks.png (7.05s - 9.65s) into the
 * 3-step editorial card stack (9.65s - 13.15s) synced to the voiceover.
 */
export const OutlierTasksScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tasksSrc = resolvePart2StaticAsset([
    "outlier/screenshots/outlier-tasks.png",
  ]);

  // Cut at 9.65s global (+2.60s local -> frame 78, synced with pop SFX)
  const switchFrame = Math.round(2.6 * fps);
  const showStack = frame >= switchFrame;

  const zoom = interpolate(frame, [0, switchFrame], [1.03, 1.11], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const panX = interpolate(frame, [0, switchFrame], [10, -240], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <div
        className="absolute inset-x-0 flex flex-col items-center gap-7 px-[72px]"
        style={{ top: 215 }}
      >
        <OutlierHeadline
          lead="What you actually"
          accent="do"
          pillBg="#F6C945"
        />

        {!showStack ? (
          <div
            className="w-full overflow-hidden rounded-[20px] p-3"
            style={{
              maxWidth: 936,
              backgroundColor: "#FFFFFF",
              border: "1.5px solid #222222",
              boxShadow: "6px 6px 0px #222222, 0 18px 36px rgba(26,26,26,0.08)",
            }}
          >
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
                🔒 outlier.ai/tasks
              </span>
              <span
                className="rounded-md px-2.5 py-0.5"
                style={{
                  backgroundColor: "#F4A261",
                  border: "1.2px solid #222222",
                  fontFamily: MONO_FONT,
                  fontWeight: 700,
                  fontSize: 13,
                  color: "#1A1A1A",
                }}
              >
                RATE & RANK ANSWERS
              </span>
            </div>

            <div
              className="relative w-full overflow-hidden rounded-xl"
              style={{
                aspectRatio: "4 / 3",
                backgroundColor: "#FAF7F4",
              }}
            >
              <div
                className="relative h-full"
                style={{
                  aspectRatio: "1895 / 862",
                  left: "-12%",
                  scale: zoom,
                  translate: `${panX}px 0px`,
                }}
              >
                {tasksSrc ? (
                  <Img
                    src={tasksSrc}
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
        ) : (
          <div
            className="flex w-full flex-col gap-5"
            style={{ maxWidth: 920 }}
          >
            {TASK_STEPS.map((step, idx) => {
              const stackLocal = frame - switchFrame;
              const delayF = Math.round(step.delaySec * fps);
              const local = Math.max(0, stackLocal - delayF);
              const pop = spring({
                frame: local,
                fps,
                config: { damping: 14, stiffness: 235, mass: 0.76 },
              });

              return (
                <div
                  key={step.num}
                  className="flex w-full items-center gap-5 rounded-[20px] px-7 py-6"
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: "1.5px solid #222222",
                    boxShadow: "5px 5px 0px #222222",
                    scale: interpolate(pop, [0, 1], [0.93, 1]),
                    translate: `0px ${interpolate(pop, [0, 1], [24, 0])}px`,
                    opacity: interpolate(local, [0, 5], [0, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }),
                  }}
                >
                  <div
                    className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl"
                    style={{
                      backgroundColor:
                        idx === 1 ? "#F4A261" : idx === 2 ? "#F6C945" : "#F5F0E6",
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
              );
            })}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 4 (13.15s - 18.95s): Pay Rate & Qualification — "Projects pay up to *$30/hr*"
 * Framed outlier-pay.png with slow Ken Burns zoom + UP TO $30 USD / HR badge + Qualification required pill.
 */
export const OutlierPayScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const total = Math.max(durationInFrames - 1, 1);

  const paySrc = resolvePart2StaticAsset([
    "outlier/screenshots/outlier-pay.png",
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
  const panX = interpolate(frame, [0, total], [0, -280], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // "thirty dollars an hour" hits at 14.34s global (+1.19s local)
  const payBadgeDelay = Math.round(1.15 * fps);
  const payBadgeLocal = Math.max(0, frame - payBadgeDelay);
  const payBadgeSpring = spring({
    frame: payBadgeLocal,
    fps,
    config: { damping: 12, stiffness: 260, mass: 0.72 },
  });

  // "You'll need to qualify" hits at 17.06s global (+3.91s local)
  const qualDelay = Math.round(3.85 * fps);
  const qualLocal = Math.max(0, frame - qualDelay);
  const qualSpring = spring({
    frame: qualLocal,
    fps,
    config: { damping: 12, stiffness: 255, mass: 0.72 },
  });

  return (
    <AbsoluteFill>
      <div
        className="absolute inset-x-0 flex flex-col items-center gap-7 px-[72px]"
        style={{ top: 215 }}
      >
        <OutlierHeadline
          lead="Projects pay up to"
          accent="$30/hr"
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
          <div
            className="w-full overflow-hidden rounded-[20px] p-3"
            style={{
              backgroundColor: "#FFFFFF",
              border: "1.5px solid #222222",
              boxShadow: "6px 6px 0px #222222, 0 18px 36px rgba(26,26,26,0.08)",
            }}
          >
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
                🔒 outlier.ai/opportunities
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
                HOURLY PROJECTS
              </span>
            </div>

            <div
              className="relative w-full overflow-hidden rounded-xl"
              style={{
                aspectRatio: "4 / 3",
                backgroundColor: "#FFFFFF",
              }}
            >
              <div
                className="relative h-full"
                style={{
                  aspectRatio: "1902 / 867",
                  left: "-6%",
                  scale: zoom,
                  translate: `${panX}px 0px`,
                }}
              >
                {paySrc ? (
                  <Img
                    src={paySrc}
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

          {/* Yellow highlight stat badge overlapping lower-left edge */}
          <div
            className="absolute -bottom-7 left-3 rounded-2xl px-6 py-3.5"
            style={{
              backgroundColor: "#F6C945",
              border: "1.5px solid #222222",
              boxShadow: "5px 5px 0px #222222",
              scale: interpolate(payBadgeSpring, [0, 1], [0.76, 1]),
              opacity: interpolate(payBadgeLocal, [0, 4], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <span
              style={{
                fontFamily: EDITORIAL_SANS_FONT,
                fontWeight: 800,
                fontSize: 26,
                color: "#1A1A1A",
              }}
            >
              UP TO $30 USD / HR
            </span>
          </div>

          {/* Qualification pill note overlapping lower-right edge */}
          <div
            className="absolute -bottom-7 right-3 rounded-2xl px-5 py-3.5"
            style={{
              backgroundColor: "#FFFFFF",
              border: "1.5px solid #222222",
              boxShadow: "5px 5px 0px #222222",
              scale: interpolate(qualSpring, [0, 1], [0.76, 1]),
              opacity: interpolate(qualLocal, [0, 4], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <span
              style={{
                fontFamily: EDITORIAL_SANS_FONT,
                fontWeight: 700,
                fontSize: 22,
                color: "#1A1A1A",
              }}
            >
              Qualification required ✓
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 5 (18.95s - 22.825s): Outro / CTA — "Improve AI, don't *fight it*"
 * Centered Outlier AI (outlier.ai) card + bouncing dark pill button SAVE THIS.
 */
export const OutlierCtaScene: React.FC = () => {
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
        <OutlierHeadline
          lead="Improve AI, don't"
          accent="fight it"
          pillBg="#F6C945"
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
              backgroundColor: "#F4A261",
              border: "1.5px solid #222222",
              fontFamily: MONO_FONT,
              fontWeight: 700,
              fontSize: 17,
              color: "#1A1A1A",
            }}
          >
            AI TRAINING PROJECTS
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
            Outlier AI
          </h2>

          <span
            style={{
              fontFamily: MONO_FONT,
              fontWeight: 700,
              fontSize: 28,
              color: "#57534E",
            }}
          >
            outlier.ai
          </span>
        </div>

        <div
          className="rounded-full px-16 py-6"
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
              fontSize: 46,
              letterSpacing: "-0.01em",
              color: "#FFFFFF",
            }}
          >
            SAVE THIS
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

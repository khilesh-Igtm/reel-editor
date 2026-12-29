import React from "react";
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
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

type HeadlinePartsProps = {
  lead: string;
  accent: string;
  tail?: string;
  pillBg?: string;
  immediate?: boolean;
};

const JellyfishHeadline: React.FC<HeadlinePartsProps> = ({
  lead,
  accent,
  tail,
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
          fontSize: 58,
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
            fontSize: 62,
            color: "#1A1A1A",
            scale: immediate ? 1 : interpolate(accentPop, [0, 1], [0.9, 1]),
          }}
        >
          {accent}
        </span>
        {tail ? <span>{tail}</span> : null}
      </h1>
    </div>
  );
};

class SafeVideoBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  override render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

/**
 * Scene 1 (0.00s - 2.85s): Clean Direct Hook — ZERO extra boxes, badges, or clutter.
 * ONLY "This animal can *age backwards*" + jellyfish-hero.mp4 in a rounded frame.
 */
export const JellyfishHookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const total = Math.max(durationInFrames - 1, 1);

  const videoSrc = resolvePart2StaticAsset([
    "immortal-jellyfish/visuals/jellyfish-hero.mp4",
    "immortal-jellyfish/visuals/jellyfish-hero.jpg",
  ]);
  const kenBurns = interpolate(frame, [0, total], [1.0, 1.1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <div
        className="absolute inset-x-0 flex flex-col items-center gap-8 px-[72px]"
        style={{ top: 195, opacity: 1 }}
      >
        <JellyfishHeadline
          lead="This animal can"
          accent="age backwards"
          pillBg="#F6C945"
          immediate
        />

        <div
          className="w-full overflow-hidden"
          style={{
            maxWidth: 880,
            aspectRatio: "1 / 1.02",
            borderRadius: 24,
            backgroundColor: "#0A192F",
            border: "1.5px solid #222222",
            boxShadow:
              "7px 7px 0px #222222, 0 22px 46px rgba(26, 26, 26, 0.12)",
          }}
        >
          {videoSrc ? (
            <SafeVideoBoundary>
              <OffthreadVideo
                src={videoSrc}
                muted
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  scale: kenBurns,
                }}
              />
            </SafeVideoBoundary>
          ) : null}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 2 (2.85s - 7.20s): Size & Identity — Animated Spec Card.
 * Transitions away from video into a crisp Founder-Wise stat card comparing ~4.5 mm
 * jellyfish to a human pinky nail + "Found in: Oceans worldwide" tag.
 */
export const JellyfishIdentityScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 225, mass: 0.78 },
  });

  // Jellyfish dot pops & pulses inside scale comparison
  const dotSpring = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: { damping: 11, stiffness: 260, mass: 0.7 },
  });
  const dotPulse = 1 + Math.sin((frame / fps) * 3.5) * 0.08;

  // "Found in: Oceans worldwide" slides in around "immortal jellyfish" (~2.5s local)
  const locDelay = Math.round(2.4 * fps);
  const locLocal = Math.max(0, frame - locDelay);
  const locSpring = spring({
    frame: locLocal,
    fps,
    config: { damping: 14, stiffness: 235, mass: 0.76 },
  });

  return (
    <AbsoluteFill>
      <div
        className="absolute inset-x-0 flex flex-col items-center gap-7 px-[72px]"
        style={{ top: 200 }}
      >
        <JellyfishHeadline
          lead="The"
          accent="immortal"
          tail="jellyfish"
          pillBg="#F6C945"
        />

        {/* Crisp Editorial Spec Card */}
        <div
          className="flex w-full flex-col gap-6 rounded-[24px] px-8 py-8"
          style={{
            maxWidth: 920,
            backgroundColor: "#FFFFFF",
            border: "1.5px solid #222222",
            boxShadow: "7px 7px 0px #222222",
            scale: interpolate(cardSpring, [0, 1], [0.93, 1]),
            translate: `0px ${interpolate(cardSpring, [0, 1], [24, 0])}px`,
          }}
        >
          {/* Top Label: MEET Turritopsis dohrnii */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span
                className="rounded-lg px-3.5 py-1"
                style={{
                  backgroundColor: "#1A1A1A",
                  fontFamily: MONO_FONT,
                  fontWeight: 700,
                  fontSize: 16,
                  color: "#FFFFFF",
                }}
              >
                MEET
              </span>
              <span
                style={{
                  fontFamily: EDITORIAL_SERIF_ITALIC_FONT,
                  fontStyle: "italic",
                  fontWeight: 700,
                  fontSize: 40,
                  color: "#1A1A1A",
                }}
              >
                Turritopsis dohrnii
              </span>
            </div>

            <span
              className="rounded-xl px-4 py-1.5"
              style={{
                backgroundColor: "#F6C945",
                border: "1.5px solid #222222",
                fontFamily: MONO_FONT,
                fontWeight: 800,
                fontSize: 20,
                color: "#1A1A1A",
              }}
            >
              SIZE: ~4.5 mm
            </span>
          </div>

          {/* Animated Visual Scale Comparison: ~4.5 mm Jellyfish vs Human Pinky Nail */}
          <div
            className="flex items-center justify-around gap-6 rounded-2xl px-6 py-7"
            style={{
              backgroundColor: "#F5F0E6",
              border: "1.5px solid #222222",
            }}
          >
            {/* Tiny 4.5mm Jellyfish visual */}
            <div className="flex flex-col items-center gap-3">
              <div className="relative flex h-32 w-32 items-center justify-center">
                {/* Outer reference ring */}
                <div
                  className="absolute h-28 w-28 rounded-full"
                  style={{
                    border: "1.5px dashed #57534E",
                    scale: dotPulse,
                  }}
                />
                {/* Proportional 4.5mm dot */}
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-full"
                  style={{
                    backgroundColor: "#F6C945",
                    border: "2px solid #222222",
                    boxShadow: "2px 2px 0px #222222",
                    scale: interpolate(dotSpring, [0, 1], [0.2, 1]) * dotPulse,
                  }}
                >
                  <div
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: "#1A1A1A" }}
                  />
                </div>
              </div>
              <span
                style={{
                  fontFamily: EDITORIAL_SANS_FONT,
                  fontWeight: 800,
                  fontSize: 22,
                  color: "#1A1A1A",
                }}
              >
                Jellyfish (~4.5 mm)
              </span>
            </div>

            <span
              style={{
                fontFamily: EDITORIAL_SERIF_ITALIC_FONT,
                fontStyle: "italic",
                fontWeight: 700,
                fontSize: 34,
                color: "#57534E",
              }}
            >
              vs.
            </span>

            {/* Minimalist Human Pinky Nail SVG (~12mm) */}
            <div className="flex flex-col items-center gap-3">
              <div className="flex h-32 w-32 items-center justify-center">
                <svg
                  width="96"
                  height="112"
                  viewBox="0 0 96 112"
                  fill="none"
                  aria-hidden="true"
                >
                  {/* Finger tip */}
                  <path
                    d="M18 110 V48 C18 20 31 6 48 6 C65 6 78 20 78 48 V110"
                    fill="#FFFFFF"
                    stroke="#222222"
                    strokeWidth="2.5"
                  />
                  {/* Pinky fingernail */}
                  <rect
                    x="28"
                    y="16"
                    width="40"
                    height="46"
                    rx="18"
                    fill="#F4A261"
                    fillOpacity="0.45"
                    stroke="#222222"
                    strokeWidth="2.5"
                  />
                  {/* Width dimension bar */}
                  <line
                    x1="28"
                    y1="78"
                    x2="68"
                    y2="78"
                    stroke="#222222"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <span
                style={{
                  fontFamily: EDITORIAL_SANS_FONT,
                  fontWeight: 800,
                  fontSize: 22,
                  color: "#1A1A1A",
                }}
              >
                Pinky Nail (~12 mm)
              </span>
            </div>
          </div>
        </div>

        {/* Subtle Tag Sliding In Below */}
        <div
          className="rounded-2xl px-7 py-3.5"
          style={{
            backgroundColor: "#F4A261",
            border: "1.5px solid #222222",
            boxShadow: "4px 4px 0px #222222",
            scale: interpolate(locSpring, [0, 1], [0.9, 1]),
            translate: `0px ${interpolate(locSpring, [0, 1], [18, 0])}px`,
            opacity: interpolate(locLocal, [0, 5], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <span
            style={{
              fontFamily: MONO_FONT,
              fontWeight: 700,
              fontSize: 22,
              color: "#1A1A1A",
            }}
          >
            🌊 Found in: Oceans worldwide
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const CYCLE_NODES = ["Egg", "Larva", "Polyp", "Adult"] as const;

/**
 * Scene 3 (7.20s - 12.60s): Animated Rewind Life Cycle.
 * Starts zoomed in on lifecycle.jpg (~2.2s), then transitions smoothly to a custom
 * React/SVG step flow (Egg -> Larva -> Polyp -> Adult) with an animated ⏪ REVERSE
 * arrow sweeping back from Adult to Polyp when "reverse its life cycle" hits.
 */
export const JellyfishLifecycleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lifecycleSrc = resolvePart2StaticAsset([
    "immortal-jellyfish/visuals/lifecycle.jpg",
    "immortal-jellyfish/visuals/lifecycle.png",
  ]);

  // "it can reverse its life cycle" starts at 9.04s global -> +1.84s local (frame 55)
  const switchFrame = Math.round(1.9 * fps);
  const showFlow = frame >= switchFrame;

  const imgZoom = interpolate(frame, [0, switchFrame], [1.08, 1.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const imgPanY = interpolate(frame, [0, switchFrame], [8, -12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const flowLocal = Math.max(0, frame - switchFrame);
  // Reverse arrow sweeps backward from Adult (index 3) to Polyp (index 2) starting ~22 frames after flow appears
  const reverseProgress = interpolate(flowLocal, [22, 54], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const reverseBadgeSpring = spring({
    frame: Math.max(0, flowLocal - 24),
    fps,
    config: { damping: 11, stiffness: 255, mass: 0.72 },
  });

  return (
    <AbsoluteFill>
      <div
        className="absolute inset-x-0 flex flex-col items-center gap-7 px-[72px]"
        style={{ top: 205 }}
      >
        <JellyfishHeadline
          lead="It reverses its"
          accent="life cycle"
          pillBg="#F4A261"
        />

        {!showFlow ? (
          <div
            className="w-full overflow-hidden rounded-[22px] p-3"
            style={{
              maxWidth: 620,
              backgroundColor: "#FFFFFF",
              border: "1.5px solid #222222",
              boxShadow: "7px 7px 0px #222222",
            }}
          >
            <div
              className="relative w-full overflow-hidden rounded-2xl"
              style={{
                aspectRatio: "736 / 972",
                backgroundColor: "#043B5C",
              }}
            >
              {lifecycleSrc ? (
                <Img
                  src={lifecycleSrc}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    scale: imgZoom,
                    translate: `0px ${imgPanY}px`,
                  }}
                />
              ) : null}
            </div>
          </div>
        ) : (
          <div
            className="flex w-full flex-col items-center gap-6 rounded-[24px] px-7 py-10"
            style={{
              maxWidth: 936,
              backgroundColor: "#FFFFFF",
              border: "1.5px solid #222222",
              boxShadow: "7px 7px 0px #222222",
            }}
          >
            {/* Sequential Stage Nodes: Egg -> Larva -> Polyp -> Adult */}
            <div className="flex w-full items-center justify-between gap-2">
              {CYCLE_NODES.map((node, idx) => {
                const nodeLocal = Math.max(0, flowLocal - idx * 5);
                const pop = spring({
                  frame: nodeLocal,
                  fps,
                  config: { damping: 13, stiffness: 250, mass: 0.72 },
                });

                const isAdult = idx === 3;
                const isPolyp = idx === 2;
                const highlighted =
                  (isAdult && reverseProgress > 0.05) ||
                  (isPolyp && reverseProgress > 0.65);

                return (
                  <React.Fragment key={node}>
                    <div
                      className="flex flex-1 flex-col items-center gap-1.5 rounded-2xl px-3 py-5 text-center"
                      style={{
                        backgroundColor: highlighted
                          ? isPolyp
                            ? "#F6C945"
                            : "#F4A261"
                          : "#F5F0E6",
                        border: highlighted
                          ? "2px solid #222222"
                          : "1.5px solid #222222",
                        boxShadow: highlighted
                          ? "4px 4px 0px #222222"
                          : "2px 2px 0px #222222",
                        scale: interpolate(pop, [0, 1], [0.78, 1]),
                        opacity: interpolate(nodeLocal, [0, 4], [0, 1], {
                          extrapolateLeft: "clamp",
                          extrapolateRight: "clamp",
                        }),
                      }}
                    >
                      <span
                        style={{
                          fontFamily: MONO_FONT,
                          fontWeight: 700,
                          fontSize: 15,
                          color: "#57534E",
                        }}
                      >
                        0{idx + 1}
                      </span>
                      <span
                        style={{
                          fontFamily: EDITORIAL_SANS_FONT,
                          fontWeight: 800,
                          fontSize: 28,
                          color: "#1A1A1A",
                        }}
                      >
                        {node}
                      </span>
                    </div>

                    {idx < CYCLE_NODES.length - 1 ? (
                      <span
                        style={{
                          fontFamily: EDITORIAL_SANS_FONT,
                          fontWeight: 800,
                          fontSize: 26,
                          color: "#1A1A1A",
                        }}
                      >
                        →
                      </span>
                    ) : null}
                  </React.Fragment>
                );
              })}
            </div>

            {/* Animated SVG Curved Backward Arrow from Adult (right) to Polyp (middle-right) */}
            <div className="relative flex w-full flex-col items-center pt-2">
              <svg
                width="820"
                height="130"
                viewBox="0 0 820 130"
                className="w-full"
                fill="none"
                aria-hidden="true"
              >
                {/* Faint guide track */}
                <path
                  d="M 720 14 C 720 96, 515 96, 515 18"
                  stroke="#E7E0D3"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                {/* Sweeping animated peach/mustard rewind curve */}
                <path
                  d="M 720 14 C 720 96, 515 96, 515 18"
                  stroke="#F4A261"
                  strokeWidth="9"
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray="1"
                  strokeDashoffset={1 - reverseProgress}
                />
                {/* Arrowhead landing on Polyp */}
                {reverseProgress > 0.72 ? (
                  <path
                    d="M 500 32 L 515 12 L 530 32"
                    stroke="#1A1A1A"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ) : null}
              </svg>

              {/* Bold ⏪ REVERSE pill */}
              <div
                className="-mt-6 rounded-2xl px-8 py-3.5"
                style={{
                  backgroundColor: "#F6C945",
                  border: "2px solid #222222",
                  boxShadow: "5px 5px 0px #222222",
                  scale: interpolate(reverseBadgeSpring, [0, 1], [0.75, 1]),
                  opacity: interpolate(flowLocal, [22, 28], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                <span
                  style={{
                    fontFamily: EDITORIAL_SANS_FONT,
                    fontWeight: 800,
                    fontSize: 32,
                    color: "#1A1A1A",
                  }}
                >
                  ⏪ REVERSE: ADULT → POLYP
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 4 (12.60s - 15.65s): Repeat Counter Motion Graphic.
 * Clean animated loop card: AGE ⇄ RESET with incrementing counter Cycle 1 -> Cycle 2 -> Cycle 3 -> ∞.
 */
export const JellyfishRepeatScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 230, mass: 0.78 },
  });

  // Step through Cycle 1 (0..22f) -> Cycle 2 (22..42f) -> Cycle 3 (42..60f) -> ∞ (60f+)
  const cycleLabels = ["Cycle 1", "Cycle 2", "Cycle 3", "∞"] as const;
  const activeStep = frame >= 60 ? 3 : frame >= 42 ? 2 : frame >= 22 ? 1 : 0;
  const stepStartFrame =
    activeStep === 3 ? 60 : activeStep === 2 ? 42 : activeStep === 1 ? 22 : 0;
  const stepSpring = spring({
    frame: Math.max(0, frame - stepStartFrame),
    fps,
    config: { damping: 11, stiffness: 270, mass: 0.7 },
  });

  const spinAngle = interpolate(frame, [0, 90], [0, 360]);

  return (
    <AbsoluteFill>
      <div
        className="absolute inset-x-0 flex flex-col items-center gap-8 px-[72px]"
        style={{ top: 230 }}
      >
        <JellyfishHeadline
          lead="Repeats"
          accent="again & again"
          pillBg="#F6C945"
        />

        <div
          className="flex w-full flex-col items-center gap-7 rounded-[24px] px-8 py-10"
          style={{
            maxWidth: 920,
            backgroundColor: "#FFFFFF",
            border: "1.5px solid #222222",
            boxShadow: "7px 7px 0px #222222",
            scale: interpolate(cardSpring, [0, 1], [0.92, 1]),
            translate: `0px ${interpolate(cardSpring, [0, 1], [24, 0])}px`,
          }}
        >
          {/* AGE ⇄ RESET row */}
          <div className="flex w-full items-center justify-center gap-5">
            <div
              className="flex-1 rounded-2xl py-6 text-center"
              style={{
                backgroundColor: "#F5F0E6",
                border: "1.5px solid #222222",
              }}
            >
              <span
                style={{
                  fontFamily: EDITORIAL_SANS_FONT,
                  fontWeight: 800,
                  fontSize: 44,
                  color: "#1A1A1A",
                }}
              >
                AGE
              </span>
            </div>

            <div
              className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full"
              style={{
                backgroundColor: "#F4A261",
                border: "2px solid #222222",
                boxShadow: "3px 3px 0px #222222",
                rotate: `${spinAngle}deg`,
              }}
            >
              <span
                style={{
                  fontFamily: EDITORIAL_SANS_FONT,
                  fontWeight: 800,
                  fontSize: 38,
                  color: "#1A1A1A",
                }}
              >
                ⇄
              </span>
            </div>

            <div
              className="flex-1 rounded-2xl py-6 text-center"
              style={{
                backgroundColor: "#F6C945",
                border: "1.5px solid #222222",
              }}
            >
              <span
                style={{
                  fontFamily: EDITORIAL_SANS_FONT,
                  fontWeight: 800,
                  fontSize: 44,
                  color: "#1A1A1A",
                }}
              >
                RESET
              </span>
            </div>
          </div>

          {/* Incrementing Cycle Counter Row */}
          <div className="flex w-full items-center justify-between gap-3">
            {cycleLabels.map((label, idx) => {
              const isCurrent = idx === activeStep;
              const isPassed = idx <= activeStep;

              return (
                <div
                  key={label}
                  className="flex flex-1 items-center justify-center rounded-2xl py-4"
                  style={{
                    backgroundColor: isCurrent
                      ? idx === 3
                        ? "#1A1A1A"
                        : "#F6C945"
                      : isPassed
                        ? "#F5F0E6"
                        : "#FFFFFF",
                    border: "1.5px solid #222222",
                    boxShadow: isCurrent ? "4px 4px 0px #222222" : "none",
                    scale: isCurrent
                      ? interpolate(stepSpring, [0, 1], [0.85, 1.04])
                      : 1,
                    opacity: isPassed ? 1 : 0.4,
                  }}
                >
                  <span
                    style={{
                      fontFamily:
                        idx === 3 ? EDITORIAL_SANS_FONT : MONO_FONT,
                      fontWeight: 800,
                      fontSize: idx === 3 ? 40 : 24,
                      color: isCurrent && idx === 3 ? "#F6C945" : "#1A1A1A",
                    }}
                  >
                    {label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 5 (15.65s - 20.65s): Immortal vs. Invincible — 2-Card Contrast.
 * Popping in one by one: Yellow card (✓ Biological Aging — Can reset cells)
 * and White card (✕ Predators / Injury — Can still be killed).
 */
export const JellyfishContrastScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Bottom white card ("Can still be killed") pops at start (~0.1s), yellow card ("biologically...") pops at ~1.6s
  const whiteSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 230, mass: 0.78 },
  });

  const yellowDelay = Math.round(1.5 * fps);
  const yellowLocal = Math.max(0, frame - yellowDelay);
  const yellowSpring = spring({
    frame: yellowLocal,
    fps,
    config: { damping: 14, stiffness: 230, mass: 0.78 },
  });

  const floatA = Math.sin((frame / fps) * 2.2) * 4;
  const floatB = Math.cos((frame / fps) * 2.1) * 4;

  return (
    <AbsoluteFill>
      <div
        className="absolute inset-x-0 flex flex-col items-center gap-10 px-[72px]"
        style={{ top: 250 }}
      >
        <JellyfishHeadline
          lead="Immortal? Not"
          accent="invincible"
          pillBg="#F4A261"
        />

        <div
          className="flex w-full flex-col gap-6"
          style={{ maxWidth: 910 }}
        >
          {/* Yellow Card: ✓ Biological Aging — Can reset cells */}
          <div
            className="flex w-full items-center justify-between gap-4 rounded-[22px] px-8 py-8"
            style={{
              backgroundColor: "#F6C945",
              border: "1.5px solid #222222",
              boxShadow: "6px 6px 0px #222222",
              scale: interpolate(yellowSpring, [0, 1], [0.92, 1]),
              translate: `0px ${floatA}px`,
              opacity: interpolate(yellowLocal, [0, 6], [0.35, 1], {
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
                  color: "#FFFFFF",
                  fontFamily: EDITORIAL_SANS_FONT,
                  fontWeight: 800,
                  fontSize: 32,
                }}
              >
                ✓
              </div>
              <div className="flex flex-col gap-0.5">
                <span
                  style={{
                    fontFamily: EDITORIAL_SANS_FONT,
                    fontWeight: 800,
                    fontSize: 34,
                    color: "#1A1A1A",
                    lineHeight: 1.1,
                  }}
                >
                  Biological Aging
                </span>
                <span
                  style={{
                    fontFamily: EDITORIAL_SERIF_ITALIC_FONT,
                    fontStyle: "italic",
                    fontWeight: 700,
                    fontSize: 28,
                    color: "#1A1A1A",
                  }}
                >
                  Can reset cells
                </span>
              </div>
            </div>
          </div>

          {/* White Card: ✕ Predators / Injury — Can still be killed */}
          <div
            className="flex w-full items-center justify-between gap-4 rounded-[22px] px-8 py-8"
            style={{
              backgroundColor: "#FFFFFF",
              border: "1.5px solid #222222",
              boxShadow: "6px 6px 0px #222222",
              scale: interpolate(whiteSpring, [0, 1], [0.93, 1]),
              translate: `0px ${interpolate(whiteSpring, [0, 1], [24, 0]) + floatB}px`,
            }}
          >
            <div className="flex items-center gap-5">
              <div
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl"
                style={{
                  backgroundColor: "#F4A261",
                  border: "1.5px solid #222222",
                  color: "#1A1A1A",
                  fontFamily: EDITORIAL_SANS_FONT,
                  fontWeight: 800,
                  fontSize: 30,
                }}
              >
                ✕
              </div>
              <div className="flex flex-col gap-0.5">
                <span
                  style={{
                    fontFamily: EDITORIAL_SANS_FONT,
                    fontWeight: 800,
                    fontSize: 34,
                    color: "#1A1A1A",
                    lineHeight: 1.1,
                  }}
                >
                  Predators / Injury
                </span>
                <span
                  style={{
                    fontFamily: EDITORIAL_SERIF_ITALIC_FONT,
                    fontStyle: "italic",
                    fontWeight: 700,
                    fontSize: 28,
                    color: "#57534E",
                  }}
                >
                  Can still be killed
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
 * Scene 6 (20.65s - 23.023s): Outro Thought Hook — brief atmospheric zoom-out
 * flash of jellyfish-hero.mp4 behind a centered card + bouncing FOLLOW FOR MORE pill.
 */
export const JellyfishCtaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const total = Math.max(durationInFrames - 1, 1);

  const videoSrc = resolvePart2StaticAsset([
    "immortal-jellyfish/visuals/jellyfish-hero.mp4",
    "immortal-jellyfish/visuals/jellyfish-hero.jpg",
  ]);

  const bgZoomOut = interpolate(frame, [0, total], [1.14, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bgOpacity = interpolate(frame, [0, 8, total], [0.42, 0.24, 0.18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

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
    <AbsoluteFill className="overflow-hidden">
      {/* Brief atmospheric zoom-out flash of jellyfish-hero.mp4 behind card */}
      {videoSrc ? (
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{ opacity: bgOpacity }}
        >
          <SafeVideoBoundary>
            <OffthreadVideo
              src={videoSrc}
              muted
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                scale: bgZoomOut,
              }}
            />
          </SafeVideoBoundary>
        </div>
      ) : null}

      <div
        className="absolute inset-x-0 flex flex-col items-center gap-8 px-[72px]"
        style={{ top: 260 }}
      >
        <JellyfishHeadline
          lead="Imagine if"
          accent="humans"
          tail="could..."
          pillBg="#F6C945"
        />

        <div
          className="flex w-full flex-col items-center gap-4 rounded-[24px] px-10 py-11 text-center"
          style={{
            maxWidth: 880,
            backgroundColor: "#FFFFFF",
            border: "1.5px solid #222222",
            boxShadow: "7px 7px 0px #222222",
            scale: interpolate(cardSpring, [0, 1], [0.92, 1]),
            translate: `0px ${interpolate(cardSpring, [0, 1], [24, 0])}px`,
          }}
        >
          <span
            style={{
              fontFamily: EDITORIAL_SANS_FONT,
              fontWeight: 800,
              fontSize: 42,
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
              color: "#1A1A1A",
            }}
          >
            Imagine if humans could{" "}
            <span
              style={{
                fontFamily: EDITORIAL_SERIF_ITALIC_FONT,
                fontStyle: "italic",
                backgroundColor: "#F6C945",
                padding: "2px 12px",
                borderRadius: 10,
              }}
            >
              reset their age.
            </span>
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

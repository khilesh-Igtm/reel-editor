import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";
import { resolvePart2StaticAsset } from "../money-websites-part2/Part2BrollFrame";

type BugcrowdBrowserFrameProps = {
  rankLabel: string;
  domain: string;
  tagline: string;
  accentColor: string;
  screenshotPath: string;
  imageScale: number;
  imageTranslateX?: number;
  imageTranslateY?: number;
  imageTransformOrigin?: string;
  /** Horizontal offset of the 1896:866 image wrapper inside the 16:10 viewport (e.g. -6 shows 6%..79%). */
  baseLeftPct?: number;
  perspectiveTiltDeg?: number;
  highlightBorderColor?: string;
  /** Rendered inside the exact 1896:866 image coordinate box so % overlays stay locked to the screenshot. */
  imageOverlay?: React.ReactNode;
};

const BugcrowdBrowserFrame: React.FC<BugcrowdBrowserFrameProps> = ({
  rankLabel,
  domain,
  tagline,
  accentColor,
  screenshotPath,
  imageScale,
  imageTranslateX = 0,
  imageTranslateY = 0,
  imageTransformOrigin = "40% 50%",
  baseLeftPct = -6,
  perspectiveTiltDeg = 0,
  highlightBorderColor,
  imageOverlay,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const src = resolvePart2StaticAsset([screenshotPath]);

  const titleSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 225, mass: 0.78 },
  });

  const windowSpring = spring({
    frame: Math.max(0, frame - 2),
    fps,
    config: { damping: 15, stiffness: 205, mass: 0.84 },
  });

  const gentleRotateY =
    perspectiveTiltDeg + Math.sin((frame / fps) * 1.3) * 1.2;
  const gentleRotateX = 1.8 + Math.cos((frame / fps) * 1.1) * 0.7;
  const glowPulse = 0.22 + 0.1 * Math.sin((frame / fps) * Math.PI * 1.5);
  const glowHex = Math.round(glowPulse * 255)
    .toString(16)
    .padStart(2, "0");

  const gleamX = interpolate(frame % 110, [0, 38, 110], [-220, 1120, 1120], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      className="relative flex w-full flex-col items-center gap-3.5"
      style={{ maxWidth: 1012 }}
    >
      {/* Subtle Soft Accent Glow Behind Browser Frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-8 -bottom-12 -top-6 rounded-full"
        style={{
          background: `radial-gradient(ellipse at center, ${accentColor}33 0%, rgba(255, 224, 71, 0.22) 48%, rgba(244, 244, 242, 0) 74%)`,
          filter: "blur(26px)",
          zIndex: 0,
        }}
      />

      {/* Compact Rank Badge + Domain Pill Tightly Above Frame */}
      <div
        className="relative z-10 flex w-full items-center justify-between gap-4 px-1"
        style={{
          opacity: interpolate(frame, [0, 5], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: `0px ${interpolate(titleSpring, [0, 1], [14, 0])}px`,
          scale: interpolate(titleSpring, [0, 1], [0.92, 1]),
        }}
      >
        <div
          className="rounded-xl px-5 py-2"
          style={{
            backgroundColor: "#18181B",
            border: "2px solid #18181B",
            boxShadow: `5px 5px 0px ${accentColor}`,
          }}
        >
          <span
            style={{
              fontFamily: DISPLAY_FONT,
              fontWeight: 900,
              fontSize: 34,
              letterSpacing: "-0.02em",
              color: "#FFFFFF",
            }}
          >
            {rankLabel}
          </span>
        </div>

        <div
          className="rounded-xl px-5 py-2"
          style={{
            backgroundColor: "#FFFFFF",
            border: "2px solid #18181B",
            boxShadow: "4px 4px 0px #18181B",
          }}
        >
          <span
            style={{
              fontFamily: MONO_FONT,
              fontWeight: 800,
              fontSize: 19,
              color: accentColor,
            }}
          >
            ● {domain.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Prominent 93.7%-Width Browser Window with Taller 16:10 Viewport */}
      <div
        className="relative z-10 w-full"
        style={{
          perspective: "1300px",
          scale: interpolate(windowSpring, [0, 1], [0.94, 1]),
        }}
      >
        <div
          className="relative w-full overflow-hidden rounded-3xl"
          style={{
            backgroundColor: "#FFFFFF",
            border: highlightBorderColor
              ? `3.5px solid ${highlightBorderColor}`
              : "2.5px solid #18181B",
            boxShadow: `9px 9px 0px #18181B, 0 28px 58px rgba(24, 24, 27, 0.20), 0 0 44px ${accentColor}${glowHex}`,
            transform: `rotateX(${gentleRotateX}deg) rotateY(${gentleRotateY}deg)`,
          }}
        >
          {/* macOS Window Bar */}
          <div
            className="relative flex items-center justify-between gap-4 overflow-hidden px-6 py-3"
            style={{
              backgroundColor: "#F8F8F6",
              borderBottom: "2px solid #18181B",
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0"
              style={{
                left: gleamX,
                width: 130,
                background:
                  "linear-gradient(90deg, transparent, rgba(255,255,255,0.88), transparent)",
                transform: "skewX(-20deg)",
              }}
            />

            <div className="flex items-center gap-2.5">
              <span
                className="h-3.5 w-3.5 rounded-full"
                style={{
                  backgroundColor: "#EF4444",
                  border: "1.4px solid #18181B",
                }}
              />
              <span
                className="h-3.5 w-3.5 rounded-full"
                style={{
                  backgroundColor: "#F59E0B",
                  border: "1.4px solid #18181B",
                }}
              />
              <span
                className="h-3.5 w-3.5 rounded-full"
                style={{
                  backgroundColor: "#22C55E",
                  border: "1.4px solid #18181B",
                }}
              />
            </div>

            <div
              className="flex flex-1 items-center gap-2.5 rounded-xl px-4 py-1.5"
              style={{
                backgroundColor: "#FFFFFF",
                border: "1.5px solid #18181B",
              }}
            >
              <span style={{ fontSize: 15 }}>🔒</span>
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 700,
                  fontSize: 19,
                  color: "#18181B",
                }}
              >
                https://{domain}
              </span>
            </div>

            <div
              className="rounded-lg px-3 py-1"
              style={{
                backgroundColor: accentColor,
                border: "1.5px solid #18181B",
              }}
            >
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 800,
                  fontSize: 14,
                  color: "#FFFFFF",
                }}
              >
                LIVE
              </span>
            </div>
          </div>

          {/* Taller 16:10 Viewport (~632px tall at 1012px width) */}
          <div
            className="relative w-full overflow-hidden"
            style={{
              aspectRatio: "16 / 10",
              backgroundColor: "#FFFFFF",
            }}
          >
            {/* Image + Highlight Layer share the exact 1896:866 coordinate container */}
            <div
              className="relative h-full"
              style={{
                aspectRatio: "1896 / 866",
                left: `${baseLeftPct}%`,
                transformOrigin: imageTransformOrigin,
                scale: imageScale,
                translate: `${imageTranslateX}px ${imageTranslateY}px`,
              }}
            >
              {src ? (
                <Img
                  src={src}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "fill",
                    display: "block",
                  }}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <span
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: 22,
                      color: "#18181B",
                    }}
                  >
                    {domain}
                  </span>
                </div>
              )}
              {imageOverlay}
            </div>
          </div>

          {/* Browser Insight Footer Ribbon */}
          <div
            className="flex items-center justify-between px-6 py-3"
            style={{
              backgroundColor: "#FFFFFF",
              borderTop: "2px solid #18181B",
            }}
          >
            <span
              style={{
                fontFamily: MONO_FONT,
                fontWeight: 700,
                fontSize: 17,
                color: "#52525B",
              }}
            >
              {tagline}
            </span>
            <span
              style={{
                fontFamily: MONO_FONT,
                fontWeight: 800,
                fontSize: 16,
                color: accentColor,
              }}
            >
              VERIFIED SITE ✓
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

const FloatingChip: React.FC<{
  text: string;
  bg: string;
  color: string;
  delayFrames?: number;
  style: React.CSSProperties;
}> = ({ text, bg, color, delayFrames = 4, style }) => {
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
        scale: interpolate(pop, [0, 1], [0.74, 1]),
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
 * Scene 1 (0.00s - 3.60s): Direct Payoff Hook zoomed straight into verisign-rewards.png's
 * $10,000 Remote Code Execution row with locked percentage highlight & punch-in at Frame 0.
 */
export const BugcrowdHookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const total = Math.max(durationInFrames - 1, 1);

  const punchScale =
    frame < 6
      ? interpolate(frame, [0, 6], [0.95, 1.045], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : interpolate(
          spring({
            frame: frame - 6,
            fps,
            config: { damping: 14, stiffness: 220, mass: 0.78 },
          }),
          [0, 1],
          [1.045, 1.0],
        );

  // Smooth zoom straight into the reward table (RCE $10,000 at y=66.3..71.8%, x=15..65.8%)
  const rewardZoom = interpolate(frame, [0, total], [1.26, 1.38], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pulseAlpha = 0.76 + 0.24 * Math.sin((frame / fps) * 6);

  return (
    <AbsoluteFill>
      <div
        className="absolute inset-x-0 flex flex-col items-center px-[34px]"
        style={{
          top: 235,
          scale: punchScale,
          opacity: 1,
        }}
      >
        {/* High-contrast Hook Banner Tightly Above Browser Frame */}
        <div
          className="mb-3.5 w-full rounded-2xl px-6 py-4 text-center"
          style={{
            maxWidth: 1012,
            backgroundColor: "#18181B",
            border: "2.5px solid #18181B",
            boxShadow: "6px 6px 0px #15803D",
          }}
        >
          <span
            style={{
              fontFamily: DISPLAY_FONT,
              fontWeight: 900,
              fontSize: 50,
              letterSpacing: "-0.02em",
              color: "#FFFFFF",
            }}
          >
            GET PAID UP TO{" "}
            <span
              className="inline-block rounded-xl px-3.5 py-0.5"
              style={{
                backgroundColor: "#FFE047",
                color: "#15803D",
                border: "2px solid #FFFFFF",
              }}
            >
              $10,000
            </span>
          </span>
        </div>

        <div className="relative flex w-full justify-center">
          <BugcrowdBrowserFrame
            rankLabel="BUG BOUNTY PAYOUTS"
            domain="bugcrowd.com"
            tagline="VERISIGN REWARD TABLE • P1 CRITICAL"
            accentColor="#15803D"
            screenshotPath="bugcrowd/screenshots/verisign-rewards.png"
            baseLeftPct={-8}
            imageScale={rewardZoom}
            imageTransformOrigin="41% 76%"
            perspectiveTiltDeg={-0.9}
            imageOverlay={
              <div
                aria-hidden="true"
                className="pointer-events-none absolute rounded-lg"
                style={{
                  left: "14.5%",
                  width: "51.8%",
                  top: "65.8%",
                  height: "6.4%",
                  border: "3px solid #15803D",
                  backgroundColor: "rgba(255, 224, 71, 0.24)",
                  boxShadow: "0 0 18px rgba(21, 128, 61, 0.45)",
                  opacity: pulseAlpha,
                }}
              />
            }
          />

          <FloatingChip
            text="1 SECURITY FLAW 💥"
            bg="#FFE047"
            color="#18181B"
            delayFrames={54}
            style={{ bottom: -46, right: 16, rotate: "2deg" }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 2 (3.60s - 9.40s): Whip-slide to bugcrowd-home.png with slow pan + mid-scene stats reveal.
 */
export const BugcrowdHomeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const total = Math.max(durationInFrames - 1, 1);

  const scale = interpolate(frame, [0, total], [1.0, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Gentle horizontal sweep across hero + portrait
  const panX = interpolate(frame, [0, total], [12, -160], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 2nd beat at ~6.4s global (+2.8s local)
  const beat2Frame = Math.round(2.8 * fps);

  return (
    <AbsoluteFill>
      <div
        className="absolute inset-x-0 flex justify-center px-[34px]"
        style={{ top: 295 }}
      >
        <div className="relative flex w-full justify-center">
          <BugcrowdBrowserFrame
            rankLabel="Bugcrowd"
            domain="bugcrowd.com"
            tagline="CROWDSOURCED SECURITY • $200M+ PAID"
            accentColor="#EA580C"
            screenshotPath="bugcrowd/screenshots/bugcrowd-home.png"
            baseLeftPct={-8}
            imageScale={scale}
            imageTranslateX={panX}
            perspectiveTiltDeg={1.0}
          />

          <FloatingChip
            text="$200M+ Rewarded 🛡️"
            bg="#FFE047"
            color="#18181B"
            delayFrames={16}
            style={{ bottom: -46, left: 16, rotate: "-2deg" }}
          />

          <FloatingChip
            text="Companies Pay You 💼"
            bg="#EA580C"
            color="#FFFFFF"
            delayFrames={beat2Frame}
            style={{ bottom: -52, right: 16, rotate: "2deg" }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 3 (9.40s - 12.25s): Public Bounty Programs with smooth horizontal pan + zoom bump.
 */
export const BugcrowdProgramsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const total = Math.max(durationInFrames - 1, 1);

  const bumpFrame = Math.round(1.3 * fps);
  const zoomBump = interpolate(
    frame,
    [bumpFrame - 3, bumpFrame + 5, bumpFrame + 16],
    [1.02, 1.07, 1.05],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const panX = interpolate(frame, [0, total], [15, -185], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <div
        className="absolute inset-x-0 flex justify-center px-[34px]"
        style={{ top: 295 }}
      >
        <div className="relative flex w-full justify-center">
          <BugcrowdBrowserFrame
            rankLabel="Public Programs"
            domain="bugcrowd.com/engagements"
            tagline="AUTHORIZED PUBLIC PROGRAMS • PICK A TARGET"
            accentColor="#0284C7"
            screenshotPath="bugcrowd/screenshots/bugcrowd-programs.png"
            baseLeftPct={-8}
            imageScale={zoomBump}
            imageTranslateX={panX}
            perspectiveTiltDeg={-1.0}
          />

          <FloatingChip
            text="AUTHORIZED PROGRAMS 🔍"
            bg="#0284C7"
            color="#FFFFFF"
            delayFrames={10}
            style={{ bottom: -48, right: 16, rotate: "2deg" }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 4 (12.25s - 16.00s): Program Rules (12.25s - 14.35s) with image-locked sweeping highlight box,
 * then crisp cut/zoom to verisign-rewards.png tiers (14.35s - 16.00s).
 */
export const BugcrowdRulesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cutFrame = Math.round(2.1 * fps);
  const showRewardsCut = frame >= cutFrame;

  const sweepTopPct = interpolate(frame, [0, cutFrame], [8, 56], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const zoom = showRewardsCut
    ? interpolate(frame, [cutFrame, cutFrame + 48], [1.18, 1.28], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : interpolate(frame, [0, cutFrame], [1.06, 1.14], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

  return (
    <AbsoluteFill>
      <div
        className="absolute inset-x-0 flex justify-center px-[34px]"
        style={{ top: 295 }}
      >
        <div className="relative flex w-full justify-center">
          <BugcrowdBrowserFrame
            rankLabel={showRewardsCut ? "Scope & Payouts" : "Program Rules"}
            domain="bugcrowd.com/programs"
            tagline={
              showRewardsCut
                ? "P1–P4 TIERS • REPORT VALID ISSUES"
                : "IN-SCOPE TARGETS & ELIGIBLE BUGS"
            }
            accentColor="#8B1E24"
            screenshotPath={
              showRewardsCut
                ? "bugcrowd/screenshots/verisign-rewards.png"
                : "bugcrowd/screenshots/bugcrowd-rules.png"
            }
            baseLeftPct={-8}
            imageScale={zoom}
            imageTransformOrigin={showRewardsCut ? "40% 18%" : "36% 28%"}
            perspectiveTiltDeg={showRewardsCut ? 0.9 : -0.9}
            imageOverlay={
              !showRewardsCut ? (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute rounded-xl"
                  style={{
                    left: "12.5%",
                    width: "54%",
                    top: `${sweepTopPct}%`,
                    height: "24%",
                    border: "3px solid #8B1E24",
                    backgroundColor: "rgba(255, 224, 71, 0.24)",
                  }}
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute rounded-xl"
                  style={{
                    left: "12.5%",
                    width: "55.5%",
                    top: "10.5%",
                    height: "9.5%",
                    border: "3px solid #8B1E24",
                    backgroundColor: "rgba(255, 224, 71, 0.22)",
                  }}
                />
              )
            }
          />

          <FloatingChip
            text={showRewardsCut ? "VALID REPORT ✓" : "CHECK SCOPE & RULES 📋"}
            bg="#FFE047"
            color="#18181B"
            delayFrames={6}
            style={{ bottom: -46, left: 16, rotate: "-2deg" }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 5 (16.00s - 21.35s): Eligible Cash Rewards crop on verisign-rewards.png
 * with image-locked green/gold P1 + $10,000 highlights and micro zoom-punch on "ten thousand dollars" (~17.98s).
 */
export const BugcrowdRewardsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const total = Math.max(durationInFrames - 1, 1);

  // "ten thousand dollars" at 17.98s global -> 1.98s local
  const punchFrame = Math.round(1.98 * fps);
  const zoomPunch = interpolate(
    frame,
    [punchFrame - 2, punchFrame + 5, punchFrame + 16],
    [1.0, 1.06, 1.0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const baseZoom = interpolate(frame, [0, total], [1.1, 1.19], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const borderColor = frame % 16 < 8 ? "#15803D" : "#EAB308";

  // 2nd visual beat on "cybersecurity skills" (~19.64s global -> +3.64s local)
  const skillsDelay = Math.round(3.64 * fps);

  return (
    <AbsoluteFill>
      <div
        className="absolute inset-x-0 flex justify-center px-[34px]"
        style={{ top: 295 }}
      >
        <div className="relative flex w-full justify-center">
          <BugcrowdBrowserFrame
            rankLabel="Reward Tiers"
            domain="bugcrowd.com/verisign"
            tagline="ELIGIBLE CASH REWARDS • P1 UP TO $10,000"
            accentColor="#15803D"
            screenshotPath="bugcrowd/screenshots/verisign-rewards.png"
            baseLeftPct={-8}
            imageScale={baseZoom * zoomPunch}
            imageTransformOrigin="40% 44%"
            perspectiveTiltDeg={-0.8}
            highlightBorderColor={borderColor}
            imageOverlay={
              <>
                {/* Locked highlight around P1 $5000 - $10000 badge */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute rounded-xl"
                  style={{
                    left: "13.0%",
                    width: "16.5%",
                    top: "10.5%",
                    height: "9.5%",
                    border: `3px solid ${borderColor}`,
                    backgroundColor: "rgba(255, 224, 71, 0.22)",
                  }}
                />
                {/* Locked highlight around Remote Code Execution $10,000 row */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute rounded-lg"
                  style={{
                    left: "14.5%",
                    width: "51.8%",
                    top: "65.8%",
                    height: "6.4%",
                    border: `3px solid ${borderColor}`,
                    backgroundColor: "rgba(21, 128, 61, 0.18)",
                  }}
                />
              </>
            }
          />

          <FloatingChip
            text="UP TO $10,000 🏆"
            bg="#15803D"
            color="#FFFFFF"
            delayFrames={Math.max(4, punchFrame - 4)}
            style={{ bottom: -46, left: 16, rotate: "-2deg" }}
          />

          <FloatingChip
            text="CYBERSECURITY SKILLS 🔐"
            bg="#FFE047"
            color="#18181B"
            delayFrames={skillsDelay}
            style={{ bottom: -52, right: 16, rotate: "2deg" }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 6 (21.35s - 24.01s): Clean centered Bugcrowd card above avatar + bouncing SAVE THIS pill.
 */
export const BugcrowdCtaScene: React.FC = () => {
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
  const idlePulse = 1 + Math.sin((frame / fps) * 3.8) * 0.028;

  return (
    <AbsoluteFill>
      <div
        className="absolute inset-x-0 flex flex-col items-center gap-8 px-11"
        style={{ top: 390 }}
      >
        <div
          className="flex w-full flex-col items-center gap-4 rounded-3xl px-10 py-12 text-center"
          style={{
            maxWidth: 960,
            backgroundColor: "#FFFFFF",
            border: "2.5px solid #18181B",
            boxShadow:
              "8px 8px 0px #18181B, 0 24px 48px rgba(24, 24, 27, 0.14)",
            scale: interpolate(cardSpring, [0, 1], [0.92, 1]),
            translate: `0px ${interpolate(cardSpring, [0, 1], [28, 0])}px`,
          }}
        >
          <div
            className="rounded-xl px-5 py-1.5"
            style={{
              backgroundColor: "#FFE047",
              border: "2px solid #18181B",
            }}
          >
            <span
              style={{
                fontFamily: MONO_FONT,
                fontWeight: 800,
                fontSize: 18,
                color: "#18181B",
              }}
            >
              BUG BOUNTY PLATFORM
            </span>
          </div>

          <h2
            className="m-0"
            style={{
              fontFamily: DISPLAY_FONT,
              fontWeight: 900,
              fontSize: 80,
              letterSpacing: "-0.03em",
              color: "#18181B",
              lineHeight: 1.04,
            }}
          >
            Bugcrowd
          </h2>

          <span
            style={{
              fontFamily: MONO_FONT,
              fontWeight: 800,
              fontSize: 28,
              color: "#EA580C",
            }}
          >
            bugcrowd.com
          </span>
        </div>

        <div
          className="rounded-full px-16 py-6"
          style={{
            backgroundColor: "#15803D",
            border: "2.5px solid #18181B",
            boxShadow:
              "0 18px 36px rgba(21, 128, 61, 0.25), 6px 6px 0px #18181B",
            scale: interpolate(bounceSpring, [0, 1], [0.84, 1]) * idlePulse,
            opacity: interpolate(btnLocal, [0, 5], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <span
            style={{
              fontFamily: DISPLAY_FONT,
              fontWeight: 900,
              fontSize: 52,
              letterSpacing: "-0.01em",
              color: "#FFFFFF",
            }}
          >
            SAVE THIS 🔖
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

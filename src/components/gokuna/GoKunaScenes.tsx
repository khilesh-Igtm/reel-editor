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

type GoKunaBrowserFrameProps = {
  rankLabel: string;
  domain: string;
  tagline: string;
  accentColor: string;
  screenshotPaths: readonly string[];
  imageAspect?: string;
  imageScale: number;
  imageTranslateX?: number;
  imageTranslateY?: number;
  imageTransformOrigin?: string;
  baseLeftPct?: number;
  perspectiveTiltDeg?: number;
  highlightBorderColor?: string;
  imageOverlay?: React.ReactNode;
};

/**
 * Prominent 90%-width taller 4:3 browser B-roll frame sized cleanly inside the
 * Samsung M14 20:9 safe zone (60px horizontal margins, 160px+ top margin).
 */
const GoKunaBrowserFrame: React.FC<GoKunaBrowserFrameProps> = ({
  rankLabel,
  domain,
  tagline,
  accentColor,
  screenshotPaths,
  imageAspect = "1901 / 865",
  imageScale,
  imageTranslateX = 0,
  imageTranslateY = 0,
  imageTransformOrigin = "50% 50%",
  baseLeftPct = -2,
  perspectiveTiltDeg = 0,
  highlightBorderColor,
  imageOverlay,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const src = resolvePart2StaticAsset(screenshotPaths);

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
  const glowPulse = 0.24 + 0.1 * Math.sin((frame / fps) * Math.PI * 1.5);
  const glowHex = Math.round(glowPulse * 255)
    .toString(16)
    .padStart(2, "0");

  const gleamX = interpolate(frame % 110, [0, 38, 110], [-220, 1080, 1080], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      className="relative flex w-full flex-col items-center gap-3.5"
      style={{ maxWidth: 960 }}
    >
      {/* Soft Accent Glow Behind Frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 -bottom-10 -top-6 rounded-full"
        style={{
          background: `radial-gradient(ellipse at center, ${accentColor}35 0%, rgba(255, 224, 71, 0.24) 48%, rgba(244, 244, 242, 0) 74%)`,
          filter: "blur(26px)",
          zIndex: 0,
        }}
      />

      {/* Top Badge + Domain Tag Tightly Above Frame */}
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
          className="rounded-xl px-4 py-2"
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
              fontSize: 18,
              color: accentColor,
            }}
          >
            ● {domain.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Prominent 4:3 Browser Window Mockup (~960 x 720 viewport) */}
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
              ? `4px solid ${highlightBorderColor}`
              : "2.5px solid #18181B",
            boxShadow: `9px 9px 0px #18181B, 0 28px 56px rgba(24, 24, 27, 0.22), 0 0 42px ${accentColor}${glowHex}`,
            transform: `rotateX(${gentleRotateX}deg) rotateY(${gentleRotateY}deg)`,
          }}
        >
          {/* macOS Dots & Domain URL Bar */}
          <div
            className="relative flex items-center justify-between gap-4 overflow-hidden px-5 py-3"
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
                width: 120,
                background:
                  "linear-gradient(90deg, transparent, rgba(255,255,255,0.88), transparent)",
                transform: "skewX(-20deg)",
              }}
            />

            <div className="flex items-center gap-2">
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
              className="flex flex-1 items-center gap-2 rounded-xl px-4 py-1.5"
              style={{
                backgroundColor: "#FFFFFF",
                border: "1.5px solid #18181B",
              }}
            >
              <span style={{ fontSize: 14 }}>🔒</span>
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 700,
                  fontSize: 18,
                  color: "#18181B",
                }}
              >
                https://{domain}
              </span>
            </div>

            <div
              className="rounded-lg px-2.5 py-1"
              style={{
                backgroundColor: accentColor,
                border: "1.5px solid #18181B",
              }}
            >
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 800,
                  fontSize: 13,
                  color: "#FFFFFF",
                }}
              >
                LIVE
              </span>
            </div>
          </div>

          {/* Taller 4:3 Viewport (960 x 720) filling upper-middle area cleanly */}
          <div
            className="relative w-full overflow-hidden"
            style={{
              aspectRatio: "4 / 3",
              backgroundColor: "#FFFFFF",
            }}
          >
            {/* Unified Image + Locked Percentage Overlay Wrapper */}
            <div
              className="relative h-full"
              style={{
                aspectRatio: imageAspect,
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
                    objectFit: "cover",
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
            className="flex items-center justify-between px-5 py-3"
            style={{
              backgroundColor: "#FFFFFF",
              borderTop: "2px solid #18181B",
            }}
          >
            <span
              style={{
                fontFamily: MONO_FONT,
                fontWeight: 700,
                fontSize: 16,
                color: "#52525B",
              }}
            >
              {tagline}
            </span>
            <span
              style={{
                fontFamily: MONO_FONT,
                fontWeight: 800,
                fontSize: 15,
                color: accentColor,
              }}
            >
              PAID TASKS ✓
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
      className="absolute z-30 rounded-2xl px-6 py-3"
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
          fontSize: 28,
          color,
        }}
      >
        {text}
      </span>
    </div>
  );
};

/**
 * Scene 1 (0.00s - 3.90s): hook-headcam.jpg filling taller 4:3 frame with punchy zoom-in,
 * subtle damped hit shake at Frame 0, top badge, and floating HEADCAM POV / TRAIN AI ROBOTS chips.
 */
export const GoKunaHookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const total = Math.max(durationInFrames - 1, 1);

  const punchIn =
    frame < 6
      ? interpolate(frame, [0, 6], [0.95, 1.04], {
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
          [1.04, 1.0],
        );

  // Subtle damped hit shake on opening impact (frames 0..12)
  const shakeX =
    frame <= 12 ? Math.sin(frame * 2.8) * Math.exp(-frame * 0.25) * 9 : 0;
  const shakeY =
    frame <= 12 ? Math.cos(frame * 3.1) * Math.exp(-frame * 0.26) * 6 : 0;

  // 2s micro zoom-punch (frame 54 around "fold clothes") + continuous zoom & gentle pan
  const beat2Zoom = interpolate(frame, [52, 58, 68], [1.0, 1.05, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const baseScale = interpolate(frame, [0, total], [1.02, 1.12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const panX = interpolate(frame, [68, total], [0, -34], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ translate: `${shakeX}px ${shakeY}px` }}>
      <div
        className="absolute inset-x-0 flex flex-col items-center px-[60px]"
        style={{
          top: 195,
          scale: punchIn,
          opacity: 1,
        }}
      >
        <div
          className="mb-3.5 w-full rounded-2xl px-6 py-4 text-center"
          style={{
            maxWidth: 960,
            backgroundColor: "#18181B",
            border: "2.5px solid #18181B",
            boxShadow: "6px 6px 0px #0F766E",
          }}
        >
          <span
            style={{
              fontFamily: DISPLAY_FONT,
              fontWeight: 900,
              fontSize: 44,
              lineHeight: 1.18,
              letterSpacing: "-0.02em",
              color: "#FFFFFF",
            }}
          >
            <span
              className="mr-3 inline-block rounded-xl px-3.5 py-0.5"
              style={{
                backgroundColor: "#FFE047",
                color: "#8B1E24",
                border: "2px solid #FFFFFF",
              }}
            >
              GET PAID
            </span>
            TO DO HOUSEHOLD CHORES!
          </span>
        </div>

        <div className="relative flex w-full justify-center">
          <GoKunaBrowserFrame
            rankLabel="HEADCAM POV"
            domain="gokuna.com"
            tagline="WASH DISHES & FOLD CLOTHES • TRAIN AI"
            accentColor="#0F766E"
            screenshotPaths={[
              "gokuna/screenshot/hook-headcam.jpg",
              "gokuna/screenshots/hook-headcam.jpg",
            ]}
            imageAspect="1536 / 1024"
            baseLeftPct={-6}
            imageScale={baseScale * beat2Zoom}
            imageTranslateX={panX}
            imageTransformOrigin="48% 42%"
            perspectiveTiltDeg={-0.8}
          />

          <FloatingChip
            text="HEADCAM POV 🎥"
            bg="#FFE047"
            color="#18181B"
            delayFrames={44}
            style={{ bottom: -46, left: 16, rotate: "-2deg" }}
          />

          <FloatingChip
            text="TRAIN AI ROBOTS 🤖"
            bg="#0F766E"
            color="#FFFFFF"
            delayFrames={80}
            style={{ bottom: -52, right: 16, rotate: "2deg" }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 2 (3.90s - 8.95s): GoKuna Homepage (gokuna-home.png) inside taller 4:3 frame
 * with continuous Ken Burns zoom/pan and bold green "UP TO $20 / HR" highlight card popping at 5.84s.
 */
export const GoKunaWebsiteScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const total = Math.max(durationInFrames - 1, 1);

  const payBeat = Math.round(1.94 * fps); // 5.84s global ("twenty dollars")
  const sweepBeat = Math.round(3.3 * fps);

  const zoom = interpolate(frame, [0, total], [1.0, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const panX = interpolate(frame, [0, total], [0, -490], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const payPunch = interpolate(
    frame,
    [payBeat - 2, payBeat + 4, payBeat + 14],
    [1.0, 1.05, 1.0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const payCardSpring = spring({
    frame: Math.max(0, frame - payBeat),
    fps,
    config: { damping: 11, stiffness: 265, mass: 0.72 },
  });

  const showSweep = frame >= sweepBeat;
  const sweepOpacity = interpolate(
    frame,
    [sweepBeat, sweepBeat + 8],
    [0, 0.92],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill>
      <div
        className="absolute inset-x-0 flex justify-center px-[60px]"
        style={{ top: 245 }}
      >
        <div className="relative flex w-full justify-center">
          <GoKunaBrowserFrame
            rankLabel="GoKuna"
            domain="gokuna.com"
            tagline="REAL-WORLD LAYER FOR AI • PAID CHORE FILMING"
            accentColor="#0F766E"
            screenshotPaths={[
              "gokuna/screenshot/gokuna-home.png",
              "gokuna/screenshots/gokuna-home.png",
            ]}
            imageAspect="1901 / 867"
            baseLeftPct={-2}
            imageScale={zoom * payPunch}
            imageTranslateX={panX}
            imageTransformOrigin="50% 35%"
            perspectiveTiltDeg={1.0}
            imageOverlay={
              showSweep ? (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute rounded-xl"
                  style={{
                    left: "51%",
                    width: "44%",
                    top: "29%",
                    height: "58%",
                    border: "3.5px solid #15803D",
                    backgroundColor: "rgba(255, 224, 71, 0.14)",
                    opacity: sweepOpacity,
                  }}
                />
              ) : null
            }
          />

          {/* Bold animated green highlight card overlapping bottom-left */}
          <div
            className="absolute z-30 flex items-center gap-3 rounded-2xl px-7 py-4"
            style={{
              bottom: -56,
              left: 14,
              backgroundColor: "#15803D",
              border: "3px solid #18181B",
              boxShadow: "6px 6px 0px #18181B, 0 14px 28px rgba(21,128,61,0.3)",
              rotate: "-2deg",
              scale: interpolate(payCardSpring, [0, 1], [0.7, 1]),
              opacity: interpolate(Math.max(0, frame - payBeat), [0, 4], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              translate: `0px ${interpolate(payCardSpring, [0, 1], [22, 0])}px`,
            }}
          >
            <span style={{ fontSize: 32 }}>💵</span>
            <div className="flex flex-col">
              <span
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontWeight: 900,
                  fontSize: 34,
                  color: "#FFFFFF",
                  lineHeight: 1.05,
                }}
              >
                UP TO $20 / HR
              </span>
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 800,
                  fontSize: 15,
                  color: "#FFE047",
                }}
              >
                PER ACCEPTED HOUR
              </span>
            </div>
          </div>

          <FloatingChip
            text="RECORDING TASKS 🎥"
            bg="#FFE047"
            color="#18181B"
            delayFrames={sweepBeat}
            style={{ bottom: -48, right: 14, rotate: "2deg" }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 3 (8.95s - 14.65s): Multi-cut B-roll alternating between gokuna-tasks.png,
 * hook-headcam.jpg, and gokuna-egocentric.png with staggered Cooking / Cleaning / Laundry badges.
 */
export const GoKunaHowItWorksScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Cuts every ~2 seconds: tasks (0..2.2s) -> headcam (2.2..3.9s) -> egocentric POV (3.9..5.7s)
  const cutHeadcam = Math.round(2.2 * fps);
  const cutEgocentric = Math.round(3.9 * fps);

  const cookingDelay = Math.round(3.37 * fps); // "cooking," 12.32s
  const cleaningDelay = Math.round(4.05 * fps); // "cleaning," 13.00s
  const laundryDelay = Math.round(5.01 * fps); // "laundry." 13.96s

  const phase = frame >= cutEgocentric ? 2 : frame >= cutHeadcam ? 1 : 0;

  const panX =
    phase === 0
      ? interpolate(frame, [0, cutHeadcam], [-10, -240], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : phase === 1
        ? interpolate(frame, [cutHeadcam, cutEgocentric], [0, -32], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : interpolate(frame, [cutEgocentric, cutEgocentric + 60], [-360, -520], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

  const bump =
    interpolate(
      frame,
      [cookingDelay - 2, cookingDelay + 4, cookingDelay + 12],
      [0, 0.05, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
    ) +
    interpolate(
      frame,
      [cleaningDelay - 2, cleaningDelay + 4, cleaningDelay + 12],
      [0, 0.05, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
    ) +
    interpolate(
      frame,
      [laundryDelay - 2, laundryDelay + 4, laundryDelay + 12],
      [0, 0.05, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
    );

  const currentTitle =
    phase === 0
      ? "Choose Task Brief"
      : phase === 1
        ? "Mount Head Camera"
        : "Record Everyday Chores";

  const currentTagline =
    phase === 0
      ? "FIRST-PERSON VIDEO • AUDIO • CLIPS"
      : phase === 1
        ? "HANDS-FREE POV • EVERYDAY ACTIVITIES"
        : "COOKING • CLEANING • DOING LAUNDRY";

  const currentPaths =
    phase === 0
      ? ["gokuna/screenshot/gokuna-tasks.png", "gokuna/screenshots/gokuna-tasks.png"]
      : phase === 1
        ? ["gokuna/screenshot/hook-headcam.jpg", "gokuna/screenshots/hook-headcam.jpg"]
        : [
            "gokuna/screenshot/gokuna-egocentric.png",
            "gokuna/screenshots/gokuna-egocentric.png",
          ];

  return (
    <AbsoluteFill>
      <div
        className="absolute inset-x-0 flex justify-center px-[60px]"
        style={{ top: 245 }}
      >
        <div className="relative flex w-full justify-center">
          <GoKunaBrowserFrame
            rankLabel={currentTitle}
            domain="gokuna.com/tasks"
            tagline={currentTagline}
            accentColor="#0284C7"
            screenshotPaths={currentPaths}
            imageAspect={phase === 1 ? "1536 / 1024" : "1902 / 862"}
            baseLeftPct={phase === 1 ? -6 : -2}
            imageScale={1.03 + bump}
            imageTranslateX={panX}
            imageTransformOrigin={phase === 2 ? "65% 50%" : "50% 50%"}
            perspectiveTiltDeg={phase === 1 ? 0.9 : -0.9}
          />

          <FloatingChip
            text="Cooking 🍳"
            bg="#FFE047"
            color="#18181B"
            delayFrames={cookingDelay}
            style={{ bottom: -46, left: 10, rotate: "-2.5deg" }}
          />

          <FloatingChip
            text="Cleaning 🧹"
            bg="#FFFFFF"
            color="#18181B"
            delayFrames={cleaningDelay}
            style={{ bottom: -58, left: 326, rotate: "1.5deg" }}
          />

          <FloatingChip
            text="Laundry 👕"
            bg="#0284C7"
            color="#FFFFFF"
            delayFrames={laundryDelay}
            style={{ bottom: -46, right: 10, rotate: "-2deg" }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 4 (14.65s - 19.60s): Zoomed-in focus on gokuna-egocentric.png with smooth zoom-out
 * (1.12 -> 1.01) over 0..2s and sweeping highlight border + AI ROBOT TRAINING DATA badge.
 */
export const GoKunaTrainingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const twoSec = Math.round(2.0 * fps);
  const zoom =
    frame < twoSec
      ? interpolate(frame, [0, twoSec], [1.14, 1.01], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : interpolate(frame, [twoSec, durationInFrames], [1.01, 1.06], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  const tiltShift =
    frame >= twoSec
      ? interpolate(frame, [twoSec, twoSec + 30], [-0.8, 1.4], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : -0.8;

  const borderColor =
    frame >= twoSec && frame % 16 < 8 ? "#0F766E" : "#EAB308";

  return (
    <AbsoluteFill>
      <div
        className="absolute inset-x-0 flex justify-center px-[60px]"
        style={{ top: 245 }}
      >
        <div className="relative flex w-full justify-center">
          <GoKunaBrowserFrame
            rankLabel="Robot Training"
            domain="gokuna.com/datasets"
            tagline="EGOCENTRIC VIDEO • TEACH AI HUMANS TASKS"
            accentColor="#0F766E"
            screenshotPaths={[
              "gokuna/screenshot/gokuna-egocentric.png",
              "gokuna/screenshots/gokuna-egocentric.png",
            ]}
            imageAspect="1901 / 862"
            baseLeftPct={-35}
            imageScale={zoom}
            imageTransformOrigin="68% 52%"
            perspectiveTiltDeg={tiltShift}
            highlightBorderColor={frame >= twoSec ? borderColor : undefined}
            imageOverlay={
              frame >= twoSec ? (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute rounded-2xl"
                  style={{
                    left: "54%",
                    width: "33%",
                    top: "27%",
                    height: "56%",
                    border: `4px solid ${borderColor}`,
                    backgroundColor: "rgba(255, 224, 71, 0.14)",
                  }}
                />
              ) : null
            }
          />

          <FloatingChip
            text="AI ROBOT TRAINING DATA 🤖"
            bg="#FFE047"
            color="#18181B"
            delayFrames={6}
            style={{ bottom: -48, left: 16, rotate: "-2deg" }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 5 (19.60s - 22.326s): Clean stacked visual card displaying GoKuna (gokuna.com)
 * + bouncing SAVE THIS button.
 */
export const GoKunaCtaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 225, mass: 0.78 },
  });

  const step2Local = Math.max(0, frame - 6);
  const step2Spring = spring({
    frame: step2Local,
    fps,
    config: { damping: 14, stiffness: 225, mass: 0.78 },
  });

  const btnDelay = 10;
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
        className="absolute inset-x-0 flex flex-col items-center gap-6 px-[60px]"
        style={{ top: 320 }}
      >
        <div
          className="flex w-full flex-col items-center gap-4 rounded-3xl px-10 py-11 text-center"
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
              AI CHORE SIDE HUSTLE
            </span>
          </div>

          <h2
            className="m-0"
            style={{
              fontFamily: DISPLAY_FONT,
              fontWeight: 900,
              fontSize: 82,
              letterSpacing: "-0.03em",
              color: "#18181B",
              lineHeight: 1.04,
            }}
          >
            GoKuna
          </h2>

          <span
            style={{
              fontFamily: MONO_FONT,
              fontWeight: 800,
              fontSize: 30,
              color: "#0F766E",
            }}
          >
            gokuna.com
          </span>
        </div>

        {/* Stacked recap strip */}
        <div
          className="flex w-full items-center justify-between gap-4 rounded-2xl px-7 py-4"
          style={{
            maxWidth: 960,
            backgroundColor: "#FFFFFF",
            border: "2.5px solid #18181B",
            boxShadow: "6px 6px 0px #18181B",
            scale: interpolate(step2Spring, [0, 1], [0.93, 1]),
            opacity: interpolate(step2Local, [0, 5], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <span
            style={{
              fontFamily: BODY_FONT,
              fontWeight: 800,
              fontSize: 24,
              color: "#18181B",
            }}
          >
            🍳 Cooking • 🧹 Cleaning • 👕 Laundry
          </span>
          <span
            className="rounded-xl px-4 py-1.5"
            style={{
              backgroundColor: "#15803D",
              fontFamily: MONO_FONT,
              fontWeight: 800,
              fontSize: 18,
              color: "#FFFFFF",
            }}
          >
            UP TO $20/HR
          </span>
        </div>

        <div
          className="mt-2 rounded-full px-16 py-6"
          style={{
            backgroundColor: "#0F766E",
            border: "2.5px solid #18181B",
            boxShadow:
              "0 18px 36px rgba(15, 118, 110, 0.25), 6px 6px 0px #18181B",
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

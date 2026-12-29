import React from "react";
import {
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";
import { resolvePart2StaticAsset } from "../money-websites-part2/Part2BrollFrame";

export type UnusualBrowserFrameProps = {
  rankLabel: string;
  domain: string;
  tagline: string;
  accentColor: string;
  screenshotPaths: readonly string[];
  imageScale: number;
  imageTranslateX?: number;
  imageTranslateY?: number;
  imageTransformOrigin?: string;
  perspectiveTiltDeg?: number;
  viewportOverlay?: React.ReactNode;
  highlightBorderColor?: string;
};

/**
 * Prominent (~92% width) animated macOS browser window mockup with soft accent
 * glow backdrop, clean URL bar, and Ken Burns screenshot motion.
 */
export const UnusualBrowserFrame: React.FC<UnusualBrowserFrameProps> = ({
  rankLabel,
  domain,
  tagline,
  accentColor,
  screenshotPaths,
  imageScale,
  imageTranslateX = 0,
  imageTranslateY = 0,
  imageTransformOrigin = "center center",
  perspectiveTiltDeg = 0,
  viewportOverlay,
  highlightBorderColor,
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
    perspectiveTiltDeg + Math.sin((frame / fps) * 1.3) * 1.4;
  const gentleRotateX = 2.0 + Math.cos((frame / fps) * 1.1) * 0.8;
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
      className="relative flex w-full flex-col items-center gap-4"
      style={{ maxWidth: 992 }}
    >
      {/* Subtle Soft Accent Glow / Gradient Aura Behind Browser Frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-10 -bottom-14 -top-8 rounded-full"
        style={{
          background: `radial-gradient(ellipse at center, ${accentColor}33 0%, rgba(255, 224, 71, 0.24) 48%, rgba(244, 244, 242, 0) 74%)`,
          filter: "blur(26px)",
          zIndex: 0,
        }}
      />

      {/* Top Rank Title Badge + Domain Tag */}
      <div
        className="relative z-10 flex w-full items-center justify-between gap-4 px-1"
        style={{
          opacity: interpolate(frame, [0, 5], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: `0px ${interpolate(titleSpring, [0, 1], [16, 0])}px`,
          scale: interpolate(titleSpring, [0, 1], [0.92, 1]),
        }}
      >
        <div
          className="rounded-xl px-6 py-2.5"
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
              fontSize: 38,
              letterSpacing: "-0.02em",
              color: "#FFFFFF",
            }}
          >
            {rankLabel}
          </span>
        </div>

        <div
          className="rounded-xl px-5 py-2.5"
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
              fontSize: 20,
              color: accentColor,
            }}
          >
            ● {domain.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Prominent 92%-Width Browser Window Mockup */}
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
          {/* macOS Browser Window Header */}
          <div
            className="relative flex items-center justify-between gap-4 overflow-hidden px-6 py-3.5"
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
                className="h-4 w-4 rounded-full"
                style={{
                  backgroundColor: "#EF4444",
                  border: "1.4px solid #18181B",
                }}
              />
              <span
                className="h-4 w-4 rounded-full"
                style={{
                  backgroundColor: "#F59E0B",
                  border: "1.4px solid #18181B",
                }}
              />
              <span
                className="h-4 w-4 rounded-full"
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
                  fontSize: 20,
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

          {/* Wide Screenshot Viewport (1896:910 keeps full width visible & tall) */}
          <div
            className="relative w-full overflow-hidden"
            style={{
              aspectRatio: "1896 / 910",
              backgroundColor: "#F4F4F2",
            }}
          >
            {src ? (
              <Img
                src={src}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center center",
                  transformOrigin: imageTransformOrigin,
                  scale: imageScale,
                  translate: `${imageTranslateX}px ${imageTranslateY}px`,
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
            {viewportOverlay}
          </div>

          {/* Subtle Browser Insight Footer Ribbon */}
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


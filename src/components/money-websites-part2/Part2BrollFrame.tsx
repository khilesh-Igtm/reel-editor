import React from "react";
import {
  Img,
  getStaticFiles,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";

export const resolvePart2StaticAsset = (
  candidatePaths: readonly string[],
): string | null => {
  const files = getStaticFiles();
  for (const candidate of candidatePaths) {
    const normalized = candidate.replace(/^\/+/, "");
    const match = files.find((file) => file.name === normalized);
    if (match) {
      return match.src;
    }
  }
  return null;
};

export type Part2BrollFrameProps = {
  rankLabel: string;
  domain: string;
  accentColor: string;
  screenshotPaths: readonly string[];
  imageScale: number;
  imageTranslateX?: number;
  imageTranslateY?: number;
  perspectiveTiltDeg?: number;
};

/**
 * Sleek animated macOS-style browser window mockup framing each website screenshot
 * cleanly above the captions and avatar with subtle 3D perspective tilt and border glow.
 */
export const Part2BrollFrame: React.FC<Part2BrollFrameProps> = ({
  rankLabel,
  domain,
  accentColor,
  screenshotPaths,
  imageScale,
  imageTranslateX = 0,
  imageTranslateY = 0,
  perspectiveTiltDeg = 0,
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

  // Gentle 3D breathing tilt + border glow sweep
  const gentleRotateY =
    perspectiveTiltDeg + Math.sin((frame / fps) * 1.35) * 1.6;
  const gentleRotateX = 2.2 + Math.cos((frame / fps) * 1.1) * 0.9;
  const glowAlpha = Math.round(
    (0.2 + 0.14 * Math.sin((frame / fps) * Math.PI * 1.6)) * 255,
  )
    .toString(16)
    .padStart(2, "0");

  // Periodic subtle specular gleam sweeping across the browser top bar
  const gleamX = interpolate(frame % 110, [0, 38, 110], [-220, 1080, 1080], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      className="flex w-full flex-col items-center gap-4"
      style={{ maxWidth: 970 }}
    >
      {/* Top Website Title Pill + Live Tag */}
      <div
        className="flex w-full items-center justify-between gap-4 px-1"
        style={{
          opacity: interpolate(frame, [0, 5], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: `0px ${interpolate(titleSpring, [0, 1], [18, 0])}px`,
          scale: interpolate(titleSpring, [0, 1], [0.92, 1]),
        }}
      >
        <div
          className="rounded-xl px-6 py-2"
          style={{
            backgroundColor: "#18181B",
            border: "2px solid #18181B",
            boxShadow: "4px 4px 0px #8B1E24",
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

      {/* Perspective Container for Browser Window Mockup */}
      <div
        className="w-full"
        style={{
          perspective: "1300px",
          scale: interpolate(windowSpring, [0, 1], [0.93, 1]),
        }}
      >
        <div
          className="relative w-full overflow-hidden rounded-3xl"
          style={{
            backgroundColor: "#FFFFFF",
            border: "2.5px solid #18181B",
            boxShadow: `8px 8px 0px #18181B, 0 24px 52px rgba(24, 24, 27, 0.18), 0 0 38px ${accentColor}${glowAlpha}`,
            transform: `rotateX(${gentleRotateX}deg) rotateY(${gentleRotateY}deg)`,
          }}
        >
          {/* macOS Browser Top Chrome Bar */}
          <div
            className="relative flex items-center justify-between gap-4 overflow-hidden px-5 py-3"
            style={{
              backgroundColor: "#F8F8F6",
              borderBottom: "2px solid #18181B",
            }}
          >
            {/* Specular highlight gleam */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0"
              style={{
                left: gleamX,
                width: 120,
                background:
                  "linear-gradient(90deg, transparent, rgba(255,255,255,0.85), transparent)",
                transform: "skewX(-20deg)",
              }}
            />

            {/* macOS red / yellow / green dots */}
            <div className="flex items-center gap-2.5">
              <span
                className="h-3.5 w-3.5 rounded-full"
                style={{
                  backgroundColor: "#EF4444",
                  border: "1.2px solid #18181B",
                }}
              />
              <span
                className="h-3.5 w-3.5 rounded-full"
                style={{
                  backgroundColor: "#F59E0B",
                  border: "1.2px solid #18181B",
                }}
              />
              <span
                className="h-3.5 w-3.5 rounded-full"
                style={{
                  backgroundColor: "#22C55E",
                  border: "1.2px solid #18181B",
                }}
              />
            </div>

            {/* Domain URL Bar */}
            <div
              className="flex flex-1 items-center gap-2.5 rounded-lg px-4 py-1.5"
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
                  fontSize: 19,
                  color: "#18181B",
                }}
              >
                https://{domain}
              </span>
            </div>

            <div
              className="rounded-md px-2.5 py-1"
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
                WEB
              </span>
            </div>
          </div>

          {/* Screenshot Viewport (1900:866 matched aspect ratio so edges never awkwardly clip) */}
          <div
            className="relative w-full overflow-hidden"
            style={{
              aspectRatio: "1900 / 866",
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
          </div>
        </div>
      </div>
    </div>
  );
};

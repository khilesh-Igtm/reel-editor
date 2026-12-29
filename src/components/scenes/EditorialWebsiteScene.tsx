import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";
import { EditorialBrowserFrame } from "./EditorialBrowserFrame";

export type EditorialWebsiteAccentTheme =
  | "silk"
  | "musiclab"
  | "spritecraft"
  | "proxyium"
  | "openalternative"
  | "playphrase"
  | "zoomquilt"
  | "calligrapher"
  | "babel";

export type EditorialWebsiteSceneProps = {
  rankLabel: string;
  statPill: string;
  url: string;
  mediaUrl: string;
  playbackRate: number;
  footerNote: string;
  accentTheme?: EditorialWebsiteAccentTheme;
};

const MATRIX_ROW_1 =
  "a b c d e f g h i j k l m n o p q r s t u v w x y z , . a b c d e f ";
const MATRIX_ROW_3 =
  "q w e r t y u i o p a s d f g h j k l z x c v b n m , . q w e r t y ";

export const EditorialWebsiteScene: React.FC<EditorialWebsiteSceneProps> = ({
  rankLabel,
  statPill,
  url,
  mediaUrl,
  playbackRate,
  footerNote,
  accentTheme,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeSpring = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 230, mass: 0.8 },
  });

  const pillDelay = 8;
  const pillSpring = spring({
    frame: Math.max(0, frame - pillDelay),
    fps,
    config: { damping: 16, stiffness: 220, mass: 0.8 },
  });

  const lowerDelay = 12;
  const lowerLocal = Math.max(0, frame - lowerDelay);
  const lowerSpring = spring({
    frame: lowerLocal,
    fps,
    config: { damping: 16, stiffness: 215, mass: 0.82 },
  });

  // Calligrapher cursive stroke draw progression
  const scriptDashOffset = interpolate(frame, [26, 158], [920, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Library of Babel scrolling rows + lock-on progress
  const scrollLeftX = interpolate(frame, [0, 306], [0, -240], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scrollRightX = interpolate(frame, [0, 306], [-220, 20], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wordLockOpacity = interpolate(frame, [105, 130], [0.35, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const wordLockScale = interpolate(
    spring({
      frame: Math.max(0, frame - 115),
      fps,
      config: { damping: 12, stiffness: 240 },
    }),
    [0, 1],
    [0.92, 1.04],
  );

  return (
    <AbsoluteFill>
      {/* UPPER ZONE (Top ~7% - 49%): Rank Badge + Pill + Clean Browser Video Frame */}
      <div
        className="absolute inset-x-0 flex flex-col items-start gap-3.5 px-10"
        style={{ top: 135 }}
      >
        <div className="flex w-full flex-wrap items-center justify-between gap-3">
          <div
            className="rounded-lg px-6 py-2"
            style={{
              backgroundColor: "#8B1E24",
              border: "1.5px solid #18181B",
              boxShadow: "4px 4px 0px #18181B",
              scale: interpolate(badgeSpring, [0, 1], [0.9, 1]),
            }}
          >
            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 27,
                color: "#FFFFFF",
                letterSpacing: "-0.01em",
              }}
            >
              {rankLabel}
            </span>
          </div>

          <div
            className="rounded-lg px-5 py-2"
            style={{
              backgroundColor: "#FFFFFF",
              border: "1.5px solid #18181B",
              boxShadow: "4px 4px 0px #18181B",
              scale: interpolate(pillSpring, [0, 1], [0.9, 1]),
              opacity: interpolate(Math.max(0, frame - pillDelay), [0, 4], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <span
              style={{
                fontFamily: MONO_FONT,
                fontWeight: 700,
                fontSize: 18,
                color: "#18181B",
              }}
            >
              {statPill}
            </span>
          </div>
        </div>

        {/* Clean Uncluttered Browser Frame — zero overlapping stickers */}
        <EditorialBrowserFrame
          url={url}
          mediaUrl={mediaUrl}
          playbackRate={playbackRate}
          viewportHeight={680}
          maxWidth={1000}
        />
      </div>

      {/* DEDICATED OPEN B-ROLL ZONE (52% - 71% canvas, BELOW & OUTSIDE browser card) */}
      <div
        className="absolute inset-x-0 flex flex-col gap-4 px-10"
        style={{
          top: 995,
          scale: interpolate(lowerSpring, [0, 1], [0.95, 1]),
          opacity: interpolate(lowerLocal, [0, 5], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {accentTheme === "zoomquilt" ? (
          <>
            {/* Nested Infinite-Zoom Frame Tunnel */}
            <div
              className="relative flex h-56 w-full items-center justify-center overflow-hidden rounded-2xl"
              style={{
                backgroundColor: "#FFFFFF",
                border: "1.5px solid #18181B",
                boxShadow: "4px 4px 0px #18181B",
              }}
            >
              {[0, 1, 2, 3, 4].map((layerIdx) => {
                const cycle = ((frame / fps) * 0.55 + layerIdx * 0.2) % 1;
                const frameScale = interpolate(cycle, [0, 1], [1.18, 0.14]);
                const frameOpacity = interpolate(cycle, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);
                const isCrimson = layerIdx % 2 === 0;

                return (
                  <div
                    key={layerIdx}
                    className="absolute h-44 w-[82%] rounded-xl"
                    style={{
                      border: `${isCrimson ? 3 : 2}px solid ${isCrimson ? "#8B1E24" : "#18181B"}`,
                      backgroundColor: isCrimson
                        ? "rgba(139, 30, 36, 0.04)"
                        : "rgba(24, 24, 27, 0.03)",
                      scale: frameScale,
                      opacity: frameOpacity,
                    }}
                  />
                );
              })}

              {/* Center Focal Reticle */}
              <div
                className="z-10 flex h-12 w-12 items-center justify-center rounded-full"
                style={{
                  backgroundColor: "#18181B",
                  border: "2px solid #8B1E24",
                }}
              >
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 900,
                    fontSize: 22,
                    color: "#FFFFFF",
                  }}
                >
                  ∞
                </span>
              </div>
            </div>

            {/* Compact Horizontal Tag Below Tunnel */}
            <div className="flex w-full items-center justify-between gap-4">
              <div
                className="rounded-xl px-5 py-2.5"
                style={{
                  backgroundColor: "#8B1E24",
                  border: "1.5px solid #18181B",
                  boxShadow: "4px 4px 0px #18181B",
                }}
              >
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 800,
                    fontSize: 20,
                    color: "#FFFFFF",
                  }}
                >
                  1 PAINTING ➔ ENDLESS WORLDS
                </span>
              </div>
              <span
                style={{
                  fontFamily: BODY_FONT,
                  fontWeight: 700,
                  fontSize: 19,
                  color: "#18181B",
                }}
              >
                {footerNote}
              </span>
            </div>
          </>
        ) : accentTheme === "calligrapher" ? (
          <>
            {/* Top Row: Typed Monospace Strip + Custom Stamp */}
            <div className="flex w-full items-center justify-between gap-4">
              <div
                className="flex flex-1 items-center gap-4 rounded-xl px-5 py-3"
                style={{
                  backgroundColor: "#FFFFFF",
                  border: "1.5px solid #18181B",
                  boxShadow: "4px 4px 0px #18181B",
                }}
              >
                <span
                  className="rounded-md px-2.5 py-1"
                  style={{
                    backgroundColor: "#F4F4F2",
                    border: "1.5px solid #18181B",
                    fontFamily: MONO_FONT,
                    fontWeight: 800,
                    fontSize: 14,
                    color: "#18181B",
                  }}
                >
                  TYPED
                </span>
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 700,
                    fontSize: 28,
                    color: "#18181B",
                  }}
                >
                  Hello world
                </span>
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 900,
                    fontSize: 24,
                    color: "#8B1E24",
                  }}
                >
                  ➔
                </span>
              </div>

              <div
                className="shrink-0 rounded-xl px-5 py-3"
                style={{
                  backgroundColor: "#8B1E24",
                  border: "1.5px solid #18181B",
                  boxShadow: "4px 4px 0px #18181B",
                  rotate: "-2deg",
                }}
              >
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 800,
                    fontSize: 20,
                    color: "#FFFFFF",
                  }}
                >
                  STYLE: CUSTOM ✍️
                </span>
              </div>
            </div>

            {/* Bottom Strip: Animated SVG Cursive/Handwritten Stroke */}
            <div
              className="flex h-44 w-full flex-col justify-between rounded-2xl px-7 py-4"
              style={{
                backgroundColor: "#FFFFFF",
                border: "1.5px solid #18181B",
                boxShadow: "4px 4px 0px #18181B",
              }}
            >
              <div className="flex items-center justify-between">
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 800,
                    fontSize: 14,
                    color: "#8B1E24",
                    letterSpacing: "0.08em",
                  }}
                >
                  GENERATED HANDWRITING STROKE
                </span>
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 700,
                    fontSize: 14,
                    color: "#18181B",
                  }}
                >
                  REALISTIC INK
                </span>
              </div>

              <svg
                viewBox="0 0 840 98"
                className="h-24 w-full"
                fill="none"
              >
                {/* Ruled baseline */}
                <line
                  x1="10"
                  y1="76"
                  x2="830"
                  y2="76"
                  stroke="#D8D8D4"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                />
                {/* Handwritten cursive path ("Hello world") */}
                <path
                  d="M36 74 C38 30, 52 14, 54 74 M42 48 C56 44, 72 44, 82 22 C84 52, 82 74, 96 68 C110 62, 118 42, 134 46 C144 48, 138 72, 124 72 C112 72, 114 48, 132 48 C154 48, 166 22, 166 72 C166 74, 178 72, 188 46 C192 22, 194 72, 206 72 C220 72, 224 46, 240 46 C256 46, 258 72, 240 72 C228 72, 232 48, 256 54 M326 42 C330 74, 344 74, 354 48 C362 74, 376 74, 388 42 C398 54, 412 46, 428 46 C444 46, 444 72, 426 72 C412 72, 416 46, 434 48 C452 50, 456 72, 466 48 C474 44, 488 46, 496 68 C502 44, 514 18, 518 72 C522 76, 538 72, 550 54 C562 42, 578 46, 582 70 C566 76, 548 64, 558 48 C568 38, 582 20, 584 74 C586 78, 608 72, 622 60"
                  stroke="#8B1E24"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray={920}
                  strokeDashoffset={scriptDashOffset}
                />
              </svg>
            </div>
          </>
        ) : accentTheme === "babel" ? (
          <>
            {/* Scrolling Character-Matrix Ticker / Index Shelf */}
            <div
              className="flex flex-col gap-3 overflow-hidden rounded-2xl p-5"
              style={{
                backgroundColor: "#18181B",
                border: "1.5px solid #18181B",
                boxShadow: "4px 4px 0px #8B1E24",
              }}
            >
              {/* Row 1 scrolling left */}
              <div className="overflow-hidden whitespace-nowrap">
                <span
                  className="inline-block"
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 600,
                    fontSize: 22,
                    letterSpacing: "0.14em",
                    color: "#71717A",
                    translate: `${scrollLeftX}px 0px`,
                  }}
                >
                  {MATRIX_ROW_1}
                  {MATRIX_ROW_1}
                </span>
              </div>

              {/* Row 2: Crimson Highlight Box Locking Onto "YOUR NAME" */}
              <div className="flex items-center justify-center gap-3 overflow-hidden whitespace-nowrap py-1">
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 600,
                    fontSize: 22,
                    letterSpacing: "0.12em",
                    color: "#71717A",
                  }}
                >
                  k m p x z q
                </span>
                <div
                  className="rounded-lg px-5 py-1.5"
                  style={{
                    backgroundColor: "#8B1E24",
                    border: "2px solid #FFFFFF",
                    opacity: wordLockOpacity,
                    scale: wordLockScale,
                  }}
                >
                  <span
                    style={{
                      fontFamily: MONO_FONT,
                      fontWeight: 900,
                      fontSize: 26,
                      letterSpacing: "0.12em",
                      color: "#FFFFFF",
                    }}
                  >
                    YOUR NAME
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 600,
                    fontSize: 22,
                    letterSpacing: "0.12em",
                    color: "#71717A",
                  }}
                >
                  t v r w , .
                </span>
              </div>

              {/* Row 3 scrolling right */}
              <div className="overflow-hidden whitespace-nowrap">
                <span
                  className="inline-block"
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 600,
                    fontSize: 22,
                    letterSpacing: "0.14em",
                    color: "#71717A",
                    translate: `${scrollRightX}px 0px`,
                  }}
                >
                  {MATRIX_ROW_3}
                  {MATRIX_ROW_3}
                </span>
              </div>
            </div>

            {/* Tag Strip Below Shelf */}
            <div className="flex w-full items-center justify-between gap-4">
              <div
                className="rounded-xl px-5 py-2.5"
                style={{
                  backgroundColor: "#FFFFFF",
                  border: "1.5px solid #18181B",
                  boxShadow: "4px 4px 0px #18181B",
                }}
              >
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 800,
                    fontSize: 19,
                    color: "#18181B",
                  }}
                >
                  3,200-CHAR PAGES
                </span>
              </div>
              <div
                className="rounded-xl px-5 py-2.5"
                style={{
                  backgroundColor: "#8B1E24",
                  border: "1.5px solid #18181B",
                  boxShadow: "4px 4px 0px #18181B",
                }}
              >
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 800,
                    fontSize: 19,
                    color: "#FFFFFF",
                  }}
                >
                  EVERY COMBO EXISTS 📚
                </span>
              </div>
            </div>
          </>
        ) : (
          /* Fallback clean editorial B-roll bar below card for earlier website themes */
          <div
            className="flex w-full items-center justify-between rounded-2xl px-6 py-4"
            style={{
              backgroundColor: "#FFFFFF",
              border: "1.5px solid #18181B",
              boxShadow: "4px 4px 0px #18181B",
            }}
          >
            <span
              style={{
                fontFamily: BODY_FONT,
                fontWeight: 700,
                fontSize: 22,
                color: "#18181B",
              }}
            >
              {footerNote}
            </span>
            <span
              className="rounded-lg px-4 py-1.5"
              style={{
                backgroundColor: "#8B1E24",
                fontFamily: MONO_FONT,
                fontWeight: 800,
                fontSize: 16,
                color: "#FFFFFF",
              }}
            >
              VERIFIED TOOL
            </span>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

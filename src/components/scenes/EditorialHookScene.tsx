import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";

export type EditorialSearchTarget = {
  num: string;
  domain: string;
  label: string;
  start: number;
  end: number;
};

const DEFAULT_SEARCH_TARGETS: EditorialSearchTarget[] = [
  { num: "01", domain: "weavesilk.com", label: "SILK ART", start: 18, end: 52 },
  {
    num: "02",
    domain: "musiclab.chromeexperiments.com",
    label: "MUSIC LAB",
    start: 52,
    end: 84,
  },
  {
    num: "03",
    domain: "autosaved.org/spritecraft",
    label: "PIXEL ART",
    start: 84,
    end: 118,
  },
];

const SEQUENCER_GRID = [
  ["#8B1E24", "#D8D8D4", "#0284C7", "#D8D8D4"],
  ["#D8D8D4", "#F59E0B", "#D8D8D4", "#10B981"],
  ["#18181B", "#D8D8D4", "#8B1E24", "#D8D8D4"],
  ["#D8D8D4", "#0284C7", "#D8D8D4", "#F59E0B"],
] as const;

const MINECRAFT_MOSAIC = [
  ["#78350F", "#15803D", "#16A34A", "#15803D", "#16A34A", "#78350F"],
  ["#92400E", "#16A34A", "#22C55E", "#15803D", "#16A34A", "#57534E"],
  ["#78716C", "#57534E", "#8B1E24", "#78716C", "#57534E", "#44403C"],
  ["#44403C", "#78716C", "#57534E", "#8B1E24", "#44403C", "#57534E"],
] as const;

export type EditorialHookVariant = "creative" | "missing" | "bizarre";

export type EditorialHookSceneProps = {
  stampText?: string;
  eyebrowText?: string;
  headlinePrefix?: string;
  headlineAccent?: string;
  headlineSuffix?: string;
  searchTargets?: EditorialSearchTarget[];
  subtitleLine?: string;
  variant?: EditorialHookVariant;
};

export const EditorialHookScene: React.FC<EditorialHookSceneProps> = ({
  stampText = "[3] CREATIVE MAGIC",
  eyebrowText = "CREATIVE LABS // WEB TOOLS",
  headlinePrefix = "THESE WEBSITES ARE ",
  headlineAccent = "INSANELY COOL!",
  headlineSuffix = "",
  searchTargets = DEFAULT_SEARCH_TARGETS,
  subtitleLine = "weavesilk.com • musiclab.chromeexperiments.com • autosaved.org/spritecraft",
  variant = "creative",
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const settleSpring = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 220, mass: 0.8 },
  });

  const headerScale = interpolate(settleSpring, [0, 1], [1.03, 1]);
  const zoomDrift = interpolate(
    frame,
    [0, Math.max(durationInFrames, 2)],
    [1.0, 1.04],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  // Smooth continuous parallax drifts for the 3 staggered paper-cutout tiles
  const driftA = Math.sin((frame / fps) * 2.1) * 8;
  const driftB = Math.cos((frame / fps) * 1.9 + 0.8) * 9;
  const driftC = Math.sin((frame / fps) * 2.3 + 1.7) * 7;

  const activeStepCol = Math.floor((frame / fps) * 4) % 4;

  const activeTargetIndex = Math.max(
    0,
    searchTargets.findIndex(
      (target, idx) =>
        (frame >= target.start && frame < target.end) ||
        (idx === searchTargets.length - 1 && frame >= target.start),
    ),
  );
  const activeTarget = searchTargets[activeTargetIndex] ?? searchTargets[0];

  return (
    <AbsoluteFill className="overflow-hidden">
      {/* Upper Header + Compact Search Bar */}
      <div
        className="absolute inset-x-0 z-20 flex flex-col items-start gap-3.5 px-10"
        style={{ top: 112 }}
      >
        {/* Top Editorial Crimson Stamp — visible at opacity 1 from Frame 0 */}
        <div
          className="rounded-lg px-5 py-2"
          style={{
            backgroundColor: "#8B1E24",
            border: "1.5px solid #18181B",
            boxShadow: "4px 4px 0px #18181B",
            opacity: 1,
            scale: headerScale,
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
            {stampText}
          </span>
        </div>

        {/* Compact Charcoal Headline Card — visible at opacity 1 from Frame 0 */}
        <div
          className="w-full rounded-2xl px-7 py-5"
          style={{
            backgroundColor: "#FFFFFF",
            border: "1.5px solid #18181B",
            boxShadow: "4px 4px 0px #18181B",
            opacity: 1,
            scale: headerScale,
          }}
        >
          <span
            style={{
              fontFamily: MONO_FONT,
              fontWeight: 700,
              fontSize: 15,
              letterSpacing: "0.08em",
              color: "#8B1E24",
            }}
          >
            {eyebrowText}
          </span>

          <h1
            className="m-0 mt-1.5"
            style={{
              fontFamily: DISPLAY_FONT,
              fontWeight: 900,
              fontSize: 52,
              lineHeight: 1.04,
              letterSpacing: "-0.03em",
              color: "#18181B",
            }}
          >
            {headlinePrefix}
            <span style={{ color: "#8B1E24" }}>{headlineAccent}</span>
            {headlineSuffix}
          </h1>
        </div>

        {/* Compact Editorial Search Bar — visible at opacity 1 from Frame 0 */}
        <div
          className="flex w-full items-center gap-3.5 rounded-xl px-4 py-3"
          style={{
            backgroundColor: "#FFFFFF",
            border: "1.5px solid #18181B",
            boxShadow: "4px 4px 0px #18181B",
            opacity: 1,
          }}
        >
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
            style={{
              backgroundColor: "#F4F4F2",
              border: "1.5px solid #18181B",
            }}
          >
            <svg width="22" height="22" viewBox="0 0 28 28" fill="none">
              <circle cx="12" cy="12" r="7.5" stroke="#18181B" strokeWidth="2.5" />
              <circle cx="12" cy="12" r="3" stroke="#8B1E24" strokeWidth="1.8" />
              <line
                x1="17.8"
                y1="17.8"
                x2="24"
                y2="24"
                stroke="#18181B"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="flex min-w-0 flex-1 flex-col">
            <span
              className="truncate"
              style={{
                fontFamily: MONO_FONT,
                fontWeight: 800,
                fontSize: activeTarget.domain.length > 24 ? 21 : 25,
                color: "#18181B",
              }}
            >
              {activeTarget.domain}
            </span>
            <span
              className="truncate"
              style={{
                fontFamily: BODY_FONT,
                fontWeight: 600,
                fontSize: 14,
                color: "#8B1E24",
              }}
            >
              {subtitleLine}
            </span>
          </div>

          <span
            className="shrink-0 rounded-md px-3 py-1"
            style={{
              backgroundColor: "#8B1E24",
              fontFamily: MONO_FONT,
              fontWeight: 800,
              fontSize: 13,
              color: "#FFFFFF",
            }}
          >
            {activeTarget.label}
          </span>
        </div>
      </div>

      {/* Hand-Drawn Crimson Connector Arrows Across Middle Canvas */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1080 1920"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        fill="none"
      >
        {/* Arrow 1 -> 2 */}
        <path
          d="M 485 650 Q 590 615 660 715"
          stroke="#8B1E24"
          strokeWidth="4"
          strokeDasharray="10 8"
          strokeDashoffset={-frame * 0.8}
          strokeLinecap="round"
        />
        <path
          d="M 642 707 L 664 717 L 656 693"
          stroke="#8B1E24"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Arrow 2 -> 3 */}
        <path
          d="M 650 995 Q 585 1065 510 1085"
          stroke="#8B1E24"
          strokeWidth="4"
          strokeDasharray="10 8"
          strokeDashoffset={-frame * 0.8}
          strokeLinecap="round"
        />
        <path
          d="M 526 1070 L 505 1087 L 528 1099"
          stroke="#8B1E24"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Tile 1 (Left, -4deg) */}
      <div
        className="absolute z-20 rounded-2xl p-3.5"
        style={{
          top: 545,
          left: 46,
          width: 470,
          backgroundColor: "#FFFFFF",
          border: "1.5px solid #18181B",
          boxShadow: "5px 5px 0px #18181B",
          rotate: "-4deg",
          translate: `0px ${driftA}px`,
          scale: zoomDrift,
          opacity: 1,
        }}
      >
        {variant === "bizarre" ? (
          <>
            <div
              className="flex h-44 w-full flex-col items-center justify-center gap-2 rounded-xl px-5"
              style={{
                backgroundColor: "#18181B",
                border: "1.5px solid #18181B",
              }}
            >
              <svg width="240" height="115" viewBox="0 0 240 115" fill="none">
                <rect x="16" y="8" width="208" height="98" rx="10" stroke="#FFFFFF" strokeWidth="2.5" strokeOpacity="0.45" />
                <rect x="44" y="21" width="152" height="72" rx="8" stroke="#FFFFFF" strokeWidth="2.5" strokeOpacity="0.75" />
                <rect x="72" y="34" width="96" height="46" rx="6" stroke="#8B1E24" strokeWidth="3.5" />
                <circle cx="120" cy="57" r="7" fill="#FFFFFF" />
              </svg>
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 700,
                  fontSize: 15,
                  color: "#D8D8D4",
                }}
              >
                ∞ INFINITE ZOOM
              </span>
            </div>
            <div className="mt-2.5 flex items-center justify-between px-1">
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 800,
                  fontSize: 17,
                  color: "#18181B",
                }}
              >
                ZOOMQUILT • INFINITE ART
              </span>
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 700,
                  fontSize: 14,
                  color: "#8B1E24",
                }}
              >
                01 // ART
              </span>
            </div>
          </>
        ) : variant === "missing" ? (
          <>
            <div
              className="flex h-44 w-full flex-col items-center justify-center gap-3 rounded-xl px-5"
              style={{
                backgroundColor: "#18181B",
                border: "1.5px solid #18181B",
              }}
            >
              <div className="flex items-center gap-3">
                <span
                  className="rounded-lg px-3 py-1.5"
                  style={{
                    backgroundColor: "#8B1E24",
                    fontFamily: MONO_FONT,
                    fontWeight: 800,
                    fontSize: 18,
                    color: "#FFFFFF",
                  }}
                >
                  BLOCKED 🔒
                </span>
                <span style={{ fontFamily: MONO_FONT, fontWeight: 900, fontSize: 24, color: "#FFFFFF" }}>
                  ➔
                </span>
                <span
                  className="rounded-lg px-3 py-1.5"
                  style={{
                    backgroundColor: "#FFFFFF",
                    fontFamily: MONO_FONT,
                    fontWeight: 800,
                    fontSize: 18,
                    color: "#18181B",
                  }}
                >
                  ACCESS ✓
                </span>
              </div>
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 700,
                  fontSize: 16,
                  color: "#D8D8D4",
                }}
              >
                PASTE URL • ZERO VPN
              </span>
            </div>
            <div className="mt-2.5 flex items-center justify-between px-1">
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 800,
                  fontSize: 18,
                  color: "#18181B",
                }}
              >
                PROXYIUM • WEB PROXY
              </span>
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 700,
                  fontSize: 14,
                  color: "#8B1E24",
                }}
              >
                01 // PROXY
              </span>
            </div>
          </>
        ) : (
          <>
            <div
              className="flex h-44 w-full items-center justify-center overflow-hidden rounded-xl"
              style={{
                backgroundColor: "#18181B",
                border: "1.5px solid #18181B",
              }}
            >
              <svg width="360" height="160" viewBox="0 0 360 160" fill="none">
                <path
                  d="M180 80 C120 15, 45 35, 35 80 C45 125, 120 145, 180 80 Z"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  strokeOpacity="0.85"
                />
                <path
                  d="M180 80 C240 15, 315 35, 325 80 C315 125, 240 145, 180 80 Z"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  strokeOpacity="0.85"
                />
                <path
                  d="M180 80 C140 30, 80 50, 72 80 C80 110, 140 130, 180 80 Z"
                  stroke="#8B1E24"
                  strokeWidth="3.5"
                />
                <path
                  d="M180 80 C220 30, 280 50, 288 80 C280 110, 220 130, 180 80 Z"
                  stroke="#8B1E24"
                  strokeWidth="3.5"
                />
                <circle cx="180" cy="80" r="9" fill="#FFFFFF" />
              </svg>
            </div>
            <div className="mt-2.5 flex items-center justify-between px-1">
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 800,
                  fontSize: 18,
                  color: "#18181B",
                }}
              >
                SILK • ART
              </span>
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 700,
                  fontSize: 14,
                  color: "#8B1E24",
                }}
              >
                01 // SYMMETRY
              </span>
            </div>
          </>
        )}
      </div>

      {/* Tile 2 (Center-Right, +3deg) */}
      <div
        className="absolute z-20 rounded-2xl p-3.5"
        style={{
          top: 695,
          right: 44,
          width: 470,
          backgroundColor: "#FFFFFF",
          border: "1.5px solid #18181B",
          boxShadow: "5px 5px 0px #18181B",
          rotate: "3deg",
          translate: `0px ${driftB}px`,
          scale: zoomDrift,
          opacity: 1,
        }}
      >
        {variant === "bizarre" ? (
          <>
            <div
              className="flex h-36 w-full flex-col items-center justify-center gap-2 rounded-xl px-4"
              style={{
                backgroundColor: "#F4F4F2",
                border: "1.5px solid #18181B",
              }}
            >
              <svg width="340" height="74" viewBox="0 0 340 74" fill="none">
                <line x1="16" y1="54" x2="324" y2="54" stroke="#D8D8D4" strokeWidth="2" />
                <path
                  d="M28 48 C40 18, 52 56, 66 42 C78 28, 84 54, 98 44 C112 34, 126 18, 134 50 C142 30, 158 56, 174 42 C188 26, 202 52, 222 40 C244 26, 260 54, 286 38 C298 30, 308 46, 316 42"
                  stroke="#8B1E24"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span style={{ fontFamily: MONO_FONT, fontWeight: 700, fontSize: 14, color: "#18181B" }}>
                TEXT ➔ REAL INK SCRIPT
              </span>
            </div>
            <div className="mt-2.5 flex items-center justify-between px-1">
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 800,
                  fontSize: 14,
                  color: "#18181B",
                }}
              >
                CALLIGRAPHER AI • HANDWRITING
              </span>
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 700,
                  fontSize: 13,
                  color: "#8B1E24",
                }}
              >
                02 // INK
              </span>
            </div>
          </>
        ) : variant === "missing" ? (
          <>
            <div
              className="flex flex-col gap-2.5 rounded-xl p-4"
              style={{
                backgroundColor: "#F4F4F2",
                border: "1.5px solid #18181B",
              }}
            >
              <div className="flex items-center justify-between rounded-lg bg-white px-3.5 py-2" style={{ border: "1.5px solid #18181B" }}>
                <span style={{ fontFamily: MONO_FONT, fontWeight: 700, fontSize: 16, color: "#18181B", textDecoration: "line-through" }}>
                  PAID APPS
                </span>
                <span style={{ fontFamily: MONO_FONT, fontWeight: 800, fontSize: 16, color: "#8B1E24" }}>
                  $29/mo ❌
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-[#18181B] px-3.5 py-2">
                <span style={{ fontFamily: MONO_FONT, fontWeight: 800, fontSize: 16, color: "#FFFFFF" }}>
                  OPEN SOURCE
                </span>
                <span style={{ fontFamily: MONO_FONT, fontWeight: 800, fontSize: 16, color: "#FFFFFF" }}>
                  FREE ✓
                </span>
              </div>
            </div>
            <div className="mt-2.5 flex items-center justify-between px-1">
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 800,
                  fontSize: 15,
                  color: "#18181B",
                }}
              >
                OPENALTERNATIVE • FREE APPS
              </span>
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 700,
                  fontSize: 14,
                  color: "#8B1E24",
                }}
              >
                02 // OSS
              </span>
            </div>
          </>
        ) : (
          <>
            <div
              className="grid grid-cols-4 gap-2 rounded-xl p-3.5"
              style={{
                backgroundColor: "#F4F4F2",
                border: "1.5px solid #18181B",
              }}
            >
              {SEQUENCER_GRID.map((row, rIdx) =>
                row.map((cellColor, cIdx) => {
                  const isPlayhead = cIdx === activeStepCol;
                  return (
                    <div
                      key={`${rIdx}-${cIdx}`}
                      className="h-9 rounded-md"
                      style={{
                        backgroundColor: cellColor,
                        border: isPlayhead
                          ? "2px solid #18181B"
                          : "1px solid rgba(24, 24, 27, 0.25)",
                        scale: isPlayhead ? 1.06 : 1,
                      }}
                    />
                  );
                }),
              )}
            </div>
            <div className="mt-2.5 flex items-center justify-between px-1">
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 800,
                  fontSize: 18,
                  color: "#18181B",
                }}
              >
                MUSIC LAB • BEATS
              </span>
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 700,
                  fontSize: 14,
                  color: "#8B1E24",
                }}
              >
                02 // 4×4 SYNTH
              </span>
            </div>
          </>
        )}
      </div>

      {/* Tile 3 (Lower-Left, -2deg) */}
      <div
        className="absolute z-20 rounded-2xl p-3.5"
        style={{
          top: 1015,
          left: 72,
          width: 500,
          backgroundColor: "#FFFFFF",
          border: "1.5px solid #18181B",
          boxShadow: "5px 5px 0px #18181B",
          rotate: "-2deg",
          translate: `0px ${driftC}px`,
          scale: zoomDrift,
          opacity: 1,
        }}
      >
        {variant === "bizarre" ? (
          <>
            <div
              className="flex flex-col gap-2 rounded-xl p-4"
              style={{
                backgroundColor: "#18181B",
                border: "1.5px solid #18181B",
              }}
            >
              <span style={{ fontFamily: MONO_FONT, fontWeight: 600, fontSize: 14, color: "#71717A" }}>
                xqvj mkz plw... btrq wznk...
              </span>
              <span
                className="rounded-md px-3 py-1"
                style={{
                  backgroundColor: "#8B1E24",
                  fontFamily: MONO_FONT,
                  fontWeight: 800,
                  fontSize: 17,
                  color: "#FFFFFF",
                }}
              >
                ...YOUR EXACT THOUGHT FOUND...
              </span>
              <span style={{ fontFamily: MONO_FONT, fontWeight: 600, fontSize: 14, color: "#71717A" }}>
                dflk zmr pqy... htgv wnxc...
              </span>
            </div>
            <div className="mt-2.5 flex items-center justify-between px-1">
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 800,
                  fontSize: 14,
                  color: "#18181B",
                }}
              >
                LIBRARY OF BABEL • EVERY SENTENCE
              </span>
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 700,
                  fontSize: 13,
                  color: "#8B1E24",
                }}
              >
                03 // HEX
              </span>
            </div>
          </>
        ) : variant === "missing" ? (
          <>
            <div
              className="flex flex-col gap-3 rounded-xl p-4"
              style={{
                backgroundColor: "#18181B",
                border: "1.5px solid #18181B",
              }}
            >
              <div className="flex items-center justify-between border-b border-white/20 pb-2">
                <span style={{ fontFamily: MONO_FONT, fontWeight: 700, fontSize: 14, color: "#D8D8D4" }}>
                  SCENE SEARCH // 🎬 FILM DB
                </span>
                <span style={{ fontFamily: MONO_FONT, fontWeight: 800, fontSize: 13, color: "#8B1E24", backgroundColor: "#FFFFFF", padding: "2px 8px", borderRadius: 6 }}>
                  MATCH FOUND
                </span>
              </div>
              <div className="rounded-lg bg-white/10 px-4 py-3">
                <span style={{ fontFamily: MONO_FONT, fontWeight: 800, fontSize: 22, color: "#FFFFFF" }}>
                  &ldquo;Show me the money!&rdquo;
                </span>
              </div>
            </div>
            <div className="mt-2.5 flex items-center justify-between px-1">
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 800,
                  fontSize: 18,
                  color: "#18181B",
                }}
              >
                PLAYPHRASE • MOVIE CLIPS
              </span>
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 700,
                  fontSize: 14,
                  color: "#8B1E24",
                }}
              >
                03 // CLIPS
              </span>
            </div>
          </>
        ) : (
          <>
            <div
              className="grid grid-cols-6 gap-1.5 rounded-xl p-3"
              style={{
                backgroundColor: "#18181B",
                border: "1.5px solid #18181B",
              }}
            >
              {MINECRAFT_MOSAIC.map((row, rIdx) =>
                row.map((blockColor, cIdx) => (
                  <div
                    key={`${rIdx}-${cIdx}`}
                    className="h-9 rounded-sm"
                    style={{
                      backgroundColor: blockColor,
                      border: "1px solid rgba(255, 255, 255, 0.22)",
                    }}
                  />
                )),
              )}
            </div>
            <div className="mt-2.5 flex items-center justify-between px-1">
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 800,
                  fontSize: 18,
                  color: "#18181B",
                }}
              >
                SPRITECRAFT • 8-BIT
              </span>
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 700,
                  fontSize: 14,
                  color: "#8B1E24",
                }}
              >
                03 // BLOCKS
              </span>
            </div>
          </>
        )}
      </div>
    </AbsoluteFill>
  );
};

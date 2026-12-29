import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";
import { CyberBrowserWindow } from "./CyberBrowserWindow";

const STARS = [
  { x: 90, y: 210, r: 3 },
  { x: 240, y: 140, r: 4 },
  { x: 460, y: 310, r: 3 },
  { x: 780, y: 190, r: 4 },
  { x: 920, y: 420, r: 3 },
  { x: 140, y: 780, r: 3 },
  { x: 860, y: 920, r: 4 },
  { x: 310, y: 1120, r: 3 },
  { x: 740, y: 1180, r: 3 },
] as const;

export const ScaleOfUniverseScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 210 },
  });

  // Logarithmic exponent glides continuously from -15 to +26 across frames 44..196
  const exponent = Math.round(
    interpolate(frame, [44, 196], [-15, 26], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const rulerProgress = interpolate(frame, [44, 196], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Stage transitions (Zooming OUT smoothly):
  // Stage 1: Atom (frames 0..86)
  // Stage 2: Human Hand (frames 80..124)
  // Stage 3: Planet Earth (frames 118..162)
  // Stage 4: Observable Galaxy (frames 156..230)
  const atomScale = interpolate(frame, [42, 86], [1.1, 0.16], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const atomOpacity = interpolate(frame, [74, 88], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const handScale = interpolate(frame, [76, 124], [1.45, 0.22], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const handOpacity = interpolate(frame, [76, 88, 114, 126], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const earthScale = interpolate(frame, [114, 162], [1.35, 0.22], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const earthOpacity = interpolate(frame, [114, 128, 152, 164], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const galaxyScale = interpolate(frame, [152, 220], [1.28, 0.88], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const galaxyOpacity = interpolate(frame, [152, 166], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const activeStage =
    frame >= 156
      ? { label: "🌌 Observable Galaxy", scaleText: "10²⁶ m", color: "#C084FC" }
      : frame >= 118
        ? { label: "🌍 Planet Earth", scaleText: "10⁷ m", color: "#38BDF8" }
        : frame >= 80
          ? { label: "✋ Human Hand", scaleText: "10⁻¹ m", color: "#FFE047" }
          : { label: "⚛️ Atom", scaleText: "10⁻¹⁵ m", color: "#00FF9D" };

  return (
    <AbsoluteFill
      className="overflow-hidden"
      style={{
        background:
          "linear-gradient(155deg, #040711 0%, #160D2B 68%, #070914 100%)",
      }}
    >
      {/* Subtle Starfield Parallax */}
      {STARS.map((star, idx) => {
        const driftX = interpolate(frame, [0, 230], [0, (idx % 2 === 0 ? -1 : 1) * 28]);
        return (
          <div
            key={idx}
            aria-hidden="true"
            className="pointer-events-none absolute rounded-full bg-white"
            style={{
              left: star.x,
              top: star.y,
              width: star.r * 2,
              height: star.r * 2,
              opacity: 0.45,
              translate: `${driftX}px 0px`,
            }}
          />
        );
      })}

      <div
        className="absolute inset-x-0 flex flex-col items-center px-12"
        style={{ top: 135 }}
      >
        {/* Top Site Badge */}
        <div
          className="mb-6 rounded-full px-7 py-3"
          style={{
            backgroundColor: "rgba(192, 132, 252, 0.16)",
            border: "2px solid #C084FC",
            boxShadow: "0 0 28px rgba(192, 132, 252, 0.36)",
            scale: interpolate(headerSpring, [0, 1], [0.85, 1]),
          }}
        >
          <span
            style={{
              fontFamily: MONO_FONT,
              fontWeight: 800,
              fontSize: 22,
              letterSpacing: "0.08em",
              color: "#E9D5FF",
            }}
          >
            #03 // SCALE OF THE UNIVERSE
          </span>
        </div>

        <CyberBrowserWindow
          url="htwins.net/scale2"
          tabLabel="COSMIC ZOOM"
          typingStartFrame={4}
          typingEndFrame={34}
          accentColor="#C084FC"
        >
          <div className="flex flex-col gap-5 p-8" style={{ height: 940 }}>
            {/* Continuous Zoom-Out Simulation Canvas */}
            <div
              className="relative flex flex-1 items-center justify-center overflow-hidden rounded-3xl"
              style={{
                background:
                  "radial-gradient(circle at 50% 50%, rgba(88, 28, 135, 0.34) 0%, #03050C 78%)",
                border: "2px solid rgba(192, 132, 252, 0.35)",
              }}
            >
              {/* Top Scale Pill */}
              <div
                className="absolute top-6 left-1/2 -translate-x-1/2 rounded-2xl px-7 py-3"
                style={{
                  backgroundColor: "rgba(9, 13, 22, 0.9)",
                  border: `2px solid ${activeStage.color}`,
                }}
              >
                <span
                  style={{
                    fontFamily: DISPLAY_FONT,
                    fontWeight: 900,
                    fontSize: 30,
                    color: "#FFFFFF",
                    whiteSpace: "nowrap",
                  }}
                >
                  {activeStage.label}
                </span>
              </div>

              {/* 1. Atom Visual */}
              {atomOpacity > 0.01 ? (
                <div
                  className="absolute flex items-center justify-center"
                  style={{ opacity: atomOpacity, scale: atomScale }}
                >
                  <svg width="340" height="340" viewBox="0 0 340 340" fill="none">
                    <ellipse
                      cx="170"
                      cy="170"
                      rx="140"
                      ry="52"
                      stroke="#00FF9D"
                      strokeWidth="4"
                      transform="rotate(28 170 170)"
                    />
                    <ellipse
                      cx="170"
                      cy="170"
                      rx="140"
                      ry="52"
                      stroke="#38BDF8"
                      strokeWidth="4"
                      transform="rotate(-28 170 170)"
                    />
                    <ellipse
                      cx="170"
                      cy="170"
                      rx="140"
                      ry="52"
                      stroke="#C084FC"
                      strokeWidth="4"
                      transform="rotate(90 170 170)"
                    />
                    <circle cx="170" cy="170" r="26" fill="#00FF9D" />
                  </svg>
                </div>
              ) : null}

              {/* 2. Human Hand Visual */}
              {handOpacity > 0.01 ? (
                <div
                  className="absolute flex flex-col items-center justify-center"
                  style={{ opacity: handOpacity, scale: handScale }}
                >
                  <span style={{ fontSize: 220, lineHeight: 1 }}>✋</span>
                </div>
              ) : null}

              {/* 3. Planet Earth Visual */}
              {earthOpacity > 0.01 ? (
                <div
                  className="absolute flex items-center justify-center"
                  style={{ opacity: earthOpacity, scale: earthScale }}
                >
                  <svg width="340" height="340" viewBox="0 0 340 340" fill="none">
                    <circle
                      cx="170"
                      cy="170"
                      r="138"
                      fill="#0EA5E9"
                      fillOpacity="0.28"
                      stroke="#38BDF8"
                      strokeWidth="6"
                    />
                    <path
                      d="M110 100 Q150 85 180 120 Q210 155 170 190 Q125 220 98 168 Z"
                      fill="#00FF9D"
                      fillOpacity="0.65"
                    />
                    <path
                      d="M210 175 Q255 160 270 205 Q245 255 200 245 Z"
                      fill="#00FF9D"
                      fillOpacity="0.65"
                    />
                  </svg>
                </div>
              ) : null}

              {/* 4. Observable Galaxy Visual */}
              {galaxyOpacity > 0.01 ? (
                <div
                  className="absolute flex items-center justify-center"
                  style={{
                    opacity: galaxyOpacity,
                    scale: galaxyScale,
                    rotate: `${(frame - 152) * 0.65}deg`,
                  }}
                >
                  <svg width="420" height="420" viewBox="0 0 420 420" fill="none">
                    <circle
                      cx="210"
                      cy="210"
                      r="175"
                      stroke="rgba(192, 132, 252, 0.25)"
                      strokeWidth="2"
                      strokeDasharray="10 10"
                    />
                    <path
                      d="M210 210 C250 160 320 170 350 225 C310 140 220 110 165 155"
                      stroke="#C084FC"
                      strokeWidth="12"
                      strokeLinecap="round"
                    />
                    <path
                      d="M210 210 C170 260 100 250 70 195 C110 280 200 310 255 265"
                      stroke="#38BDF8"
                      strokeWidth="12"
                      strokeLinecap="round"
                    />
                    <circle cx="210" cy="210" r="28" fill="#FFE047" />
                  </svg>
                </div>
              ) : null}
            </div>

            {/* Bottom Logarithmic Scale Ruler (10^-15 m -> 10^26 m) */}
            <div
              className="flex flex-col gap-3 rounded-2xl p-6"
              style={{
                backgroundColor: "#060914",
                border: "2px solid rgba(192, 132, 252, 0.42)",
              }}
            >
              <div className="flex items-center justify-between">
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 800,
                    fontSize: 18,
                    color: "#94A3B8",
                  }}
                >
                  10⁻¹⁵ m (PARTICLE)
                </span>
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 900,
                    fontSize: 26,
                    color: activeStage.color,
                  }}
                >
                  10^{exponent} m
                </span>
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 800,
                    fontSize: 18,
                    color: "#94A3B8",
                  }}
                >
                  10²⁶ m (UNIVERSE)
                </span>
              </div>

              <div className="relative h-5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${rulerProgress}%`,
                    background:
                      "linear-gradient(90deg, #00FF9D 0%, #FFE047 35%, #38BDF8 68%, #C084FC 100%)",
                  }}
                />
              </div>
            </div>
          </div>
        </CyberBrowserWindow>
      </div>
    </AbsoluteFill>
  );
};


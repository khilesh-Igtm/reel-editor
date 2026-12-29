import React from "react";
import {
  AbsoluteFill,
  interpolate,
  interpolateColors,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";
import { CyberBrowserWindow } from "./CyberBrowserWindow";

const CREATURES = [
  {
    name: "Giant Squid",
    icon: "🦑",
    depth: "1,200m",
    zone: "MIDNIGHT ZONE",
    accent: "#38BDF8",
  },
  {
    name: "Anglerfish",
    icon: "🐡",
    depth: "2,500m",
    zone: "BIOLUMINESCENT",
    accent: "#FBBF24",
  },
  {
    name: "Mariana Trench",
    icon: "🌊",
    depth: "10,924m",
    zone: "DEEPEST POINT",
    accent: "#00FF9D",
  },
] as const;

const BUBBLES = [
  { x: 100, speed: 6, r: 12 },
  { x: 260, speed: 4.5, r: 8 },
  { x: 480, speed: 5.5, r: 14 },
  { x: 760, speed: 6.5, r: 10 },
  { x: 950, speed: 5, r: 16 },
] as const;

export const DeepSeaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 210 },
  });

  // Dynamic ocean-depth background darkening: turquoise (#0369A1) -> twilight (#0C2D48) -> midnight abyss (#020813)
  const bgTop = interpolateColors(
    frame,
    [0, 110, 210],
    ["#0369A1", "#0C2D48", "#020813"],
  );
  const bgBottom = interpolateColors(
    frame,
    [0, 110, 210],
    ["#0E7490", "#071A2F", "#01040A"],
  );

  // Depth Meter ticks smoothly: 100m -> 2,500m -> 10,924m
  const depthMeters = Math.round(
    interpolate(frame, [20, 115, 195], [100, 2500, 10924], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  // Creature list scrolls upward smoothly as you descend
  const scrollY = interpolate(frame, [20, 195], [0, -340], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const isMarianaReached = frame >= 180;

  return (
    <AbsoluteFill
      className="overflow-hidden"
      style={{
        background: `linear-gradient(180deg, ${bgTop} 0%, ${bgBottom} 100%)`,
      }}
    >
      {/* Rising Bioluminescent Bubbles */}
      {BUBBLES.map((b, idx) => {
        const y = 1920 - ((frame * b.speed + idx * 340) % 2000);
        return (
          <div
            key={idx}
            aria-hidden="true"
            className="pointer-events-none absolute rounded-full"
            style={{
              left: b.x,
              top: y,
              width: b.r * 2,
              height: b.r * 2,
              border: "2px solid rgba(125, 211, 252, 0.45)",
              backgroundColor: "rgba(56, 189, 248, 0.14)",
            }}
          />
        );
      })}

      <div
        className="absolute inset-x-0 flex flex-col items-center px-12"
        style={{ top: 140 }}
      >
        <div
          className="mb-6 rounded-full px-7 py-3"
          style={{
            backgroundColor: "rgba(56, 189, 248, 0.16)",
            border: "2px solid #38BDF8",
            boxShadow: "0 0 26px rgba(56, 189, 248, 0.34)",
            scale: interpolate(headerSpring, [0, 1], [0.85, 1]),
          }}
        >
          <span
            style={{
              fontFamily: MONO_FONT,
              fontWeight: 800,
              fontSize: 22,
              letterSpacing: "0.08em",
              color: "#7DD3FC",
            }}
          >
            #02 // THE DEEP SEA
          </span>
        </div>

        <CyberBrowserWindow
          url="neal.fun/deep-sea"
          tabLabel="OCEAN DEPTH"
          typingStartFrame={4}
          typingEndFrame={30}
          accentColor="#38BDF8"
        >
          <div
            className="relative flex flex-col gap-5 p-7"
            style={{
              height: 950,
              background: `linear-gradient(180deg, ${bgTop}CC 0%, ${bgBottom}F2 100%)`,
            }}
          >
            {/* Live Depth Meter Header */}
            <div
              className="flex items-center justify-between rounded-2xl px-6 py-5"
              style={{
                backgroundColor: "rgba(2, 8, 19, 0.85)",
                border: `2px solid ${isMarianaReached ? "#00FF9D" : "#38BDF8"}`,
              }}
            >
              <div className="flex flex-col">
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 700,
                    fontSize: 17,
                    color: isMarianaReached ? "#00FF9D" : "#7DD3FC",
                  }}
                >
                  {isMarianaReached ? "BOTTOM REACHED ✓" : "SCROLLING DOWN ↓"}
                </span>
                <span
                  style={{
                    fontFamily: DISPLAY_FONT,
                    fontWeight: 900,
                    fontSize: 52,
                    lineHeight: 1.05,
                    color: "#FFFFFF",
                  }}
                >
                  {depthMeters.toLocaleString()}m
                </span>
              </div>

              <div className="text-right">
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 700,
                    fontSize: 17,
                    color: "#94A3B8",
                  }}
                >
                  PRESSURE
                </div>
                <div
                  style={{
                    fontFamily: DISPLAY_FONT,
                    fontWeight: 800,
                    fontSize: 28,
                    color: "#FFE047",
                  }}
                >
                  {Math.max(10, Math.round(depthMeters / 10)).toLocaleString()} ATM
                </div>
              </div>
            </div>

            {/* Scrolling Creature Silhouette Cards */}
            <div className="relative flex-1 overflow-hidden rounded-2xl p-3">
              <div
                className="flex flex-col gap-6"
                style={{ translate: `0px ${scrollY}px` }}
              >
                {CREATURES.map((c) => (
                  <div
                    key={c.name}
                    className="flex items-center justify-between rounded-3xl px-8 py-9"
                    style={{
                      backgroundColor: "rgba(2, 8, 19, 0.82)",
                      border: `2px solid ${c.accent}77`,
                      boxShadow: `0 0 28px ${c.accent}22`,
                    }}
                  >
                    <div className="flex items-center gap-6">
                      <div
                        className="flex h-24 w-24 items-center justify-center rounded-2xl"
                        style={{
                          backgroundColor: `${c.accent}1C`,
                          border: `2px solid ${c.accent}`,
                          fontSize: 52,
                        }}
                      >
                        {c.icon}
                      </div>
                      <div className="flex flex-col gap-1">
                        <span
                          style={{
                            fontFamily: MONO_FONT,
                            fontWeight: 800,
                            fontSize: 17,
                            color: c.accent,
                          }}
                        >
                          {c.zone}
                        </span>
                        <span
                          style={{
                            fontFamily: DISPLAY_FONT,
                            fontWeight: 900,
                            fontSize: 38,
                            color: "#FFFFFF",
                          }}
                        >
                          {c.name}
                        </span>
                      </div>
                    </div>
                    <span
                      className="rounded-xl px-4 py-2"
                      style={{
                        backgroundColor: `${c.accent}24`,
                        fontFamily: MONO_FONT,
                        fontWeight: 800,
                        fontSize: 24,
                        color: c.accent,
                      }}
                    >
                      {c.depth}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-2">
              <span
                style={{
                  fontFamily: BODY_FONT,
                  fontWeight: 700,
                  fontSize: 22,
                  color: "#BAE6FD",
                }}
              >
                Real creatures scaled by ocean depth
              </span>
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 800,
                  fontSize: 20,
                  color: "#00FF9D",
                }}
              >
                CHALLENGER DEEP
              </span>
            </div>
          </div>
        </CyberBrowserWindow>
      </div>
    </AbsoluteFill>
  );
};


import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";
import { CyberBrowserWindow } from "./CyberBrowserWindow";

const FLOATING_TOOLS = [
  { icon: "🔧", x: 64, y: 240, speed: 0.9 },
  { icon: "🪛", x: 920, y: 290, speed: 1.1 },
  { icon: "🔋", x: 88, y: 1120, speed: 0.8 },
] as const;

export const IFixitScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 210 },
  });

  // Teardown schematic layer explode/reassemble animation
  const explodeOffset = interpolate(frame, [45, 110, 175], [0, 34, 6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Step progress across "thousands of step-by-step guides to fix your devices yourself"
  const progressPct = Math.round(
    interpolate(frame, [65, 190], [18, 100], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const isFixed = frame >= 184;

  // "$0 DIY REPAIR" badge pops in around "Before spending money on repairs" (~frame 54)
  const diyDelay = 52;
  const diyLocal = Math.max(0, frame - diyDelay);
  const diySpring = spring({
    frame: diyLocal,
    fps,
    config: { damping: 12, stiffness: 240 },
  });

  return (
    <AbsoluteFill
      className="overflow-hidden"
      style={{
        background: "linear-gradient(155deg, #0C1622 0%, #13263A 65%, #16324B 100%)",
      }}
    >
      {/* Blueprint Grid & Technical Schematic Background Lines */}
      <AbsoluteFill
        className="pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(56, 189, 248, 0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.09) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }}
      />

      {/* Floating Tool Icons */}
      {FLOATING_TOOLS.map((t, idx) => (
        <div
          key={idx}
          aria-hidden="true"
          className="pointer-events-none absolute"
          style={{
            left: t.x,
            top: t.y,
            fontSize: 54,
            opacity: 0.32,
            translate: `0px ${Math.sin((frame / fps) * t.speed + idx) * 18}px`,
            rotate: `${Math.cos((frame / fps) * t.speed + idx) * 10}deg`,
          }}
        >
          {t.icon}
        </div>
      ))}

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
              color: "#38BDF8",
            }}
          >
            #03 // IFIXIT REPAIR GUIDES
          </span>
        </div>

        <CyberBrowserWindow
          url="ifixit.com"
          tabLabel="TEARDOWN GUIDE"
          typingStartFrame={4}
          typingEndFrame={28}
          accentColor="#38BDF8"
        >
          <div className="flex flex-col gap-6 p-7" style={{ height: 950 }}>
            {/* Top Header + "$0 DIY REPAIR" Badge */}
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 700,
                    fontSize: 18,
                    color: "#38BDF8",
                  }}
                >
                  FREE STEP-BY-STEP MANUALS
                </span>
                <span
                  style={{
                    fontFamily: DISPLAY_FONT,
                    fontWeight: 900,
                    fontSize: 34,
                    color: "#FFFFFF",
                  }}
                >
                  Smartphone & Laptop Teardown
                </span>
              </div>

              <div
                className="rounded-full px-5 py-2.5"
                style={{
                  backgroundColor: "#00FF9D",
                  color: "#070B14",
                  fontFamily: DISPLAY_FONT,
                  fontWeight: 900,
                  fontSize: 22,
                  boxShadow: "0 0 24px rgba(0, 255, 157, 0.45)",
                  scale: interpolate(diySpring, [0, 1], [0.55, 1]),
                  opacity: interpolate(diyLocal, [0, 4], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                $0 DIY REPAIR
              </div>
            </div>

            {/* Interactive Exploded Device Schematic SVG */}
            <div
              className="relative flex flex-1 items-center justify-center overflow-hidden rounded-2xl"
              style={{
                backgroundColor: "#08121D",
                border: "1px solid rgba(56, 189, 248, 0.3)",
              }}
            >
              <svg viewBox="0 0 760 440" className="h-full w-full">
                {/* Schematic callout lines */}
                <g stroke="#38BDF8" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="6 6">
                  <line x1="160" y1="90" x2="320" y2="90" />
                  <line x1="440" y1="220" x2="620" y2="220" />
                  <line x1="150" y1="340" x2="310" y2="340" />
                </g>
                <text x="68" y="95" fill="#7DD3FC" fontSize="18" fontFamily="monospace" fontWeight="700">
                  OLED GLASS
                </text>
                <text x="530" y="205" fill="#00FF9D" fontSize="18" fontFamily="monospace" fontWeight="700">
                  BATTERY CELL
                </text>
                <text x="68" y="345" fill="#FBBF24" fontSize="18" fontFamily="monospace" fontWeight="700">
                  LOGIC BOARD
                </text>

                {/* Layer 3: Logic Board & Chassis */}
                <g transform={`translate(0, ${explodeOffset})`}>
                  <rect
                    x="275"
                    y="150"
                    width="210"
                    height="210"
                    rx="24"
                    fill="#1E293B"
                    stroke="#FBBF24"
                    strokeWidth="3"
                  />
                  <rect x="315" y="185" width="75" height="65" rx="8" fill="#334155" stroke="#FBBF24" strokeWidth="2" />
                  <circle cx="430" cy="215" r="18" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
                </g>

                {/* Layer 2: Battery Pack */}
                <g>
                  <rect
                    x="300"
                    y="135"
                    width="160"
                    height="170"
                    rx="16"
                    fill="rgba(0, 255, 157, 0.16)"
                    stroke="#00FF9D"
                    strokeWidth="3"
                  />
                  <text
                    x="380"
                    y="226"
                    textAnchor="middle"
                    fill="#00FF9D"
                    fontSize="24"
                    fontWeight="900"
                    fontFamily="monospace"
                  >
                    ⚡ 4,500 mAh
                  </text>
                </g>

                {/* Layer 1: Top Display Assembly */}
                <g transform={`translate(0, ${-explodeOffset})`}>
                  <rect
                    x="275"
                    y="80"
                    width="210"
                    height="210"
                    rx="24"
                    fill="rgba(56, 189, 248, 0.18)"
                    stroke="#38BDF8"
                    strokeWidth="3"
                  />
                  <line x1="350" y1="98" x2="410" y2="98" stroke="#7DD3FC" strokeWidth="4" strokeLinecap="round" />
                </g>
              </svg>
            </div>

            {/* Step 1 -> Step 2 -> Fixed Progress Tracker */}
            <div
              className="flex flex-col gap-4 rounded-2xl p-6"
              style={{
                backgroundColor: "#08121D",
                border: "1px solid rgba(56, 189, 248, 0.3)",
              }}
            >
              <div className="flex items-center justify-between">
                <span
                  style={{
                    fontFamily: DISPLAY_FONT,
                    fontWeight: 900,
                    fontSize: 28,
                    color: isFixed ? "#00FF9D" : "#FFFFFF",
                  }}
                >
                  STEP 1 ➔ STEP 2 ➔ {isFixed ? "FIXED ✅" : "REPAIRING..."}
                </span>
                <span
                  style={{
                    fontFamily: BODY_FONT,
                    fontWeight: 700,
                    fontSize: 22,
                    color: "#38BDF8",
                  }}
                >
                  {progressPct}%
                </span>
              </div>

              <div
                className="h-4 w-full overflow-hidden rounded-full"
                style={{ backgroundColor: "#1E293B" }}
              >
                <div
                  className="h-full"
                  style={{
                    width: `${progressPct}%`,
                    background: isFixed
                      ? "#00FF9D"
                      : "linear-gradient(90deg, #38BDF8 0%, #00FF9D 100%)",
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


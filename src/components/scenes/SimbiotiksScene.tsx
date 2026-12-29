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

const LAYERS = [
  { id: 1, title: "1. HUMAN BODY", zoom: "1x SCALE", accent: "#2DD4BF", start: 0 },
  { id: 2, title: "2. HEART & ORGANS", zoom: "12x ZOOM", accent: "#F43F5E", start: 66 },
  { id: 3, title: "3. MICROSCOPIC CELLS 🔬", zoom: "400x ZOOM", accent: "#00FF9D", start: 118 },
] as const;

const PARTICLES = [
  { top: 180, left: 60, size: 18, phase: 0 },
  { top: 430, right: 55, size: 24, phase: 1.1 },
  { top: 940, left: 75, size: 20, phase: 2.2 },
  { top: 1150, right: 90, size: 16, phase: 0.7 },
] as const;

export const SimbiotiksScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 210 },
  });

  // Active layer progression:
  // 0..65: 1. HUMAN BODY ("Simbiotiks, go inside the human body in 3D")
  // 66..117: 2. HEART & ORGANS
  // 118+: 3. MICROSCOPIC CELLS 🔬 ("zoom all the way down to the cells")
  const activeLayerIndex = frame >= 118 ? 2 : frame >= 66 ? 1 : 0;

  // Smooth zoom depth scaling inside the 3D viewport
  const bodyScale = interpolate(frame, [24, 72], [1.0, 2.35], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bodyOpacity = interpolate(frame, [56, 74], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const organOpacity = interpolate(frame, [56, 74, 112, 126], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const organBeat = 1 + 0.08 * Math.pow(Math.abs(Math.sin((frame / fps) * Math.PI * 2.2)), 4);
  const organZoom = interpolate(frame, [66, 126], [0.9, 1.8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cellOpacity = interpolate(frame, [112, 128], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cellScale = interpolate(frame, [112, 175], [0.78, 1.15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      className="overflow-hidden"
      style={{
        background:
          "linear-gradient(155deg, #061A23 0%, #132E35 66%, #1E1320 100%)",
      }}
    >
      {/* Floating Microscopic Bio Particles */}
      {PARTICLES.map((p, idx) => {
        const dy = Math.sin((frame / fps) * 1.6 + p.phase) * 16;
        return (
          <div
            key={idx}
            aria-hidden="true"
            className="pointer-events-none absolute rounded-full"
            style={{
              top: p.top,
              left: "left" in p ? p.left : undefined,
              right: "right" in p ? p.right : undefined,
              width: p.size,
              height: p.size,
              backgroundColor: idx % 2 === 0 ? "rgba(45, 212, 191, 0.34)" : "rgba(244, 63, 94, 0.34)",
              translate: `0px ${dy}px`,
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
            backgroundColor: "rgba(45, 212, 191, 0.16)",
            border: "2px solid #2DD4BF",
            boxShadow: "0 0 28px rgba(45, 212, 191, 0.36)",
            scale: interpolate(headerSpring, [0, 1], [0.85, 1]),
          }}
        >
          <span
            style={{
              fontFamily: MONO_FONT,
              fontWeight: 800,
              fontSize: 22,
              letterSpacing: "0.08em",
              color: "#5EEAD4",
            }}
          >
            #02 // SIMBIOTIKS 3D
          </span>
        </div>

        <CyberBrowserWindow
          url="simbiotiks.com"
          tabLabel="3D ANATOMY"
          typingStartFrame={4}
          typingEndFrame={32}
          accentColor="#2DD4BF"
        >
          <div className="flex flex-col gap-5 p-8" style={{ height: 940 }}>
            {/* 3-Step Cross-Section Layer Pills */}
            <div className="grid grid-cols-3 gap-3">
              {LAYERS.map((layer, idx) => {
                const isActive = idx === activeLayerIndex;
                return (
                  <div
                    key={layer.id}
                    className="flex flex-col items-center justify-center rounded-2xl px-3 py-3 text-center"
                    style={{
                      backgroundColor: isActive
                        ? `${layer.accent}24`
                        : "rgba(255, 255, 255, 0.04)",
                      border: `2px solid ${
                        isActive ? layer.accent : "rgba(255, 255, 255, 0.14)"
                      }`,
                      opacity: idx <= activeLayerIndex ? 1 : 0.48,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: MONO_FONT,
                        fontWeight: 800,
                        fontSize: 15,
                        color: layer.accent,
                      }}
                    >
                      {layer.zoom}
                    </span>
                    <span
                      style={{
                        fontFamily: DISPLAY_FONT,
                        fontWeight: 800,
                        fontSize: 18,
                        color: "#FFFFFF",
                        marginTop: 4,
                      }}
                    >
                      {layer.title}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* 3D Cross-Section Viewport */}
            <div
              className="relative flex flex-1 items-center justify-center overflow-hidden rounded-3xl"
              style={{
                background:
                  "radial-gradient(circle at 50% 48%, rgba(19, 78, 74, 0.45) 0%, #051117 75%)",
                border: "2px solid rgba(45, 212, 191, 0.4)",
              }}
            >
              {/* Concentric 3D Scanner Rings */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[480px] w-[480px] rounded-full"
                style={{
                  border: "1.5px dashed rgba(45, 212, 191, 0.25)",
                  rotate: `${frame * 0.4}deg`,
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[320px] w-[320px] rounded-full"
                style={{
                  border: "1.5px solid rgba(244, 63, 94, 0.28)",
                  rotate: `${-frame * 0.6}deg`,
                }}
              />

              {/* Layer 1: Glowing Wireframe Human Silhouette */}
              {bodyOpacity > 0.01 ? (
                <div
                  className="absolute inset-0 flex items-center justify-center"
                  style={{ opacity: bodyOpacity, scale: bodyScale }}
                >
                  <svg width="280" height="480" viewBox="0 0 280 480" fill="none">
                    <circle
                      cx="140"
                      cy="62"
                      r="36"
                      stroke="#2DD4BF"
                      strokeWidth="4"
                      fill="rgba(45, 212, 191, 0.14)"
                    />
                    <path
                      d="M90 120 Q140 105 190 120 L216 250 L184 256 L172 178 L170 290 L188 446 L154 446 L140 326 L126 446 L92 446 L110 290 L108 178 L96 256 L64 250 Z"
                      stroke="#2DD4BF"
                      strokeWidth="4"
                      strokeLinejoin="round"
                      fill="rgba(45, 212, 191, 0.12)"
                    />
                    {/* Target Crosshair Over Chest */}
                    <circle
                      cx="148"
                      cy="185"
                      r="26"
                      stroke="#F43F5E"
                      strokeWidth="3"
                      strokeDasharray="6 6"
                    />
                    <circle cx="148" cy="185" r="8" fill="#F43F5E" />
                  </svg>
                </div>
              ) : null}

              {/* Layer 2: Heart & Vascular Organs */}
              {organOpacity > 0.01 ? (
                <div
                  className="absolute inset-0 flex items-center justify-center"
                  style={{
                    opacity: organOpacity,
                    scale: organZoom * organBeat,
                  }}
                >
                  <svg width="320" height="320" viewBox="0 0 320 320" fill="none">
                    <path
                      d="M160 270 C90 218 46 170 46 112 C46 72 78 44 114 44 C138 44 152 58 160 74 C168 58 182 44 206 44 C242 44 274 72 274 112 C274 170 230 218 160 270 Z"
                      fill="rgba(244, 63, 94, 0.28)"
                      stroke="#F43F5E"
                      strokeWidth="6"
                    />
                    <path
                      d="M136 122 L152 152 L170 105 L188 165 L202 135"
                      stroke="#FFE047"
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              ) : null}

              {/* Layer 3: Microscopic Cells 🔬 */}
              {cellOpacity > 0.01 ? (
                <div
                  className="absolute inset-0 flex items-center justify-center"
                  style={{ opacity: cellOpacity, scale: cellScale }}
                >
                  <svg width="480" height="440" viewBox="0 0 480 440" fill="none">
                    {[
                      { cx: 145, cy: 135, r: 78, fill: "rgba(0, 255, 157, 0.16)", stroke: "#00FF9D" },
                      { cx: 315, cy: 160, r: 92, fill: "rgba(45, 212, 191, 0.18)", stroke: "#2DD4BF" },
                      { cx: 225, cy: 295, r: 102, fill: "rgba(244, 63, 94, 0.2)", stroke: "#F43F5E" },
                    ].map((cell, i) => (
                      <g key={i}>
                        <circle
                          cx={cell.cx}
                          cy={cell.cy}
                          r={cell.r}
                          fill={cell.fill}
                          stroke={cell.stroke}
                          strokeWidth="4"
                        />
                        <circle
                          cx={cell.cx + 8}
                          cy={cell.cy - 6}
                          r={cell.r * 0.34}
                          fill={cell.stroke}
                          fillOpacity="0.45"
                        />
                        <circle cx={cell.cx - 26} cy={cell.cy + 24} r="8" fill="#FFE047" />
                        <circle cx={cell.cx + 32} cy={cell.cy + 18} r="6" fill="#FFFFFF" />
                      </g>
                    ))}
                  </svg>
                </div>
              ) : null}

              {/* Active HUD Label */}
              <div
                className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full px-6 py-2.5"
                style={{
                  backgroundColor: "rgba(6, 26, 35, 0.92)",
                  border: `2px solid ${LAYERS[activeLayerIndex].accent}`,
                }}
              >
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 800,
                    fontSize: 22,
                    color: LAYERS[activeLayerIndex].accent,
                    whiteSpace: "nowrap",
                  }}
                >
                  {LAYERS[activeLayerIndex].title} • {LAYERS[activeLayerIndex].zoom}
                </span>
              </div>
            </div>
          </div>
        </CyberBrowserWindow>
      </div>
    </AbsoluteFill>
  );
};


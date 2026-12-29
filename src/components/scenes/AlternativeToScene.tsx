import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";
import { CyberBrowserWindow } from "./CyberBrowserWindow";

const FREE_ALTERNATIVES = [
  {
    name: "GIMP",
    badge: "100% FREE ✅",
    desc: "Full desktop photo editing & layers",
    accent: "#38BDF8",
    delay: 142,
  },
  {
    name: "Photopea",
    badge: "FREE IN BROWSER ✅",
    desc: "Runs PSD files right inside Chrome",
    accent: "#00FF9D",
    delay: 162,
  },
  {
    name: "Krita",
    badge: "OPEN SOURCE ✅",
    desc: "Pro digital painting & illustration",
    accent: "#FFE047",
    delay: 182,
  },
] as const;

export const AlternativeToScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 210 },
  });

  // Search bar types "Adobe Photoshop ($22.99/mo) ❌" across frames 42..92 ("Before paying for expensive software...")
  const searchQuery = "Adobe Photoshop ($22.99/mo) ❌";
  const typedChars = Math.floor(
    interpolate(frame, [42, 92], [0, searchQuery.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const queryText = searchQuery.slice(0, typedChars);

  // Paid price pill strikes through around frame 118 ("search for it on this website")
  const strikeWidth = interpolate(frame, [104, 128], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Results badge pops around "to discover free"
  const resultsHeaderLocal = Math.max(0, frame - 128);
  const resultsHeaderOpacity = interpolate(resultsHeaderLocal, [0, 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      className="overflow-hidden"
      style={{
        background: "linear-gradient(155deg, #081426 0%, #102A4C 70%, #0A1D37 100%)",
      }}
    >
      {/* Subtle Floating App-Window Outlines */}
      {[
        { top: 150, left: 30, w: 320, h: 200, delay: 0 },
        { top: 960, right: 20, w: 340, h: 220, delay: 1.5 },
      ].map((win, idx) => {
        const driftY = Math.sin((frame / fps) * 1.3 + win.delay) * 12;
        return (
          <div
            key={idx}
            aria-hidden="true"
            className="pointer-events-none absolute rounded-2xl"
            style={{
              top: win.top,
              left: "left" in win ? win.left : undefined,
              right: "right" in win ? win.right : undefined,
              width: win.w,
              height: win.h,
              border: "2px solid rgba(56, 189, 248, 0.16)",
              backgroundColor: "rgba(56, 189, 248, 0.04)",
              translate: `0px ${driftY}px`,
            }}
          >
            <div
              className="flex gap-2 border-b px-4 py-2.5"
              style={{ borderColor: "rgba(56, 189, 248, 0.14)" }}
            >
              <span className="h-2.5 w-2.5 rounded-full bg-sky-400/35" />
              <span className="h-2.5 w-2.5 rounded-full bg-sky-400/35" />
              <span className="h-2.5 w-2.5 rounded-full bg-sky-400/35" />
            </div>
          </div>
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
            backgroundColor: "rgba(56, 189, 248, 0.16)",
            border: "2px solid #38BDF8",
            boxShadow: "0 0 28px rgba(56, 189, 248, 0.35)",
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
            #01 // ALTERNATIVETO
          </span>
        </div>

        <CyberBrowserWindow
          url="alternativeto.net"
          tabLabel="SOFTWARE FINDER"
          typingStartFrame={6}
          typingEndFrame={36}
          accentColor="#38BDF8"
        >
          <div className="flex flex-col gap-5 p-8" style={{ height: 940 }}>
            {/* Search Input Bar */}
            <div
              className="flex flex-col gap-3 rounded-2xl p-5"
              style={{
                backgroundColor: "#06101F",
                border: "2px solid rgba(56, 189, 248, 0.45)",
              }}
            >
              <div className="flex items-center justify-between">
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 700,
                    fontSize: 18,
                    color: "#7DD3FC",
                  }}
                >
                  SEARCH PAID SOFTWARE TO REPLACE
                </span>
                <div className="relative inline-flex items-center px-2">
                  <span
                    style={{
                      fontFamily: MONO_FONT,
                      fontWeight: 800,
                      fontSize: 20,
                      color: "#FCA5A5",
                    }}
                  >
                    $275/yr
                  </span>
                  <div
                    className="absolute left-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-red-500"
                    style={{ width: `${strikeWidth}%` }}
                  />
                </div>
              </div>

              <div
                className="flex items-center justify-between rounded-xl px-5 py-4"
                style={{
                  backgroundColor: "#0B192E",
                  border: "2px solid #38BDF8",
                }}
              >
                <span
                  style={{
                    fontFamily: BODY_FONT,
                    fontWeight: 700,
                    fontSize: 28,
                    color: "#FFFFFF",
                  }}
                >
                  🔍 {queryText}
                  {frame >= 42 && frame <= 105 ? (
                    <span style={{ color: "#38BDF8" }}>|</span>
                  ) : null}
                </span>
              </div>
            </div>

            {/* Results Strip Header */}
            <div
              className="flex items-center justify-between px-1"
              style={{ opacity: resultsHeaderOpacity }}
            >
              <span
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontWeight: 800,
                  fontSize: 24,
                  color: "#E0F2FE",
                }}
              >
                TOP FREE ALTERNATIVES FOUND
              </span>
              <span
                className="rounded-full px-4 py-1"
                style={{
                  backgroundColor: "rgba(0, 255, 157, 0.16)",
                  border: "1.5px solid #00FF9D",
                  fontFamily: MONO_FONT,
                  fontWeight: 800,
                  fontSize: 18,
                  color: "#00FF9D",
                }}
              >
                $0.00 / MO
              </span>
            </div>

            {/* 3 Clean Free Alternative Cards */}
            <div className="flex flex-1 flex-col gap-4">
              {FREE_ALTERNATIVES.map((item) => {
                const local = Math.max(0, frame - item.delay);
                const pop = spring({
                  frame: local,
                  fps,
                  config: { damping: 13, stiffness: 235, mass: 0.72 },
                });

                return (
                  <div
                    key={item.name}
                    className="flex flex-col gap-2 rounded-2xl px-6 py-5"
                    style={{
                      backgroundColor: "rgba(9, 23, 44, 0.96)",
                      border: `2.5px solid ${item.accent}`,
                      boxShadow: `0 0 26px ${item.accent}24`,
                      scale: interpolate(pop, [0, 1], [0.82, 1]),
                      opacity: interpolate(local, [0, 4], [0, 1], {
                        extrapolateLeft: "clamp",
                        extrapolateRight: "clamp",
                      }),
                    }}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        style={{
                          fontFamily: DISPLAY_FONT,
                          fontWeight: 900,
                          fontSize: 34,
                          color: "#FFFFFF",
                        }}
                      >
                        {item.name}
                      </span>
                      <span
                        className="shrink-0 rounded-xl px-4 py-1.5"
                        style={{
                          backgroundColor: item.accent,
                          fontFamily: MONO_FONT,
                          fontWeight: 800,
                          fontSize: 18,
                          color: "#081426",
                        }}
                      >
                        {item.badge}
                      </span>
                    </div>
                    <span
                      style={{
                        fontFamily: BODY_FONT,
                        fontWeight: 600,
                        fontSize: 22,
                        color: "#BAE6FD",
                      }}
                    >
                      {item.desc}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </CyberBrowserWindow>
      </div>
    </AbsoluteFill>
  );
};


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

const STREAMING_PLATFORMS = [
  { name: "Netflix", icon: "🟥", available: true, accent: "#00FF9D", delay: 88 },
  { name: "Prime Video", icon: "🟦", available: true, accent: "#38BDF8", delay: 102 },
  { name: "JioHotstar", icon: "🟨", available: true, accent: "#FFE047", delay: 116 },
  { name: "Apple TV+", icon: "⬛", available: false, accent: "#64748B", delay: 124 },
  { name: "Hulu", icon: "🟩", available: false, accent: "#64748B", delay: 130 },
] as const;

export const JustWatchScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 210 },
  });

  // Movie search types "Interstellar" across frames 32..60 ("Search for a movie or TV show")
  const movieQuery = "Interstellar (2014)";
  const typedChars = Math.floor(
    interpolate(frame, [32, 62], [0, movieQuery.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  // Movie card locks in around frame 58
  const cardLocal = Math.max(0, frame - 52);
  const cardSpring = spring({
    frame: cardLocal,
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.78 },
  });

  return (
    <AbsoluteFill
      className="overflow-hidden"
      style={{
        background: "linear-gradient(155deg, #12101C 0%, #261E0B 68%, #151118 100%)",
      }}
    >
      {/* Subtle Cinema Spotlight Rays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[1100px] w-[780px] -translate-x-1/2"
        style={{
          background:
            "conic-gradient(from 165deg at 50% 0%, transparent 0deg, rgba(250, 204, 21, 0.16) 14deg, transparent 28deg, rgba(250, 204, 21, 0.1) 40deg, transparent 58deg)",
        }}
      />

      <div
        className="absolute inset-x-0 flex flex-col items-center px-12"
        style={{ top: 135 }}
      >
        {/* Top Site Badge */}
        <div
          className="mb-6 rounded-full px-7 py-3"
          style={{
            backgroundColor: "rgba(250, 204, 21, 0.16)",
            border: "2px solid #FACC15",
            boxShadow: "0 0 28px rgba(250, 204, 21, 0.35)",
            scale: interpolate(headerSpring, [0, 1], [0.85, 1]),
          }}
        >
          <span
            style={{
              fontFamily: MONO_FONT,
              fontWeight: 800,
              fontSize: 22,
              letterSpacing: "0.08em",
              color: "#FDE047",
            }}
          >
            #03 // JUSTWATCH
          </span>
        </div>

        <CyberBrowserWindow
          url="justwatch.com"
          tabLabel="STREAM FINDER"
          typingStartFrame={4}
          typingEndFrame={30}
          accentColor="#FACC15"
        >
          <div className="flex flex-col gap-5 p-8" style={{ height: 940 }}>
            {/* Search Box */}
            <div
              className="flex items-center justify-between rounded-2xl px-5 py-4"
              style={{
                backgroundColor: "#0B0A13",
                border: "2px solid #FACC15",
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
                🎬 {movieQuery.slice(0, typedChars)}
                {frame >= 32 && frame <= 68 ? (
                  <span style={{ color: "#FACC15" }}>|</span>
                ) : null}
              </span>
              <span
                className="rounded-xl px-4 py-1.5"
                style={{
                  backgroundColor: "rgba(250, 204, 21, 0.18)",
                  fontFamily: MONO_FONT,
                  fontWeight: 800,
                  fontSize: 17,
                  color: "#FACC15",
                }}
              >
                MOVIE
              </span>
            </div>

            {/* Interstellar Movie Poster Badge */}
            <div
              className="flex items-center gap-6 rounded-2xl p-6"
              style={{
                background:
                  "linear-gradient(135deg, rgba(30, 41, 59, 0.92), rgba(15, 23, 42, 0.96))",
                border: "2px solid rgba(250, 204, 21, 0.45)",
                scale: interpolate(cardSpring, [0, 1], [0.86, 1]),
                opacity: interpolate(cardLocal, [0, 5], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              <div
                className="flex h-36 w-28 shrink-0 flex-col items-center justify-center rounded-xl"
                style={{
                  background: "linear-gradient(160deg, #0F172A 0%, #312E81 55%, #F59E0B 100%)",
                  border: "2px solid rgba(255, 255, 255, 0.4)",
                }}
              >
                <span style={{ fontSize: 44 }}>🪐</span>
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 800,
                    fontSize: 13,
                    color: "#FFFFFF",
                    marginTop: 6,
                  }}
                >
                  SCI-FI
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <span
                  style={{
                    fontFamily: DISPLAY_FONT,
                    fontWeight: 900,
                    fontSize: 38,
                    lineHeight: 1.08,
                    color: "#FFFFFF",
                  }}
                >
                  Interstellar (2014)
                </span>
                <span
                  style={{
                    fontFamily: BODY_FONT,
                    fontWeight: 600,
                    fontSize: 22,
                    color: "#CBD5E1",
                  }}
                >
                  2h 49m • 8.7 ★ IMDb • 4K UHD
                </span>
                <span
                  className="inline-block w-fit rounded-lg px-3 py-1"
                  style={{
                    backgroundColor: "rgba(250, 204, 21, 0.16)",
                    fontFamily: MONO_FONT,
                    fontWeight: 800,
                    fontSize: 17,
                    color: "#FDE047",
                  }}
                >
                  WHERE TO WATCH NOW
                </span>
              </div>
            </div>

            {/* WHERE TO WATCH Streaming Platform Bar */}
            <div
              className="flex flex-1 flex-col gap-3 rounded-2xl p-6"
              style={{
                backgroundColor: "#0B0A13",
                border: "2px solid rgba(255, 255, 255, 0.14)",
              }}
            >
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 800,
                  fontSize: 20,
                  letterSpacing: "0.06em",
                  color: "#FACC15",
                }}
              >
                STREAMING PLATFORMS
              </span>

              <div className="flex flex-col gap-3 pt-1">
                {STREAMING_PLATFORMS.map((plat) => {
                  const local = Math.max(0, frame - plat.delay);
                  const pop = spring({
                    frame: local,
                    fps,
                    config: { damping: 13, stiffness: 240, mass: 0.7 },
                  });
                  const dimmed = !plat.available && frame >= plat.delay;

                  return (
                    <div
                      key={plat.name}
                      className="flex items-center justify-between rounded-xl px-5 py-3.5"
                      style={{
                        backgroundColor: plat.available
                          ? "rgba(255, 255, 255, 0.08)"
                          : "rgba(255, 255, 255, 0.02)",
                        border: `2px solid ${
                          plat.available
                            ? plat.accent
                            : "rgba(100, 116, 139, 0.25)"
                        }`,
                        scale: interpolate(pop, [0, 1], [0.88, 1]),
                        opacity: dimmed
                          ? 0.36
                          : interpolate(local, [0, 4], [0, 1], {
                              extrapolateLeft: "clamp",
                              extrapolateRight: "clamp",
                            }),
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <span style={{ fontSize: 24 }}>{plat.icon}</span>
                        <span
                          style={{
                            fontFamily: DISPLAY_FONT,
                            fontWeight: 800,
                            fontSize: 26,
                            color: plat.available ? "#FFFFFF" : "#94A3B8",
                          }}
                        >
                          {plat.name}
                        </span>
                      </div>
                      <span
                        className="rounded-lg px-3.5 py-1"
                        style={{
                          backgroundColor: plat.available
                            ? plat.accent
                            : "rgba(100, 116, 139, 0.22)",
                          fontFamily: MONO_FONT,
                          fontWeight: 800,
                          fontSize: 17,
                          color: plat.available ? "#090D16" : "#94A3B8",
                        }}
                      >
                        {plat.available ? "STREAM ✅" : "UNAVAILABLE"}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </CyberBrowserWindow>
      </div>
    </AbsoluteFill>
  );
};


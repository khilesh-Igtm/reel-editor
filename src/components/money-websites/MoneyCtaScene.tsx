import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";

const SUMMARY_SITES = [
  { num: "1.", name: "uTest", url: "utest.com", tag: "QA TESTING", accent: "#0284C7", delay: 0 },
  { num: "2.", name: "Respondent", url: "respondent.io", tag: "$150+ STUDIES", accent: "#15803D", delay: 7 },
  { num: "3.", name: "Payhip", url: "payhip.com", tag: "DIGITAL SALES", accent: "#8B1E24", delay: 14 },
] as const;

export const MoneyCtaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Save button pops cleanly at 27.4s global (local frame 24, synced with pop SFX)
  const saveDelay = 22;
  const saveLocal = Math.max(0, frame - saveDelay);
  const saveSpring = spring({
    frame: saveLocal,
    fps,
    config: { damping: 12, stiffness: 255, mass: 0.72 },
  });

  const isPressed = frame >= 36;
  const pressScale =
    frame < 30
      ? 1
      : frame < 36
        ? interpolate(frame, [30, 36], [1, 0.92], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : interpolate(frame, [36, 44], [0.92, 1.03], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

  return (
    <AbsoluteFill>
      <div
        className="absolute inset-x-0 flex flex-col items-center gap-7 px-11"
        style={{ top: 180 }}
      >
        <div
          className="rounded-lg px-6 py-2.5"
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
              fontSize: 20,
              letterSpacing: "0.08em",
              color: "#18181B",
            }}
          >
            BOOKMARK RECAP // 3 PLATFORMS
          </span>
        </div>

        {/* Clean Summary List */}
        <div className="flex w-full flex-col gap-5" style={{ maxWidth: 940 }}>
          {SUMMARY_SITES.map((site) => {
            const local = Math.max(0, frame - site.delay);
            const pop = spring({
              frame: local,
              fps,
              config: { damping: 14, stiffness: 230, mass: 0.78 },
            });

            return (
              <div
                key={site.name}
                className="flex items-center justify-between gap-4 rounded-2xl px-7 py-6"
                style={{
                  backgroundColor: "#FFFFFF",
                  border: "2px solid #18181B",
                  boxShadow: "5px 5px 0px #18181B",
                  translate: `0px ${interpolate(pop, [0, 1], [28, 0])}px`,
                  scale: interpolate(pop, [0, 1], [0.92, 1]),
                  opacity: interpolate(local, [0, 5], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                <div className="flex items-center gap-4">
                  <span
                    style={{
                      fontFamily: DISPLAY_FONT,
                      fontWeight: 900,
                      fontSize: 40,
                      color: site.accent,
                    }}
                  >
                    {site.num}
                  </span>
                  <div className="flex flex-col">
                    <span
                      style={{
                        fontFamily: DISPLAY_FONT,
                        fontWeight: 900,
                        fontSize: 36,
                        color: "#18181B",
                        lineHeight: 1.05,
                      }}
                    >
                      {site.name}
                    </span>
                    <span
                      style={{
                        fontFamily: BODY_FONT,
                        fontWeight: 600,
                        fontSize: 20,
                        color: "#52525B",
                      }}
                    >
                      {site.url}
                    </span>
                  </div>
                </div>

                <span
                  className="shrink-0 rounded-xl px-4 py-2"
                  style={{
                    backgroundColor: site.accent,
                    border: "1.5px solid #18181B",
                    fontFamily: MONO_FONT,
                    fontWeight: 800,
                    fontSize: 17,
                    color: "#FFFFFF",
                  }}
                >
                  {site.tag}
                </span>
              </div>
            );
          })}
        </div>

        {/* SAVE FOR LATER Pill Button */}
        <div
          className="rounded-2xl px-14 py-5"
          style={{
            backgroundColor: isPressed ? "#15803D" : "#8B1E24",
            border: "2px solid #18181B",
            boxShadow: "6px 6px 0px #18181B",
            scale: interpolate(saveSpring, [0, 1], [0.7, 1]) * pressScale,
            opacity: interpolate(saveLocal, [0, 4], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            rotate: "-1deg",
          }}
        >
          <span
            style={{
              fontFamily: DISPLAY_FONT,
              fontWeight: 900,
              fontSize: 42,
              color: "#FFFFFF",
              whiteSpace: "nowrap",
            }}
          >
            {isPressed ? "SAVED FOR LATER ✓" : "SAVE FOR LATER 🔖"}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

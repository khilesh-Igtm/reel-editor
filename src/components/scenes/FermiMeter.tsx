import React from "react";
import {
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";
import { CutoutElement } from "../CutoutElement";

export const FermiMeter: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.75 },
  });

  // Slider sweeps and locks into sweet spot right on "Just get as close as possible" (~5.2s)
  const sliderPct = interpolate(
    frame,
    [30, 96, 154],
    [12, 84, 68],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    },
  );

  const estimatedPianos = Math.round(
    interpolate(frame, [30, 96, 154], [450, 3900, 2500], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    }),
  );

  const isLockedInZone = frame >= 152;
  const winBadgeSpring = spring({
    frame: Math.max(0, frame - 152),
    fps,
    config: { damping: 11, stiffness: 240, mass: 0.7 },
  });

  const stickerDelay = 92;
  const stickerLocal = Math.max(0, frame - stickerDelay);
  const stickerSpring = spring({
    frame: stickerLocal,
    fps,
    config: { damping: 11, stiffness: 230, mass: 0.7 },
  });

  return (
    <div
      className="absolute inset-x-0 flex flex-col items-center"
      style={{ top: 155, paddingLeft: 64, paddingRight: 64 }}
    >
      {/* Top Badge */}
      <div
        className="mb-6 flex items-center gap-3 rounded-full px-8 py-3.5"
        style={{
          backgroundColor: "#18181B",
          border: "5px solid #FFFFFF",
          boxShadow: "0 14px 28px rgba(0, 0, 0, 0.18)",
          scale: interpolate(badgeSpring, [0, 1], [0.75, 1]),
        }}
      >
        <span
          style={{
            fontFamily: DISPLAY_FONT,
            fontWeight: 900,
            fontSize: 28,
            letterSpacing: "0.08em",
            color: "#FFE047",
          }}
        >
          #3 • FERMI
        </span>
      </div>

      {/* Main Fermi Estimation UI Card */}
      <CutoutElement
        className="w-full"
        style={{ maxWidth: 940 }}
        entranceDirection="bottom"
        borderRadius={32}
      >
        <div
          className="relative flex flex-col gap-7 p-10"
          style={{ backgroundColor: "#FFFDF8" }}
        >
          {/* Question Prompt Box */}
          <div
            className="flex flex-col gap-3 rounded-3xl p-8"
            style={{
              backgroundColor: "#F4EFE6",
              border: "3px solid #18181B",
            }}
          >
            <span
              className="w-fit rounded-lg px-4 py-1.5 uppercase"
              style={{
                backgroundColor: "#18181B",
                color: "#22D3EE",
                fontFamily: MONO_FONT,
                fontWeight: 700,
                fontSize: 19,
                letterSpacing: "0.08em",
              }}
            >
              ESTIMATION CHALLENGE
            </span>
            <h2
              className="m-0"
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 50,
                lineHeight: 1.12,
                letterSpacing: "-0.025em",
                color: "#18181B",
              }}
            >
              How many pianos are in Chicago? 🎹
            </h2>
          </div>

          {/* Live Estimate Readout */}
          <div className="flex items-center justify-between px-2">
            <div className="flex flex-col">
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 700,
                  fontSize: 20,
                  color: "#71717A",
                }}
              >
                YOUR ESTIMATE
              </span>
              <span
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontWeight: 900,
                  fontSize: 64,
                  lineHeight: 1.05,
                  color: "#18181B",
                }}
              >
                ~{estimatedPianos.toLocaleString()}
              </span>
            </div>

            <div
              className="rounded-2xl px-6 py-4"
              style={{
                backgroundColor: isLockedInZone ? "#22C55E" : "#E4E4E7",
                border: "4px solid #18181B",
                boxShadow: "0 6px 0 #18181B",
                scale: isLockedInZone
                  ? interpolate(winBadgeSpring, [0, 1], [0.78, 1])
                  : 1,
              }}
            >
              <span
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontWeight: 900,
                  fontSize: 28,
                  color: isLockedInZone ? "#FFFFFF" : "#52525B",
                }}
              >
                {isLockedInZone ? "CLOSE ENOUGH = WIN ✅" : "CALIBRATING..."}
              </span>
            </div>
          </div>

          {/* Animated Target Range Bar & Slider */}
          <div className="relative pt-4 pb-6">
            <div
              className="relative h-14 w-full overflow-hidden rounded-full"
              style={{
                backgroundColor: "#E4DFD3",
                border: "4px solid #18181B",
              }}
            >
              {/* Sweet-spot green target zone (56% to 82%) */}
              <div
                className="absolute inset-y-0 flex items-center justify-center"
                style={{
                  left: "56%",
                  width: "26%",
                  backgroundColor: "#86EFAC",
                  borderLeft: "3px dashed #15803D",
                  borderRight: "3px dashed #15803D",
                }}
              >
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontWeight: 800,
                    fontSize: 17,
                    color: "#14532D",
                  }}
                >
                  TARGET ZONE
                </span>
              </div>

              {/* Active fill up to slider */}
              <div
                className="h-full"
                style={{
                  width: `${sliderPct}%`,
                  backgroundColor: "rgba(255, 224, 71, 0.55)",
                }}
              />
            </div>

            {/* Slider Thumb */}
            <div
              className="absolute top-1 flex h-20 w-20 -translate-x-1/2 items-center justify-center rounded-full"
              style={{
                left: `${sliderPct}%`,
                backgroundColor: "#FFE047",
                border: "5px solid #18181B",
                boxShadow: "0 10px 20px rgba(0, 0, 0, 0.22)",
              }}
            >
              <span style={{ fontSize: 34 }}>🎯</span>
            </div>

            {/* Scale labels */}
            <div
              className="mt-4 flex justify-between px-1"
              style={{
                fontFamily: MONO_FONT,
                fontWeight: 700,
                fontSize: 20,
                color: "#71717A",
              }}
            >
              <span>100</span>
              <span>1,000</span>
              <span style={{ color: "#15803D" }}>~2,500 (SWEET SPOT)</span>
              <span>10,000+</span>
            </div>
          </div>

          {/* Floating "No Exact Math Needed" Sticker */}
          <div className="flex justify-center pt-1">
            <div
              className="inline-flex items-center gap-3 rounded-full px-8 py-3.5"
              style={{
                backgroundColor: "#22D3EE",
                border: "5px solid #18181B",
                boxShadow: "0 8px 0 #18181B",
                scale: interpolate(stickerSpring, [0, 1], [0.5, 1]),
                opacity: interpolate(stickerLocal, [0, 4], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                rotate: "-1.5deg",
              }}
            >
              <span style={{ fontSize: 28 }}>🧮</span>
              <span
                style={{
                  fontFamily: BODY_FONT,
                  fontWeight: 800,
                  fontSize: 28,
                  color: "#18181B",
                }}
              >
                No Exact Math Needed
              </span>
            </div>
          </div>
        </div>
      </CutoutElement>
    </div>
  );
};


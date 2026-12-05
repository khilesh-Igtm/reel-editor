import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export const PaperBackground: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const driftScale = interpolate(frame, [0, Math.max(durationInFrames, 1)], [1, 1.05], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      className="overflow-hidden"
      style={{
        backgroundColor: "#F6F2E9",
      }}
    >
      {/* Slowly drifting tactile paper base */}
      <AbsoluteFill
        style={{
          scale: driftScale,
          backgroundColor: "#F6F2E9",
          backgroundImage: [
            "radial-gradient(circle at 18% 15%, rgba(255, 255, 255, 0.72) 0%, rgba(255, 255, 255, 0) 48%)",
            "radial-gradient(circle at 84% 28%, rgba(235, 223, 198, 0.55) 0%, rgba(235, 223, 198, 0) 52%)",
            "radial-gradient(circle at 50% 85%, rgba(226, 212, 184, 0.45) 0%, rgba(226, 212, 184, 0) 55%)",
            "radial-gradient(rgba(120, 105, 82, 0.14) 1.5px, transparent 1.5px)",
          ].join(", "),
          backgroundSize: "100% 100%, 100% 100%, 100% 100%, 44px 44px",
        }}
      >
        {/* SVG fractal noise paper grain */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
          style={{
            opacity: 0.24,
            mixBlendMode: "multiply",
          }}
          preserveAspectRatio="none"
        >
          <filter id="paper-grain-noise">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.82"
              numOctaves={4}
              seed={7}
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.32" />
            </feComponentTransfer>
          </filter>
          <rect width="100%" height="100%" filter="url(#paper-grain-noise)" />
        </svg>
      </AbsoluteFill>

      {/* Subtle warm edge vignette for editorial framing */}
      <AbsoluteFill
        className="pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at center, rgba(246, 242, 233, 0) 58%, rgba(196, 179, 148, 0.28) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};


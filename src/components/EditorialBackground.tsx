import React from "react";
import { AbsoluteFill } from "remotion";

/**
 * Consistent Thomas-Smith-inspired warm off-white editorial paper + dotted grid canvas.
 */
export const EditorialBackground: React.FC = () => {
  return (
    <AbsoluteFill
      className="overflow-hidden"
      style={{
        backgroundColor: "#F4F4F2",
        backgroundImage:
          "radial-gradient(#D8D8D4 1.8px, transparent 1.8px)",
        backgroundSize: "34px 34px",
      }}
    >
      {/* Subtle monochrome SVG paper grain for tactile editorial depth */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        style={{
          opacity: 0.14,
          mixBlendMode: "multiply",
        }}
        preserveAspectRatio="none"
      >
        <filter id="editorial-paper-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves={3}
            seed={11}
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#editorial-paper-grain)" />
      </svg>
    </AbsoluteFill>
  );
};


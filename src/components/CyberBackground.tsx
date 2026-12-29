import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export const CyberBackground: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const driftScale = interpolate(frame, [0, Math.max(durationInFrames, 1)], [1, 1.045], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scanY = interpolate((frame * 2.2) % 1920, [0, 1920], [-120, 2040]);

  return (
    <AbsoluteFill
      className="overflow-hidden"
      style={{
        backgroundColor: "#070B14",
      }}
    >
      {/* Drifting deep cyber coordinate grid */}
      <AbsoluteFill
        style={{
          scale: driftScale,
          backgroundColor: "#070B14",
          backgroundImage: [
            "radial-gradient(circle at 20% 18%, rgba(0, 216, 255, 0.16) 0%, rgba(0, 216, 255, 0) 45%)",
            "radial-gradient(circle at 82% 72%, rgba(0, 255, 157, 0.12) 0%, rgba(0, 255, 157, 0) 48%)",
            "linear-gradient(to right, rgba(0, 216, 255, 0.065) 1px, transparent 1px)",
            "linear-gradient(to bottom, rgba(0, 216, 255, 0.065) 1px, transparent 1px)",
          ].join(", "),
          backgroundSize: "100% 100%, 100% 100%, 64px 64px, 64px 64px",
        }}
      />

      {/* Subtle ambient horizontal scanner sweep */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 h-28"
        style={{
          top: 0,
          translate: `0px ${scanY}px`,
          background:
            "linear-gradient(180deg, rgba(0, 216, 255, 0) 0%, rgba(0, 216, 255, 0.08) 50%, rgba(0, 255, 157, 0) 100%)",
        }}
      />

      {/* Dark edge vignette for high contrast */}
      <AbsoluteFill
        className="pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at center, rgba(7, 11, 20, 0) 52%, rgba(3, 5, 10, 0.72) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};


import React, { useId } from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type CutoutEntranceDirection = "bottom" | "left" | "right" | "pop";

export type CutoutElementProps = {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  borderRadius?: number | string;
  borderWidth?: number;
  delayFrames?: number;
  baseRotationDeg?: number;
  entranceDirection?: CutoutEntranceDirection;
  paperTexture?: boolean;
};

export const CutoutElement: React.FC<CutoutElementProps> = ({
  children,
  className = "",
  style,
  borderRadius = 28,
  borderWidth = 8,
  delayFrames = 0,
  baseRotationDeg = 0,
  entranceDirection = "bottom",
  paperTexture = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rawFilterId = useId();
  const filterId = `crumple-${rawFilterId.replace(/:/g, "")}`;

  const localFrame = Math.max(0, frame - delayFrames);

  // Snappy spring pop-in entrance, then completely steady (no robotic wiggle)
  const entrance = spring({
    frame: localFrame,
    fps,
    config:
      entranceDirection === "pop"
        ? { damping: 12, stiffness: 240, mass: 0.72 }
        : { damping: 16, stiffness: 210, mass: 0.82 },
  });

  const entranceScale = interpolate(
    entrance,
    [0, 1],
    entranceDirection === "pop" ? [0.55, 1] : [0.84, 1],
  );

  const entranceTranslateX =
    entranceDirection === "left"
      ? interpolate(entrance, [0, 1], [-90, 0])
      : entranceDirection === "right"
        ? interpolate(entrance, [0, 1], [90, 0])
        : 0;

  const entranceTranslateY =
    entranceDirection === "bottom"
      ? interpolate(entrance, [0, 1], [60, 0])
      : entranceDirection === "pop"
        ? interpolate(entrance, [0, 1], [16, 0])
        : 0;

  const entranceTiltDeg =
    entranceDirection === "left"
      ? interpolate(entrance, [0, 1], [-6, 0])
      : entranceDirection === "right"
        ? interpolate(entrance, [0, 1], [6, 0])
        : 0;

  const entranceOpacity = interpolate(localFrame, [0, 3], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      className={`relative ${className}`}
      style={{
        border: `${borderWidth}px solid #FFFFFF`,
        boxShadow:
          "0 20px 44px rgba(0, 0, 0, 0.2), 0 6px 14px rgba(0, 0, 0, 0.1)",
        borderRadius,
        overflow: "hidden",
        opacity: entranceOpacity,
        scale: entranceScale,
        translate: `${entranceTranslateX}px ${entranceTranslateY}px`,
        rotate: `${baseRotationDeg + entranceTiltDeg}deg`,
        ...style,
      }}
    >
      {children}

      {paperTexture ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            mixBlendMode: "soft-light",
            opacity: 0.25,
          }}
        >
          <svg className="h-full w-full" preserveAspectRatio="none">
            <filter id={filterId}>
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.045"
                numOctaves={3}
                seed={19}
                stitchTiles="stitch"
              />
              <feDiffuseLighting
                lightingColor="#FFFDF8"
                surfaceScale={1.8}
                diffuseConstant={1.0}
              >
                <feDistantLight azimuth={42} elevation={58} />
              </feDiffuseLighting>
            </filter>
            <rect width="100%" height="100%" filter={`url(#${filterId})`} />
          </svg>
        </div>
      ) : null}
    </div>
  );
};

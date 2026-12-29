import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BODY_FONT, MONO_FONT } from "../../utils/fonts";

export type CyberBrowserWindowProps = {
  url: string;
  tabLabel?: string;
  typingStartFrame?: number;
  typingEndFrame?: number;
  accentColor?: string;
  children: React.ReactNode;
};

export const CyberBrowserWindow: React.FC<CyberBrowserWindowProps> = ({
  url,
  tabLabel = "SECURE SESSION",
  typingStartFrame = 6,
  typingEndFrame = 42,
  accentColor = "#00D8FF",
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const windowSpring = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 190, mass: 0.85 },
  });

  const typedChars = Math.floor(
    interpolate(frame, [typingStartFrame, typingEndFrame], [0, url.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const visibleUrl = url.slice(0, typedChars);
  const isTyping = frame >= typingStartFrame && frame <= typingEndFrame + 6;
  const cursorVisible = isTyping && Math.floor(frame / 4) % 2 === 0;

  return (
    <div
      className="mx-auto flex w-full flex-col overflow-hidden"
      style={{
        maxWidth: 960,
        borderRadius: 26,
        backgroundColor: "rgba(11, 18, 34, 0.9)",
        border: `2px solid ${accentColor}55`,
        boxShadow: `0 0 42px ${accentColor}24, 0 28px 60px rgba(0, 0, 0, 0.72)`,
        scale: interpolate(windowSpring, [0, 1], [0.92, 1]),
        opacity: interpolate(frame, [0, 5], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      }}
    >
      {/* macOS / Glassmorphic Browser Header */}
      <div
        className="flex items-center gap-4 px-6 py-4"
        style={{
          backgroundColor: "rgba(15, 23, 42, 0.96)",
          borderBottom: "1px solid rgba(148, 163, 184, 0.16)",
        }}
      >
        {/* Traffic lights */}
        <div className="flex items-center gap-2.5">
          <span className="h-4 w-4 rounded-full bg-[#FF5F56]" />
          <span className="h-4 w-4 rounded-full bg-[#FFBD2E]" />
          <span className="h-4 w-4 rounded-full bg-[#27C93F]" />
        </div>

        {/* Typing URL Address Bar */}
        <div
          className="flex flex-1 items-center gap-2.5 rounded-xl px-4 py-2.5"
          style={{
            backgroundColor: "#070B14",
            border: `1px solid ${accentColor}44`,
          }}
        >
          <span style={{ fontSize: 18 }}>🔒</span>
          <span
            style={{
              fontFamily: MONO_FONT,
              fontWeight: 600,
              fontSize: 22,
              color: "#E2E8F0",
              letterSpacing: "0.01em",
            }}
          >
            https://{visibleUrl}
            {cursorVisible ? (
              <span style={{ color: accentColor }}>|</span>
            ) : null}
          </span>
        </div>

        {/* Tab / Live Badge */}
        <span
          className="rounded-lg px-3.5 py-1.5"
          style={{
            backgroundColor: `${accentColor}1E`,
            border: `1px solid ${accentColor}66`,
            fontFamily: BODY_FONT,
            fontWeight: 700,
            fontSize: 16,
            color: accentColor,
            letterSpacing: "0.06em",
          }}
        >
          {tabLabel}
        </span>
      </div>

      {/* Browser Viewport */}
      <div className="relative flex-1 overflow-hidden">{children}</div>
    </div>
  );
};

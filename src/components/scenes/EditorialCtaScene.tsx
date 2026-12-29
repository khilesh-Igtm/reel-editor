import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";

export type EditorialChecklistItem = {
  num: string;
  domain: string;
  tag: string;
  highlightStart: number;
  highlightEnd: number;
};

const DEFAULT_BOOKMARKS: EditorialChecklistItem[] = [
  { num: "01", domain: "web.archive.org", tag: "Time Machine", highlightStart: 6, highlightEnd: 24 },
  { num: "02", domain: "manualslib.com", tag: "Model Manuals", highlightStart: 24, highlightEnd: 42 },
  { num: "03", domain: "whatfontis.com", tag: "Font Finder", highlightStart: 42, highlightEnd: 60 },
];

export type EditorialCtaSceneProps = {
  items?: EditorialChecklistItem[];
  stampLabel?: string;
};

export const EditorialCtaScene: React.FC<EditorialCtaSceneProps> = ({
  items = DEFAULT_BOOKMARKS,
  stampLabel = "SAVE FOR LATER",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 220, mass: 0.85 },
  });

  const stampDelay = 18;
  const stampLocal = Math.max(0, frame - stampDelay);
  const stampSpring = spring({
    frame: stampLocal,
    fps,
    config: { damping: 12, stiffness: 255, mass: 0.72 },
  });

  return (
    <AbsoluteFill>
      <div
        className="absolute inset-x-0 flex flex-col items-start gap-8 px-11"
        style={{ top: 205 }}
      >
        {/* Top Tag + Header */}
        <div className="flex w-full items-center justify-between gap-4">
          <div
            className="rounded-lg px-6 py-2.5"
            style={{
              backgroundColor: "#FFFFFF",
              border: "1.5px solid #18181B",
              boxShadow: "4px 4px 0px #18181B",
              scale: interpolate(headerSpring, [0, 1], [0.94, 1]),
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
              BOOKMARK INDEX // RECAP
            </span>
          </div>

          <span
            className="rounded-lg px-4 py-2"
            style={{
              backgroundColor: "#18181B",
              fontFamily: MONO_FONT,
              fontWeight: 800,
              fontSize: 18,
              color: "#FFFFFF",
            }}
          >
            3 TOOLS
          </span>
        </div>

        {/* 3 Large Well-Spaced Floating Checklist Cards Across the Middle Canvas */}
        <div className="flex w-full flex-col gap-6 pt-2">
          {items.map((item, idx) => {
            const local = Math.max(0, frame - idx * 5);
            const pop = spring({
              frame: local,
              fps,
              config: { damping: 15, stiffness: 235 },
            });
            const isHighlighted =
              frame >= item.highlightStart && frame < item.highlightEnd;
            const hasBeenReached = frame >= item.highlightStart;

            // Animated crimson sweep fill bar inside active row
            const sweepProgress = interpolate(
              frame,
              [item.highlightStart, Math.min(item.highlightEnd, item.highlightStart + 10)],
              [0, 100],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            );

            return (
              <div
                key={item.domain}
                className="relative flex w-full items-center justify-between gap-4 overflow-hidden rounded-2xl px-7 py-7"
                style={{
                  backgroundColor: hasBeenReached ? "#18181B" : "#FFFFFF",
                  border: "1.5px solid #18181B",
                  boxShadow: isHighlighted
                    ? "6px 6px 0px #8B1E24"
                    : "4px 4px 0px #18181B",
                  scale:
                    interpolate(pop, [0, 1], [0.92, 1]) *
                    (isHighlighted ? 1.025 : 1),
                  opacity: interpolate(local, [0, 4], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                {/* Animated Crimson Highlight Sweep */}
                {hasBeenReached ? (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0"
                    style={{
                      width: `${sweepProgress}%`,
                      backgroundColor: isHighlighted ? "#8B1E24" : "#18181B",
                    }}
                  />
                ) : null}

                <div className="relative z-10 flex min-w-0 flex-1 items-center gap-5">
                  <span
                    className="shrink-0"
                    style={{
                      fontFamily: MONO_FONT,
                      fontWeight: 900,
                      fontSize: 34,
                      color: hasBeenReached ? "#FFFFFF" : "#8B1E24",
                    }}
                  >
                    {item.num}
                  </span>
                  <span
                    className="truncate"
                    style={{
                      fontFamily: MONO_FONT,
                      fontWeight: 800,
                      fontSize: item.domain.length > 22 ? 24 : 32,
                      color: hasBeenReached ? "#FFFFFF" : "#18181B",
                    }}
                  >
                    {item.domain}
                  </span>
                </div>

                <span
                  className="relative z-10 shrink-0 rounded-lg px-4 py-2"
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: "1.5px solid #18181B",
                    fontFamily: BODY_FONT,
                    fontWeight: 800,
                    fontSize: 18,
                    color: "#18181B",
                  }}
                >
                  {item.tag}
                </span>
              </div>
            );
          })}
        </div>

        {/* Bold SAVE FOR LATER Stamp Floating Outside the List */}
        <div
          className="mt-4 flex w-full items-center justify-between rounded-2xl px-9 py-6"
          style={{
            backgroundColor: "#8B1E24",
            border: "2px solid #18181B",
            boxShadow: "6px 6px 0px #18181B",
            rotate: "-1.5deg",
            scale: interpolate(stampSpring, [0, 1], [0.85, 1]),
            opacity: interpolate(stampLocal, [0, 4], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <span
            style={{
              fontFamily: DISPLAY_FONT,
              fontWeight: 900,
              fontSize: 48,
              color: "#FFFFFF",
              letterSpacing: "-0.01em",
            }}
          >
            {stampLabel}
          </span>
          <span
            className="rounded-lg px-5 py-2.5"
            style={{
              backgroundColor: "#FFFFFF",
              border: "1.5px solid #18181B",
              fontFamily: MONO_FONT,
              fontWeight: 800,
              fontSize: 22,
              color: "#18181B",
            }}
          >
            BOOKMARK ✓
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

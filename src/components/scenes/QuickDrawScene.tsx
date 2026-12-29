import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";

const getLiveGuessState = (
  frame: number,
): { text: string; stageStart: number; isMatch: boolean } => {
  if (frame < 16) {
    return { text: "Waiting for your first stroke...", stageStart: 0, isMatch: false };
  }
  if (frame < 32) {
    return { text: "I see circle...", stageStart: 16, isMatch: false };
  }
  if (frame < 46) {
    return { text: "I see circle... or potato...", stageStart: 32, isMatch: false };
  }
  if (frame < 62) {
    return {
      text: "I see circle... or potato... or moon...",
      stageStart: 46,
      isMatch: false,
    };
  }
  if (frame < 76) {
    return { text: "I see crown...", stageStart: 62, isMatch: false };
  }
  if (frame < 90) {
    return { text: "I see crown... or mountain...", stageStart: 76, isMatch: false };
  }
  if (frame < 126) {
    return {
      text: "I see crown... or mountain... or owl...",
      stageStart: 90,
      isMatch: false,
    };
  }
  return { text: "Oh, I know, it's cat! ✅", stageStart: 126, isMatch: true };
};

export const QuickDrawScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 210 },
  });

  // Countdown timer ticks 00:20 -> 00:16 while actively drawing, then locks on match
  const drawFrame = Math.min(frame, 126);
  const secondsLeft = Math.max(
    15,
    20 - Math.floor(interpolate(drawFrame, [16, 126], [0, 4], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })),
  );

  // Stroke 1: Round head outline (frames 16..56)
  const headDraw = interpolate(frame, [16, 56], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Stroke 2: Left & right pointy ears (frames 60..94)
  const earsDraw = interpolate(frame, [60, 94], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Stroke 3: Eyes, nose & whiskers (frames 98..130)
  const faceDraw = interpolate(frame, [98, 130], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const guess = getLiveGuessState(frame);
  const guessSpring = spring({
    frame: Math.max(0, frame - guess.stageStart),
    fps,
    config: guess.isMatch
      ? { damping: 11, stiffness: 250, mass: 0.72 }
      : { damping: 16, stiffness: 230, mass: 0.7 },
  });

  // Green highlight flash when final stroke triggers the correct cat match
  const flashOpacity =
    guess.isMatch && frame <= 144
      ? interpolate(frame, [126, 132, 144], [0, 0.45, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  return (
    <AbsoluteFill
      className="overflow-hidden"
      style={{
        background: "linear-gradient(155deg, #FEF08A 0%, #FDE047 68%, #FACC15 100%)",
        backgroundImage: [
          "linear-gradient(155deg, rgba(254, 240, 138, 0.94) 0%, rgba(253, 224, 71, 0.94) 100%)",
          "linear-gradient(to right, rgba(24, 24, 27, 0.08) 1px, transparent 1px)",
          "linear-gradient(to bottom, rgba(24, 24, 27, 0.08) 1px, transparent 1px)",
        ].join(", "),
        backgroundSize: "100% 100%, 48px 48px, 48px 48px",
      }}
    >
      {/* Subtle dark bottom scrim so lower-center white/neon captions stay ultra legible */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[440px]"
        style={{
          background:
            "linear-gradient(180deg, rgba(7, 11, 20, 0) 0%, rgba(7, 11, 20, 0.72) 55%, rgba(7, 11, 20, 0.88) 100%)",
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
            backgroundColor: "#18181B",
            border: "4px solid #FFFFFF",
            boxShadow: "0 14px 28px rgba(0, 0, 0, 0.22)",
            scale: interpolate(headerSpring, [0, 1], [0.82, 1]),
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
            #01 // QUICK DRAW
          </span>
        </div>

        {/* Interactive quickdraw.withgoogle.com Doodle Pad UI */}
        <div
          className="flex w-full flex-col overflow-hidden rounded-3xl"
          style={{
            maxWidth: 940,
            height: 950,
            backgroundColor: "#FFFFFF",
            border: "6px solid #18181B",
            boxShadow: "0 18px 0 #18181B, 0 28px 56px rgba(0, 0, 0, 0.28)",
          }}
        >
          {/* Browser / Doodle Bar */}
          <div
            className="flex items-center justify-between px-7 py-4"
            style={{
              backgroundColor: "#18181B",
              color: "#FFFFFF",
            }}
          >
            <div className="flex items-center gap-3">
              <span className="h-3.5 w-3.5 rounded-full bg-[#EF4444]" />
              <span className="h-3.5 w-3.5 rounded-full bg-[#FBBF24]" />
              <span className="h-3.5 w-3.5 rounded-full bg-[#22C55E]" />
              <span
                className="ml-3"
                style={{
                  fontFamily: MONO_FONT,
                  fontWeight: 700,
                  fontSize: 22,
                  color: "#E4E4E7",
                }}
              >
                quickdraw.withgoogle.com
              </span>
            </div>

            {/* Live Countdown Timer */}
            <div
              className="rounded-xl px-4 py-1.5"
              style={{
                backgroundColor: guess.isMatch ? "#22C55E" : "#FDE047",
                color: guess.isMatch ? "#FFFFFF" : "#18181B",
                fontFamily: MONO_FONT,
                fontWeight: 900,
                fontSize: 24,
              }}
            >
              ⏱️ 00:{String(secondsLeft).padStart(2, "0")}
            </div>
          </div>

          {/* Prompt Bar */}
          <div
            className="flex items-center justify-between border-b-2 px-8 py-4"
            style={{
              backgroundColor: "#FFFDF5",
              borderColor: "#E4E4E7",
            }}
          >
            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 31,
                color: "#18181B",
              }}
            >
              Draw: <span style={{ textDecoration: "underline" }}>cat</span> in under 20 seconds
            </span>
            <span
              className="rounded-lg px-3.5 py-1"
              style={{
                backgroundColor: "#E0F2FE",
                fontFamily: MONO_FONT,
                fontWeight: 800,
                fontSize: 18,
                color: "#0369A1",
              }}
            >
              GOOGLE AI
            </span>
          </div>

          {/* White Sketch Canvas with Stroke-by-Stroke SVG Cat */}
          <div className="relative flex flex-1 flex-col justify-between bg-white">
            {/* Green match flash overlay */}
            {flashOpacity > 0 ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10"
                style={{
                  backgroundColor: "#22C55E",
                  opacity: flashOpacity,
                }}
              />
            ) : null}

            <div className="flex flex-1 items-center justify-center px-6 pt-2">
              <svg viewBox="0 0 560 410" className="h-full w-full">
                {/* Stroke 1: Cat Head Circle */}
                <path
                  d="M 280 105 C 360 105, 415 160, 415 235 C 415 312, 360 365, 280 365 C 200 365, 145 312, 145 235 C 145 160, 200 105, 280 105 Z"
                  fill="none"
                  stroke="#18181B"
                  strokeWidth="12"
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray="1"
                  strokeDashoffset={headDraw}
                />
                {/* Stroke 2: Left & Right Pointy Ears */}
                <path
                  d="M 168 165 L 152 55 L 234 115 M 392 165 L 408 55 L 326 115"
                  fill="none"
                  stroke="#18181B"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength={1}
                  strokeDasharray="1"
                  strokeDashoffset={earsDraw}
                />
                {/* Stroke 3: Eyes, Nose & Whiskers */}
                <path
                  d="M 225 215 L 225 225 M 335 215 L 335 225 M 266 258 L 294 258 L 280 274 Z M 190 245 L 115 230 M 190 268 L 110 275 M 370 245 L 445 230 M 370 268 L 450 275"
                  fill="none"
                  stroke="#18181B"
                  strokeWidth="11"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength={1}
                  strokeDasharray="1"
                  strokeDashoffset={faceDraw}
                />
              </svg>
            </div>

            {/* Live AI Guess Ticker / Speech Strip */}
            <div
              className="relative z-20 flex items-center justify-center border-t-4 px-6 py-5"
              style={{
                borderColor: "#18181B",
                backgroundColor: guess.isMatch ? "#22C55E" : "#18181B",
              }}
            >
              <div
                className="flex items-center gap-3 text-center"
                style={{
                  scale: guess.isMatch
                    ? interpolate(guessSpring, [0, 1], [0.82, 1.04])
                    : interpolate(guessSpring, [0, 1], [0.95, 1]),
                }}
              >
                <span style={{ fontSize: 30, lineHeight: 1 }}>🤖</span>
                <span
                  style={{
                    fontFamily: BODY_FONT,
                    fontWeight: 800,
                    fontSize: 30,
                    color: "#FFFFFF",
                  }}
                >
                  {guess.text}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

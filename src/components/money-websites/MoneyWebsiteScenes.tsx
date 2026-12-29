import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../../utils/fonts";
import { BrowserMockup } from "./BrowserMockup";

const SceneBadge: React.FC<{
  label: string;
  tag: string;
  accent: string;
}> = ({ label, tag, accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.78 },
  });

  return (
    <div className="flex w-full items-center justify-between gap-3">
      <div
        className="rounded-lg px-6 py-2"
        style={{
          backgroundColor: accent,
          border: "1.5px solid #18181B",
          boxShadow: "4px 4px 0px #18181B",
          scale: interpolate(pop, [0, 1], [0.88, 1]),
        }}
      >
        <span
          style={{
            fontFamily: DISPLAY_FONT,
            fontWeight: 900,
            fontSize: 30,
            color: "#FFFFFF",
            letterSpacing: "-0.01em",
          }}
        >
          {label}
        </span>
      </div>

      <div
        className="rounded-lg px-5 py-2"
        style={{
          backgroundColor: "#FFFFFF",
          border: "1.5px solid #18181B",
          boxShadow: "4px 4px 0px #18181B",
          scale: interpolate(pop, [0, 1], [0.9, 1]),
        }}
      >
        <span
          style={{
            fontFamily: MONO_FONT,
            fontWeight: 800,
            fontSize: 18,
            color: "#18181B",
          }}
        >
          {tag}
        </span>
      </div>
    </div>
  );
};

export const UTestScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const slideSpring = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 195, mass: 0.85 },
  });
  const slideY = interpolate(slideSpring, [0, 1], [70, 0]);
  const enterOpacity = interpolate(frame, [0, 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Very gentle subtle zoom without clipping edges
  const imageScale = interpolate(frame, [0, durationInFrames], [1.0, 1.03], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Animated cursor + click ripple around frame 96 ("find bugs" / quick-ting SFX)
  const cursorX = interpolate(frame, [45, 92], [220, -40], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cursorY = interpolate(frame, [45, 92], [110, 18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rippleProgress = interpolate(frame, [94, 118], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Bug Bounty Dashboard B-Roll Card below browser
  const reportText = "[CRITICAL] Checkout button unresponsive";
  const typedCount = Math.floor(
    interpolate(frame, [38, 92], [0, reportText.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const isBugApproved = frame >= 98;
  const payoutPop = spring({
    frame: Math.max(0, frame - 98),
    fps,
    config: { damping: 11, stiffness: 255 },
  });

  return (
    <AbsoluteFill>
      <div
        className="absolute inset-x-0 flex flex-col items-center gap-5 px-9"
        style={{
          top: 135,
          opacity: enterOpacity,
          translate: `0px ${slideY}px`,
        }}
      >
        <SceneBadge label="1. uTest" tag="QA TESTING • BUG BOUNTY" accent="#18181B" />

        {/* Matched-ratio uncropped screenshot inside browser frame */}
        <div className="relative w-full">
          <BrowserMockup
            url="utest.com"
            screenshotPaths={[
              "money-webites/screenshots/utest.png",
              "money-websites/screenshots/utest.png",
            ]}
            accentColor="#0284C7"
            imageScale={imageScale}
          />

          {/* Animated Cursor + Click Ripple on "find bugs" */}
          {frame >= 40 && frame <= 135 ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 z-30"
              style={{
                translate: `${cursorX}px ${cursorY}px`,
              }}
            >
              {frame >= 94 ? (
                <div
                  className="absolute -left-5 -top-5 h-14 w-14 rounded-full"
                  style={{
                    border: "3px solid #0284C7",
                    scale: interpolate(rippleProgress, [0, 1], [0.4, 2.1]),
                    opacity: 1 - rippleProgress,
                  }}
                />
              ) : null}
              <span style={{ fontSize: 38 }}>👆</span>
            </div>
          ) : null}
        </div>

        {/* Dedicated B-Roll Motion Graphic Below Browser Frame */}
        <div
          className="flex w-full flex-col gap-4 rounded-2xl p-6"
          style={{
            backgroundColor: "#FFFFFF",
            border: "2px solid #18181B",
            boxShadow: "6px 6px 0px #18181B",
          }}
        >
          <div className="flex items-center justify-between">
            <span
              style={{
                fontFamily: MONO_FONT,
                fontWeight: 800,
                fontSize: 18,
                color: "#8B1E24",
                letterSpacing: "0.06em",
              }}
            >
              BUG REPORT #402 // LIVE QUEUE
            </span>
            <span
              className="rounded-md px-3.5 py-1"
              style={{
                backgroundColor: isBugApproved ? "#15803D" : "#FFE047",
                border: "1.5px solid #18181B",
                fontFamily: MONO_FONT,
                fontWeight: 800,
                fontSize: 15,
                color: isBugApproved ? "#FFFFFF" : "#18181B",
              }}
            >
              {isBugApproved ? "VERIFIED & PAID ✓" : "REPORTING..."}
            </span>
          </div>

          <div
            className="flex items-center justify-between gap-4 rounded-xl px-5 py-4"
            style={{
              backgroundColor: "#F4F4F2",
              border: "1.5px solid #18181B",
            }}
          >
            <span
              className="truncate"
              style={{
                fontFamily: MONO_FONT,
                fontWeight: 700,
                fontSize: 23,
                color: "#18181B",
              }}
            >
              🐛 {reportText.slice(0, typedCount)}
              {frame >= 38 && frame <= 95 ? (
                <span style={{ color: "#0284C7" }}>|</span>
              ) : null}
            </span>

            <div
              className="shrink-0 rounded-xl px-5 py-2"
              style={{
                backgroundColor: "#15803D",
                border: "1.5px solid #18181B",
                boxShadow: "3px 3px 0px #18181B",
                scale: isBugApproved
                  ? interpolate(payoutPop, [0, 1], [0.6, 1])
                  : 0.9,
                opacity: isBugApproved ? 1 : 0.25,
              }}
            >
              <span
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontWeight: 900,
                  fontSize: 26,
                  color: "#FFFFFF",
                }}
              >
                +$25.00
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between px-1">
            <span
              style={{
                fontFamily: BODY_FONT,
                fontWeight: 700,
                fontSize: 20,
                color: "#18181B",
              }}
            >
              Test real apps &amp; earn per approved bug
            </span>
            <span
              style={{
                fontFamily: MONO_FONT,
                fontWeight: 800,
                fontSize: 16,
                color: "#0284C7",
              }}
            >
              NO RESUME NEEDED
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const RespondentScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const slideSpring = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 195, mass: 0.85 },
  });
  const slideX = interpolate(slideSpring, [0, 1], [70, 0]);
  const enterOpacity = interpolate(frame, [0, 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Gentle vertical scale settle (no horizontal clipping!)
  const imageScale = interpolate(frame, [0, durationInFrames], [1.0, 1.03], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Earnings counter climbs from $0 -> $150 leading up to 18.1s (local frame 230)
  const animatedEarnings = Math.round(
    interpolate(frame, [95, 224], [25, 150], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  // Notification card pops at local frame 75
  const inviteLocal = Math.max(0, frame - 75);
  const inviteSpring = spring({
    frame: inviteLocal,
    fps,
    config: { damping: 14, stiffness: 220 },
  });

  // "$150+ PER INTERVIEW" bouncy spring pop around 18.1s global (local frame 230)
  const moneyDelay = 224;
  const moneyLocal = Math.max(0, frame - moneyDelay);
  const moneySpring = spring({
    frame: moneyLocal,
    fps,
    config: { damping: 10, stiffness: 260, mass: 0.72 },
  });

  return (
    <AbsoluteFill>
      <div
        className="absolute inset-x-0 flex flex-col items-center gap-5 px-9"
        style={{
          top: 135,
          opacity: enterOpacity,
          translate: `${slideX}px 0px`,
        }}
      >
        <SceneBadge label="2. Respondent" tag="RESEARCH INTERVIEWS" accent="#15803D" />

        {/* Uncropped Matched-Ratio Browser Frame */}
        <BrowserMockup
          url="respondent.io"
          screenshotPaths={[
            "money-webites/screenshots/respondent.png",
            "money-websites/screenshots/respondent.png",
          ]}
          accentColor="#15803D"
          imageScale={imageScale}
        />

        {/* Dedicated B-Roll Payout Dashboard + Notification Below Browser Frame */}
        <div className="flex w-full flex-col gap-4">
          {/* Invite Notification Row */}
          <div
            className="flex items-center justify-between gap-4 rounded-2xl px-6 py-4"
            style={{
              backgroundColor: "#FFFFFF",
              border: "2px solid #18181B",
              boxShadow: "5px 5px 0px #18181B",
              scale: interpolate(inviteSpring, [0, 1], [0.88, 1]),
              opacity: interpolate(inviteLocal, [0, 5], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <div className="flex items-center gap-3.5">
              <span
                className="flex h-11 w-11 items-center justify-center rounded-xl"
                style={{
                  backgroundColor: "#F4F4F2",
                  border: "1.5px solid #18181B",
                  fontSize: 22,
                }}
              >
                📅
              </span>
              <div className="flex flex-col">
                <span
                  style={{
                    fontFamily: DISPLAY_FONT,
                    fontWeight: 800,
                    fontSize: 24,
                    color: "#18181B",
                  }}
                >
                  45-Min Product Research Call
                </span>
                <span
                  style={{
                    fontFamily: BODY_FONT,
                    fontWeight: 600,
                    fontSize: 18,
                    color: "#52525B",
                  }}
                >
                  Share opinions • Remote 1-on-1 interview
                </span>
              </div>
            </div>

            <span
              className="rounded-xl px-4 py-2"
              style={{
                backgroundColor: "#FFE047",
                border: "1.5px solid #18181B",
                fontFamily: MONO_FONT,
                fontWeight: 900,
                fontSize: 24,
                color: "#18181B",
              }}
            >
              ${animatedEarnings}
            </span>
          </div>

          {/* Bold Glowing "$150+ PER INTERVIEW 💵" Stamp */}
          <div className="flex justify-center pt-1">
            <div
              className="rounded-2xl px-10 py-4"
              style={{
                backgroundColor: "#15803D",
                border: "2px solid #18181B",
                boxShadow:
                  "6px 6px 0px #18181B, 0 0 36px rgba(21, 128, 61, 0.35)",
                scale: interpolate(moneySpring, [0, 1], [0.58, 1]),
                opacity: interpolate(moneyLocal, [0, 4], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                rotate: "-1.5deg",
              }}
            >
              <span
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontWeight: 900,
                  fontSize: 38,
                  color: "#FFFFFF",
                  whiteSpace: "nowrap",
                }}
              >
                $150+ PER INTERVIEW 💵
              </span>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const PayhipScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 200, mass: 0.84 },
  });
  const enterOpacity = interpolate(frame, [0, 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtle zoom-out without clipping sides
  const imageScale = interpolate(frame, [0, durationInFrames], [1.03, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Floating pill tags ("Ebooks", "Templates") pop in around 22.7s global (local frame 72)
  const tagDelay = 68;
  const ebooksLocal = Math.max(0, frame - tagDelay);
  const templatesLocal = Math.max(0, frame - (tagDelay + 12));

  const ebooksSpring = spring({
    frame: ebooksLocal,
    fps,
    config: { damping: 12, stiffness: 250, mass: 0.7 },
  });
  const templatesSpring = spring({
    frame: templatesLocal,
    fps,
    config: { damping: 12, stiffness: 250, mass: 0.7 },
  });

  const floatA = Math.sin((frame / fps) * 2.4) * 6;
  const floatB = Math.cos((frame / fps) * 2.2 + 0.9) * 6;

  // Live Sales Notification Feed B-Roll below browser
  const sale1Local = Math.max(0, frame - 96);
  const sale2Local = Math.max(0, frame - 122);
  const sale1Spring = spring({
    frame: sale1Local,
    fps,
    config: { damping: 14, stiffness: 230 },
  });
  const sale2Spring = spring({
    frame: sale2Local,
    fps,
    config: { damping: 14, stiffness: 230 },
  });

  return (
    <AbsoluteFill>
      <div
        className="absolute inset-x-0 flex flex-col items-center gap-5 px-9"
        style={{
          top: 135,
          opacity: enterOpacity,
          scale: interpolate(enterSpring, [0, 1], [0.96, 1]),
        }}
      >
        <SceneBadge label="3. Payhip" tag="DIGITAL STOREFRONT" accent="#8B1E24" />

        <div className="relative w-full">
          <BrowserMockup
            url="payhip.com"
            screenshotPaths={[
              "money-webites/screenshots/payhip.png",
              "money-websites/screenshots/payhip.png",
            ]}
            accentColor="#8B1E24"
            imageScale={imageScale}
          />

          {/* Floating Tag 1: Ebooks (positioned outside top-left edge) */}
          <div
            className="absolute -left-2 -top-4 rounded-xl px-6 py-2.5"
            style={{
              backgroundColor: "#FFE047",
              border: "2px solid #18181B",
              boxShadow: "4px 4px 0px #18181B",
              rotate: "-4deg",
              translate: `0px ${floatA}px`,
              scale: interpolate(ebooksSpring, [0, 1], [0.6, 1]),
              opacity: interpolate(ebooksLocal, [0, 4], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 28,
                color: "#18181B",
              }}
            >
              📘 Ebooks
            </span>
          </div>

          {/* Floating Tag 2: Templates (positioned outside bottom-right edge) */}
          <div
            className="absolute -bottom-4 -right-2 rounded-xl px-6 py-2.5"
            style={{
              backgroundColor: "#15803D",
              border: "2px solid #18181B",
              boxShadow: "4px 4px 0px #18181B",
              rotate: "3.5deg",
              translate: `0px ${floatB}px`,
              scale: interpolate(templatesSpring, [0, 1], [0.6, 1]),
              opacity: interpolate(templatesLocal, [0, 4], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <span
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 28,
                color: "#FFFFFF",
              }}
            >
              🎨 Templates
            </span>
          </div>
        </div>

        {/* Dedicated B-Roll Live Sales Feed Below Browser Frame */}
        <div className="flex w-full flex-col gap-3 pt-2">
          {[
            {
              title: "🛒 New Sale: Notion Budget Template",
              amount: "+$29.00",
              springVal: sale1Spring,
              local: sale1Local,
            },
            {
              title: "🛒 New Sale: Beginner Creator Ebook",
              amount: "+$19.00",
              springVal: sale2Spring,
              local: sale2Local,
            },
          ].map((sale) => (
            <div
              key={sale.title}
              className="flex items-center justify-between gap-4 rounded-2xl px-6 py-4"
              style={{
                backgroundColor: "#FFFFFF",
                border: "2px solid #18181B",
                boxShadow: "5px 5px 0px #18181B",
                scale: interpolate(sale.springVal, [0, 1], [0.88, 1]),
                opacity: interpolate(sale.local, [0, 4], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              <span
                style={{
                  fontFamily: BODY_FONT,
                  fontWeight: 800,
                  fontSize: 23,
                  color: "#18181B",
                }}
              >
                {sale.title}
              </span>
              <span
                className="shrink-0 rounded-lg px-4 py-1.5"
                style={{
                  backgroundColor: "#15803D",
                  border: "1.5px solid #18181B",
                  fontFamily: MONO_FONT,
                  fontWeight: 900,
                  fontSize: 20,
                  color: "#FFFFFF",
                }}
              >
                {sale.amount}
              </span>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

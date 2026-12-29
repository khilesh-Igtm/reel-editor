import React from "react";
import {
  Img,
  getStaticFiles,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { NarratorExpression, ReelCaption, ReelScene, ReelTheme } from "../types/reel";

export type NarratorCharacterProps = {
  captions: ReelCaption[];
  scenes?: ReelScene[];
  expression?: NarratorExpression;
  theme?: ReelTheme;
  position?: "bottom-right" | "bottom-center";
  bottomOffset?: number;
  rightOffset?: number;
  size?: number;
};

const EXPRESSION_BG: Record<NarratorExpression, string> = {
  explaining: "#E0F2FE",
  shocked: "#FEE2E2",
  confident: "#FEF3C7",
  thinking: "#EDE9FE",
};

const CYBER_EXPRESSION_BG: Record<NarratorExpression, string> = {
  explaining: "#0B1528",
  shocked: "#1F1020",
  confident: "#0B1F1E",
  thinking: "#141229",
};

const resolveCustomCharacterSrc = (): string | null => {
  const files = getStaticFiles();
  const match = files.find(
    (f) => f.name === "character.png" || f.name === "media/character.png",
  );
  return match ? match.src : null;
};

export const NarratorCharacter: React.FC<NarratorCharacterProps> = ({
  captions,
  scenes,
  expression: fallbackExpression = "explaining",
  theme = "paper",
  position = "bottom-right",
  bottomOffset,
  rightOffset,
  size,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const currentTime = frame / fps;
  const activeScene = scenes?.find(
    (s) => currentTime >= s.start && currentTime < s.end,
  );
  const expression: NarratorExpression =
    activeScene?.expression ?? fallbackExpression;

  // Entrance pop at start of composition
  const entrance = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 200, mass: 0.8 },
  });

  // Check if any caption word is actively spoken at current playback time
  const isSpeaking = captions.some(
    (word) =>
      currentTime >= word.start - 0.02 && currentTime <= word.end + 0.02,
  );

  // Subtle head/shoulder bounce when speaking vs calm idle breathing
  const speakWave = Math.sin((frame / fps) * Math.PI * 6.5);
  const idleWave = Math.sin((frame / fps) * Math.PI * 1.4);

  const bobY = isSpeaking ? -Math.abs(speakWave) * 5.5 : idleWave * 2;
  const headTiltDeg = isSpeaking
    ? speakWave * 2.2
    : expression === "confident"
      ? -2
      : expression === "thinking"
        ? 3
        : 0;

  // Deterministic mouth state synced to voiceover speech cadence (~11 changes/sec)
  const mouthCycle = Math.floor((frame * 11) / fps) % 3;
  const isBlinking = frame % 96 >= 92;

  const customCharacterSrc = resolveCustomCharacterSrc();
  const stickerScale =
    interpolate(entrance, [0, 1], [0.6, 1]) *
    (isSpeaking ? 1 + Math.abs(speakWave) * 0.015 : 1);

  const isCyber = theme === "cyber";
  const isEditorial = theme === "editorial";
  const badgeSize = size ?? (isCyber ? 220 : isEditorial ? 245 : 260);
  const resolvedBottom =
    bottomOffset ?? (position === "bottom-center" ? 140 : isCyber ? 170 : 180);
  const resolvedRight = rightOffset ?? (isCyber ? 36 : 40);

  return (
    <div
      className="pointer-events-none absolute z-50"
      style={{
        bottom: resolvedBottom,
        ...(position === "bottom-center"
          ? { left: (1080 - badgeSize) / 2 }
          : { right: resolvedRight }),
        width: badgeSize,
        height: badgeSize,
        scale: stickerScale,
        translate: `0px ${bobY}px`,
        rotate: `${headTiltDeg}deg`,
      }}
    >
      {/* Crisp white sticker border in paper mode, cyan rim in cyber, monochrome ink frame in editorial */}
      <div
        className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full"
        style={{
          backgroundColor: isEditorial
            ? "#FFFFFF"
            : isCyber
              ? CYBER_EXPRESSION_BG[expression]
              : EXPRESSION_BG[expression],
          border: isEditorial
            ? "2.5px solid #18181B"
            : isCyber
              ? "4px solid #00D8FF"
              : "6px solid #FFFFFF",
          boxShadow: isEditorial
            ? "5px 5px 0px #18181B"
            : isCyber
              ? "0 0 28px rgba(0, 216, 255, 0.42), 0 18px 36px rgba(0, 0, 0, 0.55)"
              : "0 18px 36px rgba(0, 0, 0, 0.24), 0 6px 12px rgba(0, 0, 0, 0.14)",
        }}
      >
        {customCharacterSrc ? (
          <Img
            src={customCharacterSrc}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        ) : (
          <svg
            viewBox="0 0 260 260"
            className="h-full w-full"
            aria-label="Shinobi Chibi Narrator"
          >
            {/* Subtle radial comic highlight behind character */}
            <circle cx="130" cy="135" r="102" fill="#FFFFFF" fillOpacity="0.45" />

            {/* Expression background accent */}
            {expression === "shocked" && (
              <g stroke="#EF4444" strokeWidth="4" strokeLinecap="round">
                <line x1="34" y1="74" x2="52" y2="88" />
                <line x1="226" y1="74" x2="208" y2="88" />
                <line x1="130" y1="22" x2="130" y2="38" />
              </g>
            )}
            {expression === "thinking" && (
              <text
                x="202"
                y="72"
                fontSize="32"
                fontWeight="900"
                fill="#7C3AED"
              >
                ?
              </text>
            )}
            {expression === "confident" && (
              <path
                d="M 205 62 L 211 74 L 224 78 L 211 82 L 205 94 L 199 82 L 186 78 L 199 74 Z"
                fill="#F59E0B"
              />
            )}

            {/* Headband tails fluttering slightly */}
            <path
              d="M 192 98 C 216 94, 232 104, 240 116 C 224 114, 210 110, 194 108 Z"
              fill="#1E293B"
            />
            <path
              d="M 190 106 C 214 108, 228 122, 234 134 C 218 128, 206 120, 188 114 Z"
              fill="#334155"
            />

            {/* Shoulders & High-Collar Shinobi Jacket */}
            <path
              d="M 48 260 C 52 204, 84 186, 130 186 C 176 186, 208 204, 212 260 Z"
              fill="#1E293B"
              stroke="#0F172A"
              strokeWidth="4"
            />
            {/* High collar flaps */}
            <path
              d="M 74 196 L 96 174 L 116 208 Z"
              fill="#334155"
              stroke="#0F172A"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <path
              d="M 186 196 L 164 174 L 144 208 Z"
              fill="#334155"
              stroke="#0F172A"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            {/* Jacket yellow zipper/accent stripe */}
            <line
              x1="130"
              y1="202"
              x2="130"
              y2="260"
              stroke="#FFE047"
              strokeWidth="6"
              strokeLinecap="round"
            />

            {/* Neck */}
            <rect
              x="114"
              y="168"
              width="32"
              height="28"
              rx="10"
              fill="#F6C8A8"
            />
            <path d="M 114 174 Q 130 186 146 174 L 146 168 L 114 168 Z" fill="#E2A884" />

            {/* Ears */}
            <ellipse
              cx="68"
              cy="128"
              rx="11"
              ry="15"
              fill="#F6C8A8"
              stroke="#18181B"
              strokeWidth="3.5"
            />
            <ellipse
              cx="192"
              cy="128"
              rx="11"
              ry="15"
              fill="#F6C8A8"
              stroke="#18181B"
              strokeWidth="3.5"
            />

            {/* Back spiky hair silhouette */}
            <path
              d="M 60 116 L 42 96 L 64 88 L 48 60 L 82 64 L 94 34 L 122 50 L 144 28 L 160 52 L 194 42 L 190 74 L 216 84 L 198 106 L 204 126 L 56 126 Z"
              fill="#1E1B4B"
              stroke="#0F172A"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />

            {/* Chibi Face */}
            <path
              d="M 72 104 C 72 152, 92 178, 130 178 C 168 178, 188 152, 188 104 C 188 74, 162 62, 130 62 C 98 62, 72 74, 72 104 Z"
              fill="#FDE0C6"
              stroke="#18181B"
              strokeWidth="4"
            />

            {/* Soft rosy anime cheek blush */}
            <ellipse cx="89" cy="138" rx="10" ry="5.5" fill="#FB7185" fillOpacity="0.45" />
            <ellipse cx="171" cy="138" rx="10" ry="5.5" fill="#FB7185" fillOpacity="0.45" />

            {/* Shinobi Headband */}
            <path
              d="M 68 88 Q 130 74 192 88 L 192 108 Q 130 94 68 108 Z"
              fill="#27272A"
              stroke="#18181B"
              strokeWidth="3.5"
            />
            {/* Metallic forehead plate */}
            <rect
              x="98"
              y="81"
              width="64"
              height="24"
              rx="6"
              fill="#E4E4E7"
              stroke="#18181B"
              strokeWidth="3"
            />
            {/* Engraved shinobi leaf/spark emblem */}
            <path
              d="M 124 93 C 124 87, 136 87, 136 93 C 136 98, 128 99, 126 95 C 129 95, 132 94, 131 91"
              fill="none"
              stroke="#3F3F46"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="105" cy="93" r="2" fill="#52525B" />
            <circle cx="155" cy="93" r="2" fill="#52525B" />

            {/* Front spiky bangs overlapping headband */}
            <path
              d="M 66 102 L 78 124 L 88 100 L 104 120 L 116 96 L 134 118 L 146 96 L 164 118 L 174 100 L 194 116 L 190 88 Q 130 62 68 88 Z"
              fill="#1E1B4B"
              stroke="#0F172A"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            {/* Subtle anime hair highlight */}
            <path
              d="M 94 76 Q 130 66 164 76"
              fill="none"
              stroke="#4F46E5"
              strokeWidth="4"
              strokeLinecap="round"
              strokeOpacity="0.6"
            />

            {/* Expressive Eyes */}
            {isBlinking ? (
              <g stroke="#18181B" strokeWidth="4.5" strokeLinecap="round">
                <path d="M 88 126 Q 100 132 112 126" fill="none" />
                <path d="M 148 126 Q 160 132 172 126" fill="none" />
              </g>
            ) : expression === "shocked" ? (
              <g>
                <circle
                  cx="100"
                  cy="126"
                  r="13"
                  fill="#FFFFFF"
                  stroke="#18181B"
                  strokeWidth="3.5"
                />
                <circle
                  cx="160"
                  cy="126"
                  r="13"
                  fill="#FFFFFF"
                  stroke="#18181B"
                  strokeWidth="3.5"
                />
                <circle cx="100" cy="126" r="5" fill="#18181B" />
                <circle cx="160" cy="126" r="5" fill="#18181B" />
                <circle cx="103" cy="123" r="2" fill="#FFFFFF" />
                <circle cx="163" cy="123" r="2" fill="#FFFFFF" />
              </g>
            ) : (
              <g>
                {/* Left Eye */}
                <ellipse
                  cx="100"
                  cy="126"
                  rx="11.5"
                  ry={expression === "confident" ? 9.5 : 12}
                  fill="#FFFFFF"
                  stroke="#18181B"
                  strokeWidth="3.5"
                />
                <circle
                  cx={expression === "thinking" ? 96 : 101}
                  cy={expression === "thinking" ? 123 : 127}
                  r="7.5"
                  fill="#1E1B4B"
                />
                <circle
                  cx={expression === "thinking" ? 98 : 103}
                  cy={expression === "thinking" ? 120 : 123}
                  r="3"
                  fill="#FFFFFF"
                />

                {/* Right Eye */}
                <ellipse
                  cx="160"
                  cy="126"
                  rx="11.5"
                  ry={expression === "confident" ? 9.5 : 12}
                  fill="#FFFFFF"
                  stroke="#18181B"
                  strokeWidth="3.5"
                />
                <circle
                  cx={expression === "thinking" ? 156 : 159}
                  cy={expression === "thinking" ? 123 : 127}
                  r="7.5"
                  fill="#1E1B4B"
                />
                <circle
                  cx={expression === "thinking" ? 158 : 161}
                  cy={expression === "thinking" ? 120 : 123}
                  r="3"
                  fill="#FFFFFF"
                />
              </g>
            )}

            {/* Eyebrows per expression */}
            {expression === "shocked" ? (
              <g stroke="#18181B" strokeWidth="3.8" strokeLinecap="round" fill="none">
                <path d="M 88 108 Q 100 101 112 108" />
                <path d="M 148 108 Q 160 101 172 108" />
              </g>
            ) : expression === "confident" ? (
              <g stroke="#18181B" strokeWidth="4" strokeLinecap="round" fill="none">
                <path d="M 88 110 L 112 115" />
                <path d="M 172 110 L 148 115" />
              </g>
            ) : expression === "thinking" ? (
              <g stroke="#18181B" strokeWidth="3.8" strokeLinecap="round" fill="none">
                <path d="M 88 111 Q 100 104 112 111" />
                <path d="M 148 114 L 172 112" />
              </g>
            ) : (
              <g stroke="#18181B" strokeWidth="3.8" strokeLinecap="round" fill="none">
                <path d="M 88 112 Q 100 108 112 112" />
                <path d="M 148 112 Q 160 108 172 112" />
              </g>
            )}

            {/* Nose */}
            <path
              d="M 128 136 L 131 141 L 127 142"
              fill="none"
              stroke="#B45309"
              strokeOpacity="0.55"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Voiceover-Synced Mouth */}
            {isSpeaking ? (
              mouthCycle === 0 ? (
                /* Open wide talking */
                <g>
                  <path
                    d="M 116 150 Q 130 148 144 150 C 144 166, 116 166, 116 150 Z"
                    fill="#991B1B"
                    stroke="#18181B"
                    strokeWidth="3.5"
                  />
                  <path d="M 121 151 L 139 151 L 137 154 L 123 154 Z" fill="#FFFFFF" />
                  <ellipse cx="130" cy="160" rx="7" ry="3.5" fill="#FB7185" />
                </g>
              ) : mouthCycle === 1 ? (
                /* Rounded O vowel shape */
                <ellipse
                  cx="130"
                  cy="155"
                  rx="8.5"
                  ry="9.5"
                  fill="#991B1B"
                  stroke="#18181B"
                  strokeWidth="3.5"
                />
              ) : (
                /* Mid open consonant */
                <path
                  d="M 118 152 Q 130 150 142 152 Q 130 161 118 152 Z"
                  fill="#991B1B"
                  stroke="#18181B"
                  strokeWidth="3.5"
                />
              )
            ) : expression === "shocked" ? (
              <ellipse
                cx="130"
                cy="155"
                rx="6.5"
                ry="8"
                fill="#991B1B"
                stroke="#18181B"
                strokeWidth="3.5"
              />
            ) : expression === "confident" ? (
              <path
                d="M 118 153 Q 132 160 144 150"
                fill="none"
                stroke="#18181B"
                strokeWidth="3.8"
                strokeLinecap="round"
              />
            ) : expression === "thinking" ? (
              <path
                d="M 122 154 Q 130 152 138 155"
                fill="none"
                stroke="#18181B"
                strokeWidth="3.6"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M 119 152 Q 130 160 141 152"
                fill="none"
                stroke="#18181B"
                strokeWidth="3.8"
                strokeLinecap="round"
              />
            )}
          </svg>
        )}
      </div>
    </div>
  );
};

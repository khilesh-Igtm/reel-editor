import React from "react";
import { Img, getStaticFiles, useCurrentFrame, useVideoConfig } from "remotion";
import { MONO_FONT } from "../../utils/fonts";

export const resolveMoneyStaticAsset = (
  candidatePaths: readonly string[],
): string | null => {
  const files = getStaticFiles();
  for (const candidate of candidatePaths) {
    const normalized = candidate.replace(/^\/+/, "");
    const match = files.find((file) => file.name === normalized);
    if (match) {
      return match.src;
    }
  }
  return null;
};

export type BrowserMockupProps = {
  url: string;
  screenshotPaths: readonly string[];
  accentColor: string;
  imageScale?: number;
  imageTranslateY?: number;
};

export const BrowserMockup: React.FC<BrowserMockupProps> = ({
  url,
  screenshotPaths,
  accentColor,
  imageScale = 1,
  imageTranslateY = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const src = resolveMoneyStaticAsset(screenshotPaths);

  // Subtle animated highlight glow breathing along the browser border
  const glowStrength = 0.22 + 0.14 * Math.sin((frame / fps) * Math.PI * 1.8);

  return (
    <div
      className="w-full overflow-hidden rounded-2xl"
      style={{
        backgroundColor: "#FFFFFF",
        border: "2px solid #18181B",
        boxShadow: `6px 6px 0px #18181B, 0 0 36px ${accentColor}${Math.round(glowStrength * 255)
          .toString(16)
          .padStart(2, "0")}`,
      }}
    >
      {/* Crisp Editorial Browser Top Bar */}
      <div
        className="flex items-center justify-between gap-4 px-5 py-3"
        style={{
          backgroundColor: "#FFFFFF",
          borderBottom: "2px solid #18181B",
        }}
      >
        <div className="flex items-center gap-2">
          <span
            className="h-3.5 w-3.5 rounded-full"
            style={{ backgroundColor: "#18181B" }}
          />
          <span
            className="h-3.5 w-3.5 rounded-full"
            style={{ backgroundColor: accentColor }}
          />
          <span
            className="h-3.5 w-3.5 rounded-full"
            style={{
              backgroundColor: "#F4F4F2",
              border: "1.5px solid #18181B",
            }}
          />
        </div>

        <div
          className="flex flex-1 items-center gap-2 rounded-lg px-4 py-1.5"
          style={{
            backgroundColor: "#F4F4F2",
            border: "1.5px solid #18181B",
          }}
        >
          <span style={{ fontSize: 15 }}>🔒</span>
          <span
            style={{
              fontFamily: MONO_FONT,
              fontWeight: 700,
              fontSize: 19,
              color: "#18181B",
            }}
          >
            {url}
          </span>
        </div>

        <span
          className="rounded-md px-3 py-1"
          style={{
            backgroundColor: accentColor,
            border: "1.5px solid #18181B",
            fontFamily: MONO_FONT,
            fontWeight: 800,
            fontSize: 13,
            color: "#FFFFFF",
          }}
        >
          LIVE
        </span>
      </div>

      {/* Matched-aspect viewport (~2.19:1) so 1896x864 screenshots fit edge-to-edge cleanly without clipping */}
      <div
        className="relative w-full overflow-hidden"
        style={{
          aspectRatio: "1896 / 864",
          backgroundColor: "#F4F4F2",
        }}
      >
        {src ? (
          <Img
            src={src}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              objectPosition: "center center",
              scale: imageScale,
              translate: `0px ${imageTranslateY}px`,
            }}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-zinc-700">
            <span style={{ fontFamily: MONO_FONT, fontSize: 22 }}>{url}</span>
          </div>
        )}
      </div>
    </div>
  );
};

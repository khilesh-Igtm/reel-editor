import React from "react";
import {
  OffthreadVideo,
  getStaticFiles,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BODY_FONT, MONO_FONT } from "../../utils/fonts";

class VideoErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  override render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

const resolveClipSrc = (mediaUrl?: string): string | null => {
  if (!mediaUrl) {
    return null;
  }
  const normalized = mediaUrl.replace(/^\/+/, "");
  const files = getStaticFiles();
  const match = files.find((file) => file.name === normalized);
  return match ? match.src : null;
};

export type EditorialBrowserFrameProps = {
  url: string;
  mediaUrl?: string;
  playbackRate?: number;
  viewportHeight?: number;
  maxWidth?: number;
};

export const EditorialBrowserFrame: React.FC<EditorialBrowserFrameProps> = ({
  url,
  mediaUrl,
  playbackRate = 0.72,
  viewportHeight = 705,
  maxWidth = 1008,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const entrance = spring({
    frame: Math.max(0, frame - 3),
    fps,
    config: { damping: 18, stiffness: 220, mass: 0.85 },
  });

  const pushZoomScale = interpolate(
    frame,
    [0, Math.max(durationInFrames, 2)],
    [1.0, 1.05],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const resolvedSrc = resolveClipSrc(mediaUrl);
  const clipName = mediaUrl ?? `clips/${url.split(".")[0]}.mp4`;

  const placeholderView = (
    <div
      className="flex h-full w-full flex-col items-center justify-center gap-3 px-8 text-center"
      style={{
        backgroundColor: "#F4F4F2",
        scale: pushZoomScale,
      }}
    >
      <div
        className="rounded-xl px-5 py-2"
        style={{
          backgroundColor: "#FFFFFF",
          border: "1.5px solid #18181B",
          boxShadow: "3px 3px 0px #18181B",
        }}
      >
        <span
          style={{
            fontFamily: MONO_FONT,
            fontWeight: 700,
            fontSize: 20,
            color: "#8B1E24",
          }}
        >
          SCREEN RECORDING SLOT
        </span>
      </div>
      <span
        style={{
          fontFamily: MONO_FONT,
          fontWeight: 600,
          fontSize: 22,
          color: "#18181B",
        }}
      >
        Drop clip: public/{clipName}
      </span>
    </div>
  );

  return (
    <div
      className="w-full overflow-hidden rounded-2xl"
      style={{
        maxWidth,
        backgroundColor: "#FFFFFF",
        border: "1.5px solid #18181B",
        boxShadow: "4px 4px 0px #18181B",
        scale: interpolate(entrance, [0, 1], [0.97, 1]),
        opacity: interpolate(frame, [0, 5], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      }}
    >
      {/* Sleek Minimal Editorial Address Bar */}
      <div
        className="flex items-center justify-between gap-4 px-5 py-2.5"
        style={{
          backgroundColor: "#FFFFFF",
          borderBottom: "1.5px solid #18181B",
        }}
      >
        <div className="flex items-center gap-2">
          <span
            className="h-3 w-3 rounded-full"
            style={{ backgroundColor: "#18181B" }}
          />
          <span
            className="h-3 w-3 rounded-full"
            style={{ backgroundColor: "#8B1E24" }}
          />
          <span
            className="h-3 w-3 rounded-full"
            style={{
              backgroundColor: "#F4F4F2",
              border: "1.5px solid #18181B",
            }}
          />
        </div>

        <div
          className="flex flex-1 items-center gap-2 rounded-lg px-4 py-1"
          style={{
            backgroundColor: "#F4F4F2",
            border: "1.5px solid #18181B",
          }}
        >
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
            backgroundColor: "#8B1E24",
            fontFamily: BODY_FONT,
            fontWeight: 700,
            fontSize: 14,
            color: "#FFFFFF",
            letterSpacing: "0.06em",
          }}
        >
          WEB TOOL
        </span>
      </div>

      {/* Edge-to-Edge B-Roll Viewport (objectFit: cover, zero black bars) */}
      <div
        className="relative w-full overflow-hidden"
        style={{
          height: viewportHeight,
          backgroundColor: "#F4F4F2",
        }}
      >
        {resolvedSrc ? (
          <VideoErrorBoundary fallback={placeholderView}>
            <div
              className="h-full w-full"
              style={{ scale: pushZoomScale }}
            >
              <OffthreadVideo
                src={resolvedSrc}
                muted
                playbackRate={playbackRate}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center center",
                }}
              />
            </div>
          </VideoErrorBoundary>
        ) : (
          placeholderView
        )}
      </div>
    </div>
  );
};


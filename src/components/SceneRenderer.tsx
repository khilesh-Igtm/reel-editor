import { Audio } from "@remotion/media";
import React from "react";
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  Sequence,
  getStaticFiles,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  ReelCameraZoom,
  ReelScene,
  ReelSfx,
  ReelSticker,
  ReelStickerPosition,
} from "../types/reel";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../utils/fonts";
import { CutoutElement, CutoutEntranceDirection } from "./CutoutElement";
import { BrainGamesOutro } from "./scenes/BrainGamesOutro";
import { ConnectionsGrid } from "./scenes/ConnectionsGrid";
import { DoomscrollAlert } from "./scenes/DoomscrollAlert";
import { FermiMeter } from "./scenes/FermiMeter";
import { MurdleBoard } from "./scenes/MurdleBoard";

const VIDEO_EXT_REGEX = /\.(mp4|mov|webm|m4v)$/i;

const STICKER_PALETTES = [
  { bg: "#FFE047", text: "#18181B" },
  { bg: "#22D3EE", text: "#18181B" },
  { bg: "#FF4D4D", text: "#FFFFFF" },
  { bg: "#FFFDF8", text: "#18181B" },
] as const;

const SFX_EXTENSIONS = ["mp3", "wav", "ogg", "m4a"] as const;

class MediaErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback?: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback?: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  override render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null;
    }
    return this.props.children;
  }
}

const resolvePublicAsset = (candidatePath: string): string | null => {
  if (
    candidatePath.startsWith("http://") ||
    candidatePath.startsWith("https://")
  ) {
    return candidatePath;
  }

  const normalized = candidatePath.replace(/^\/+/, "");
  const files = getStaticFiles();

  const exact = files.find(
    (f) => f.name === normalized || f.name === `media/${normalized}`,
  );
  return exact ? exact.src : null;
};

const resolveSfxAsset = (sfx: ReelSfx): string | null => {
  const files = getStaticFiles();
  for (const ext of SFX_EXTENSIONS) {
    const match = files.find(
      (f) => f.name === `sfx/${sfx}.${ext}` || f.name === `${sfx}.${ext}`,
    );
    if (match) {
      return match.src;
    }
  }
  return null;
};

const SafeSfxAudio: React.FC<{ sfx: ReelSfx; volume?: number }> = ({
  sfx,
  volume = 0.45,
}) => {
  const src = resolveSfxAsset(sfx);
  if (!src) {
    return null;
  }
  return (
    <MediaErrorBoundary>
      <Audio src={src} volume={volume} />
    </MediaErrorBoundary>
  );
};

const CameraRig: React.FC<{
  cameraZoom?: ReelCameraZoom;
  children: React.ReactNode;
}> = ({ cameraZoom = "none", children }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const endFrame = Math.max(durationInFrames, 2);

  const scale =
    cameraZoom === "zoom-in"
      ? interpolate(frame, [0, endFrame], [1.0, 1.1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : cameraZoom === "zoom-out"
        ? interpolate(frame, [0, endFrame], [1.1, 1.0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : cameraZoom === "pan-left"
          ? 1.08
          : 1.0;

  const translateX =
    cameraZoom === "pan-left"
      ? interpolate(frame, [0, endFrame], [28, -28], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  return (
    <div
      className="h-full w-full"
      style={{
        scale,
        translate: `${translateX}px 0px`,
      }}
    >
      {children}
    </div>
  );
};

const MediaFrame: React.FC<{
  mediaUrl?: string;
  label?: string;
  cameraZoom?: ReelCameraZoom;
}> = ({ mediaUrl, label, cameraZoom = "zoom-in" }) => {
  const resolvedSrc = mediaUrl ? resolvePublicAsset(mediaUrl) : null;
  const isVideo = mediaUrl ? VIDEO_EXT_REGEX.test(mediaUrl) : false;

  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{ backgroundColor: "#232129" }}
    >
      <CameraRig cameraZoom={cameraZoom}>
        {resolvedSrc ? (
          <MediaErrorBoundary
            fallback={
              <div className="flex h-full w-full items-center justify-center bg-zinc-900 text-white">
                {label ?? "Media"}
              </div>
            }
          >
            {isVideo ? (
              <OffthreadVideo
                src={resolvedSrc}
                muted
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            ) : (
              <Img
                src={resolvedSrc}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            )}
          </MediaErrorBoundary>
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-zinc-900 text-zinc-300">
            <span style={{ fontFamily: MONO_FONT, fontSize: 24 }}>
              {mediaUrl ?? label ?? "Media"}
            </span>
          </div>
        )}
      </CameraRig>
    </div>
  );
};

const getStickerPositionStyle = (
  position: ReelStickerPosition,
): React.CSSProperties => {
  switch (position) {
    case "top-left":
      return { top: 150, left: 56 };
    case "top-right":
      return { top: 150, right: 56 };
    case "bottom-left":
      return { bottom: 560, left: 56 };
    case "bottom-right":
      return { bottom: 560, right: 56 };
    case "center":
      return {
        top: 840,
        left: "50%",
        translate: "-50% -50%",
      };
  }
};

const StickerLayer: React.FC<{
  stickers?: ReelSticker[];
  sceneIndex: number;
}> = ({ stickers, sceneIndex }) => {
  if (!stickers || stickers.length === 0) {
    return null;
  }

  return (
    <>
      {stickers.map((sticker, idx) => {
        const palette =
          STICKER_PALETTES[(sceneIndex + idx) % STICKER_PALETTES.length];
        const posStyle = getStickerPositionStyle(sticker.position);

        return (
          <React.Fragment key={`${sticker.label}-${idx}`}>
            <div className="pointer-events-none absolute z-30" style={posStyle}>
              <CutoutElement
                delayFrames={sticker.delayFrames}
                baseRotationDeg={sticker.rotation}
                entranceDirection="pop"
                borderWidth={6}
                borderRadius={999}
              >
                <div
                  className="flex items-center gap-3 px-6 py-3.5"
                  style={{
                    backgroundColor: palette.bg,
                    color: palette.text,
                  }}
                >
                  {sticker.emojiOrIcon ? (
                    <span style={{ fontSize: 32, lineHeight: 1 }}>
                      {sticker.emojiOrIcon}
                    </span>
                  ) : null}
                  <span
                    style={{
                      fontFamily: DISPLAY_FONT,
                      fontWeight: 800,
                      fontSize: 28,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {sticker.label}
                  </span>
                </div>
              </CutoutElement>
            </div>

            {sticker.delayFrames > 0 ? (
              <Sequence from={sticker.delayFrames} layout="none">
                <SafeSfxAudio sfx="pop" volume={0.32} />
              </Sequence>
            ) : null}
          </React.Fragment>
        );
      })}
    </>
  );
};

const CollagePopFallback: React.FC<{ scene: ReelScene }> = ({ scene }) => {
  const points = scene.codeOrPoints ?? [];
  const directions: CutoutEntranceDirection[] = ["right", "left", "bottom"];

  return (
    <div
      className="absolute inset-x-0 flex flex-col items-center gap-6"
      style={{ top: 240, paddingLeft: 70, paddingRight: 70 }}
    >
      <CutoutElement
        className="w-full"
        style={{ maxWidth: 930 }}
        entranceDirection="bottom"
      >
        <div className="flex flex-col gap-3 p-10" style={{ backgroundColor: "#FFFDF8" }}>
          <h2
            className="m-0"
            style={{
              fontFamily: DISPLAY_FONT,
              fontWeight: 900,
              fontSize: 58,
              color: "#18181B",
            }}
          >
            {scene.title}
          </h2>
          {scene.subtitle ? (
            <p
              className="m-0"
              style={{
                fontFamily: BODY_FONT,
                fontWeight: 600,
                fontSize: 32,
                color: "#3F3F46",
              }}
            >
              {scene.subtitle}
            </p>
          ) : null}
        </div>
      </CutoutElement>
      {points.map((point, idx) => (
        <CutoutElement
          key={idx}
          className="w-full"
          style={{ maxWidth: 900 }}
          delayFrames={8 + idx * 8}
          entranceDirection={directions[idx % directions.length]}
          borderRadius={22}
        >
          <div
            className="px-8 py-5"
            style={{
              backgroundColor: idx === 0 ? "#FFE047" : "#FFFDF8",
              fontFamily: BODY_FONT,
              fontWeight: 700,
              fontSize: 30,
              color: "#18181B",
            }}
          >
            {point}
          </div>
        </CutoutElement>
      ))}
    </div>
  );
};

const BrollFallback: React.FC<{ scene: ReelScene }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 200 },
  });

  return (
    <AbsoluteFill>
      <MediaFrame
        mediaUrl={scene.mediaUrl}
        label={scene.title}
        cameraZoom={scene.cameraZoom ?? "zoom-in"}
      />
      <div
        className="absolute inset-x-0 flex justify-center"
        style={{
          top: 250,
          paddingLeft: 70,
          paddingRight: 70,
          scale: interpolate(pop, [0, 1], [0.85, 1]),
        }}
      >
        <CutoutElement className="w-full" style={{ maxWidth: 920 }}>
          <div
            className="p-9 text-center"
            style={{ backgroundColor: "#FFFDF8" }}
          >
            <h2
              className="m-0"
              style={{
                fontFamily: DISPLAY_FONT,
                fontWeight: 900,
                fontSize: 56,
                color: "#18181B",
              }}
            >
              {scene.title}
            </h2>
          </div>
        </CutoutElement>
      </div>
    </AbsoluteFill>
  );
};

export type SceneRendererProps = {
  scene: ReelScene;
  sceneIndex?: number;
};

export const SceneRenderer: React.FC<SceneRendererProps> = ({
  scene,
  sceneIndex = 0,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const exitOpacity =
    durationInFrames > 10
      ? interpolate(
          frame,
          [durationInFrames - 4, durationInFrames],
          [1, 0],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          },
        )
      : 1;

  return (
    <AbsoluteFill style={{ opacity: exitOpacity }}>
      {scene.sfx ? <SafeSfxAudio sfx={scene.sfx} volume={0.4} /> : null}

      {scene.layout === "doomscroll-hook" && <DoomscrollAlert />}
      {scene.layout === "connections-grid" && <ConnectionsGrid />}
      {scene.layout === "murdle-board" && <MurdleBoard />}
      {scene.layout === "fermi-meter" && <FermiMeter />}
      {scene.layout === "outro-cta" && <BrainGamesOutro />}
      {scene.layout === "collage-pop" && <CollagePopFallback scene={scene} />}
      {(scene.layout === "broll-with-sticker" ||
        scene.layout === "split-screen" ||
        scene.layout === "annotated-diagram" ||
        scene.layout === "code-or-ui") && <BrollFallback scene={scene} />}

      <StickerLayer stickers={scene.stickers} sceneIndex={sceneIndex} />
    </AbsoluteFill>
  );
};

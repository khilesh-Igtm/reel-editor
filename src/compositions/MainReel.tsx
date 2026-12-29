import { Audio } from "@remotion/media";
import React from "react";
import {
  AbsoluteFill,
  CalculateMetadataFunction,
  Sequence,
  getStaticFiles,
  useVideoConfig,
} from "remotion";
import { CyberBackground } from "../components/CyberBackground";
import { EditorialBackground } from "../components/EditorialBackground";
import { KineticCaptions } from "../components/KineticCaptions";
import { NarratorCharacter } from "../components/NarratorCharacter";
import { PaperBackground } from "../components/PaperBackground";
import { SceneRenderer } from "../components/SceneRenderer";
import { ReelConfig } from "../types/reel";

const REEL_FPS = 30;
const REEL_WIDTH = 1080;
const REEL_HEIGHT = 1920;

export const calculateMainReelMetadata: CalculateMetadataFunction<
  ReelConfig
> = ({ props }) => {
  const lastCaption = props.captions[props.captions.length - 1];
  const lastCaptionEnd = lastCaption ? lastCaption.end : 0;
  const lastSceneEnd = props.scenes.reduce(
    (maxEnd, scene) => Math.max(maxEnd, scene.end),
    0,
  );
  const durationInSeconds =
    props.audioDuration && props.audioDuration > 0
      ? props.audioDuration
      : Math.max(lastCaptionEnd, lastSceneEnd, 1);

  return {
    durationInFrames: Math.max(1, Math.ceil(durationInSeconds * REEL_FPS)),
    fps: REEL_FPS,
    width: REEL_WIDTH,
    height: REEL_HEIGHT,
  };
};

class AudioErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  override render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

const resolveAudioSource = (audioFile: string): string | null => {
  if (audioFile.startsWith("http://") || audioFile.startsWith("https://")) {
    return audioFile;
  }
  const normalizedPath = audioFile.replace(/^\/+/, "");
  const match = getStaticFiles().find((file) => file.name === normalizedPath);
  return match ? match.src : null;
};

export const MainReel: React.FC<ReelConfig> = ({
  theme = "paper",
  audioFile,
  captions,
  scenes,
}) => {
  const { fps } = useVideoConfig();
  const resolvedAudioSrc = audioFile ? resolveAudioSource(audioFile) : null;

  return (
    <AbsoluteFill>
      {theme === "editorial" ? (
        <EditorialBackground />
      ) : theme === "cyber" ? (
        <CyberBackground />
      ) : (
        <PaperBackground />
      )}

      {resolvedAudioSrc ? (
        <AudioErrorBoundary>
          <Audio src={resolvedAudioSrc} volume={1} />
        </AudioErrorBoundary>
      ) : null}

      {scenes.map((scene, index) => {
        const startFrame = Math.max(0, Math.round(scene.start * fps));
        const endFrame = Math.max(startFrame + 1, Math.round(scene.end * fps));
        const durationInFrames = endFrame - startFrame;

        return (
          <Sequence
            key={scene.id}
            from={startFrame}
            durationInFrames={durationInFrames}
            layout="none"
          >
            <SceneRenderer scene={scene} sceneIndex={index} theme={theme} />
          </Sequence>
        );
      })}

      <KineticCaptions captions={captions} theme={theme} />

      <NarratorCharacter captions={captions} scenes={scenes} theme={theme} />
    </AbsoluteFill>
  );
};

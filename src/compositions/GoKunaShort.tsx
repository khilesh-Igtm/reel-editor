import { Audio } from "@remotion/media";
import React from "react";
import {
  AbsoluteFill,
  CalculateMetadataFunction,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { EditorialBackground } from "../components/EditorialBackground";
import { GoKunaCaptions } from "../components/gokuna/GoKunaCaptions";
import {
  GoKunaCtaScene,
  GoKunaHookScene,
  GoKunaHowItWorksScene,
  GoKunaTrainingScene,
  GoKunaWebsiteScene,
} from "../components/gokuna/GoKunaScenes";
import { resolvePart2StaticAsset } from "../components/money-websites-part2/Part2BrollFrame";
import {
  GOKUNA_AUDIO_PATHS,
  GOKUNA_SCENE_TIMES,
  GOKUNA_SFX_CUES,
  GoKunaShortProps,
} from "../data/gokunaData";

const GOKUNA_FPS = 30;
const GOKUNA_WIDTH = 1080;
const GOKUNA_HEIGHT = 1920;

export const calculateGoKunaMetadata: CalculateMetadataFunction<
  GoKunaShortProps
> = ({ props }) => {
  const durationInSeconds = Math.max(props.audioDuration, 1);
  return {
    durationInFrames: Math.max(1, Math.ceil(durationInSeconds * GOKUNA_FPS)),
    fps: GOKUNA_FPS,
    width: GOKUNA_WIDTH,
    height: GOKUNA_HEIGHT,
  };
};

class SafeGoKunaAudioBoundary extends React.Component<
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

type TransitionKind = "hook" | "whip-left" | "slide-up" | "slide-fade";

const GoKunaSceneTransition: React.FC<{
  kind: TransitionKind;
  children: React.ReactNode;
}> = ({ kind, children }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const enterSpring = spring({
    frame,
    fps,
    config:
      kind === "whip-left"
        ? { damping: 16, stiffness: 255, mass: 0.72 }
        : { damping: 16, stiffness: 210, mass: 0.82 },
  });

  const enterOpacity =
    kind === "hook"
      ? 1
      : interpolate(frame, [0, 5], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  const enterScale =
    kind === "hook" ? 1 : interpolate(enterSpring, [0, 1], [0.94, 1]);

  const enterX =
    kind === "whip-left" ? interpolate(enterSpring, [0, 1], [440, 0]) : 0;

  const enterY =
    kind === "slide-up" || kind === "slide-fade"
      ? interpolate(enterSpring, [0, 1], [42, 0])
      : 0;

  const exitOpacity =
    durationInFrames > 14
      ? interpolate(frame, [durationInFrames - 5, durationInFrames], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  return (
    <AbsoluteFill
      style={{
        opacity: enterOpacity * exitOpacity,
        scale: enterScale,
        translate: `${enterX}px ${enterY}px`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const GoKunaShort: React.FC<GoKunaShortProps> = ({ captions }) => {
  const { fps, durationInFrames } = useVideoConfig();

  const voiceoverSrc = resolvePart2StaticAsset(GOKUNA_AUDIO_PATHS);
  const toFrame = (sec: number) => Math.max(0, Math.round(sec * fps));

  const hookStart = toFrame(GOKUNA_SCENE_TIMES.hook.start);
  const hookEnd = toFrame(GOKUNA_SCENE_TIMES.hook.end);

  const websiteStart = toFrame(GOKUNA_SCENE_TIMES.website.start);
  const websiteEnd = toFrame(GOKUNA_SCENE_TIMES.website.end);

  const howStart = toFrame(GOKUNA_SCENE_TIMES.howItWorks.start);
  const howEnd = toFrame(GOKUNA_SCENE_TIMES.howItWorks.end);

  const trainingStart = toFrame(GOKUNA_SCENE_TIMES.training.start);
  const trainingEnd = toFrame(GOKUNA_SCENE_TIMES.training.end);

  const ctaStart = toFrame(GOKUNA_SCENE_TIMES.cta.start);
  const ctaEnd = Math.max(ctaStart + 1, durationInFrames);

  return (
    <AbsoluteFill className="overflow-hidden">
      {/* Existing Editorial Dotted-Grid Paper Background */}
      <EditorialBackground />

      {/* Single continuous Voiceover Audio at volume 1.0 from Frame 0 */}
      {voiceoverSrc ? (
        <SafeGoKunaAudioBoundary>
          <Audio src={voiceoverSrc} volume={1} premountFor={0} />
        </SafeGoKunaAudioBoundary>
      ) : null}

      {/* Strictly 4 clean, trimmed, low-volume SFX hits (0.16 - 0.18) */}
      {GOKUNA_SFX_CUES.map((cue) => {
        const sfxSrc = resolvePart2StaticAsset(cue.paths);
        if (!sfxSrc) {
          return null;
        }
        const cueFrom = toFrame(cue.startSec);
        if (cueFrom >= durationInFrames) {
          return null;
        }
        const cueDuration = Math.max(
          6,
          Math.min(cue.durationFrames, durationInFrames - cueFrom),
        );
        const fadeStart = Math.max(1, cueDuration - 4);

        return (
          <Sequence
            key={cue.id}
            from={cueFrom}
            durationInFrames={cueDuration}
            layout="none"
          >
            <SafeGoKunaAudioBoundary>
              <Audio
                src={sfxSrc}
                trimAfter={cueDuration}
                premountFor={0}
                volume={(localFrame) =>
                  localFrame >= fadeStart
                    ? interpolate(
                        localFrame,
                        [fadeStart, cueDuration],
                        [cue.volume, 0],
                        {
                          extrapolateLeft: "clamp",
                          extrapolateRight: "clamp",
                        },
                      )
                    : cue.volume
                }
              />
            </SafeGoKunaAudioBoundary>
          </Sequence>
        );
      })}

      {/* 1. Direct Hook */}
      <Sequence
        from={hookStart}
        durationInFrames={Math.max(1, hookEnd - hookStart)}
        layout="none"
      >
        <GoKunaSceneTransition kind="hook">
          <GoKunaHookScene />
        </GoKunaSceneTransition>
      </Sequence>

      {/* 2. GoKuna Website & $20/hr */}
      <Sequence
        from={websiteStart}
        durationInFrames={Math.max(1, websiteEnd - websiteStart)}
        layout="none"
      >
        <GoKunaSceneTransition kind="whip-left">
          <GoKunaWebsiteScene />
        </GoKunaSceneTransition>
      </Sequence>

      {/* 3. How It Works (Head Camera & Chores) */}
      <Sequence
        from={howStart}
        durationInFrames={Math.max(1, howEnd - howStart)}
        layout="none"
      >
        <GoKunaSceneTransition kind="slide-up">
          <GoKunaHowItWorksScene />
        </GoKunaSceneTransition>
      </Sequence>

      {/* 4. Training AI Robots */}
      <Sequence
        from={trainingStart}
        durationInFrames={Math.max(1, trainingEnd - trainingStart)}
        layout="none"
      >
        <GoKunaSceneTransition kind="slide-fade">
          <GoKunaTrainingScene />
        </GoKunaSceneTransition>
      </Sequence>

      {/* 5. Outro / CTA */}
      <Sequence
        from={ctaStart}
        durationInFrames={Math.max(1, ctaEnd - ctaStart)}
        layout="none"
      >
        <GoKunaSceneTransition kind="slide-up">
          <GoKunaCtaScene />
        </GoKunaSceneTransition>
      </Sequence>

      {/* Full-width horizontally centered captions inside bottom safe zone */}
      <GoKunaCaptions captions={captions} />
    </AbsoluteFill>
  );
};

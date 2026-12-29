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
import {
  JellyfishContrastScene,
  JellyfishCtaScene,
  JellyfishHookScene,
  JellyfishIdentityScene,
  JellyfishLifecycleScene,
  JellyfishRepeatScene,
} from "../components/immortal-jellyfish/ImmortalJellyfishScenes";
import { resolvePart2StaticAsset } from "../components/money-websites-part2/Part2BrollFrame";
import { SlicethepieCaptions } from "../components/slicethepie/SlicethepieCaptions";
import {
  ImmortalJellyfishShortProps,
  JELLYFISH_AUDIO_PATHS,
  JELLYFISH_SCENE_TIMES,
  JELLYFISH_SFX_CUES,
} from "../data/immortalJellyfishData";

const JELLYFISH_FPS = 30;
const JELLYFISH_WIDTH = 1080;
const JELLYFISH_HEIGHT = 1920;

export const calculateImmortalJellyfishMetadata: CalculateMetadataFunction<
  ImmortalJellyfishShortProps
> = ({ props }) => {
  const durationInSeconds = Math.max(props.audioDuration, 1);
  return {
    durationInFrames: Math.max(
      1,
      Math.ceil(durationInSeconds * JELLYFISH_FPS),
    ),
    fps: JELLYFISH_FPS,
    width: JELLYFISH_WIDTH,
    height: JELLYFISH_HEIGHT,
  };
};

class SafeJellyfishAudioBoundary extends React.Component<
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

const FounderWiseBackground: React.FC = () => {
  return (
    <AbsoluteFill
      className="overflow-hidden"
      style={{
        backgroundColor: "#F5F0E6",
      }}
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        style={{
          opacity: 0.12,
          mixBlendMode: "multiply",
        }}
        preserveAspectRatio="none"
      >
        <filter id="jellyfish-paper-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves={3}
            seed={31}
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect
          width="100%"
          height="100%"
          filter="url(#jellyfish-paper-grain)"
        />
      </svg>
    </AbsoluteFill>
  );
};

const SceneFadeSlide: React.FC<{
  immediate?: boolean;
  children: React.ReactNode;
}> = ({ immediate = false, children }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 215, mass: 0.82 },
  });

  const enterOpacity = immediate
    ? 1
    : interpolate(frame, [0, 5], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

  const enterY = immediate
    ? 0
    : interpolate(enterSpring, [0, 1], [32, 0]);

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
        translate: `0px ${enterY}px`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const ImmortalJellyfishShort: React.FC<ImmortalJellyfishShortProps> = ({
  captions,
}) => {
  const { fps, durationInFrames } = useVideoConfig();

  const voiceoverSrc = resolvePart2StaticAsset(JELLYFISH_AUDIO_PATHS);
  const toFrame = (sec: number) => Math.max(0, Math.round(sec * fps));

  const hookStart = toFrame(JELLYFISH_SCENE_TIMES.hook.start);
  const hookEnd = toFrame(JELLYFISH_SCENE_TIMES.hook.end);

  const identityStart = toFrame(JELLYFISH_SCENE_TIMES.identity.start);
  const identityEnd = toFrame(JELLYFISH_SCENE_TIMES.identity.end);

  const lifecycleStart = toFrame(JELLYFISH_SCENE_TIMES.lifecycle.start);
  const lifecycleEnd = toFrame(JELLYFISH_SCENE_TIMES.lifecycle.end);

  const repeatStart = toFrame(JELLYFISH_SCENE_TIMES.repeat.start);
  const repeatEnd = toFrame(JELLYFISH_SCENE_TIMES.repeat.end);

  const contrastStart = toFrame(JELLYFISH_SCENE_TIMES.contrast.start);
  const contrastEnd = toFrame(JELLYFISH_SCENE_TIMES.contrast.end);

  const ctaStart = toFrame(JELLYFISH_SCENE_TIMES.cta.start);
  const ctaEnd = Math.max(ctaStart + 1, durationInFrames);

  return (
    <AbsoluteFill className="overflow-hidden">
      <FounderWiseBackground />

      {/* Single continuous Voiceover Audio at volume 1.0 from Frame 0 */}
      {voiceoverSrc ? (
        <SafeJellyfishAudioBoundary>
          <Audio src={voiceoverSrc} volume={1} premountFor={0} />
        </SafeJellyfishAudioBoundary>
      ) : null}

      {/* Strictly 4 subtle transition hits (0.16 - 0.18 volume) */}
      {JELLYFISH_SFX_CUES.map((cue) => {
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
            <SafeJellyfishAudioBoundary>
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
            </SafeJellyfishAudioBoundary>
          </Sequence>
        );
      })}

      {/* 1. Clean Direct Hook */}
      <Sequence
        from={hookStart}
        durationInFrames={Math.max(1, hookEnd - hookStart)}
        layout="none"
      >
        <SceneFadeSlide immediate>
          <JellyfishHookScene />
        </SceneFadeSlide>
      </Sequence>

      {/* 2. Size & Identity Stat Card */}
      <Sequence
        from={identityStart}
        durationInFrames={Math.max(1, identityEnd - identityStart)}
        layout="none"
      >
        <SceneFadeSlide>
          <JellyfishIdentityScene />
        </SceneFadeSlide>
      </Sequence>

      {/* 3. Animated Rewind Life Cycle */}
      <Sequence
        from={lifecycleStart}
        durationInFrames={Math.max(1, lifecycleEnd - lifecycleStart)}
        layout="none"
      >
        <SceneFadeSlide>
          <JellyfishLifecycleScene />
        </SceneFadeSlide>
      </Sequence>

      {/* 4. Repeat Counter Motion Graphic */}
      <Sequence
        from={repeatStart}
        durationInFrames={Math.max(1, repeatEnd - repeatStart)}
        layout="none"
      >
        <SceneFadeSlide>
          <JellyfishRepeatScene />
        </SceneFadeSlide>
      </Sequence>

      {/* 5. Immortal vs Invincible Contrast */}
      <Sequence
        from={contrastStart}
        durationInFrames={Math.max(1, contrastEnd - contrastStart)}
        layout="none"
      >
        <SceneFadeSlide>
          <JellyfishContrastScene />
        </SceneFadeSlide>
      </Sequence>

      {/* 6. Outro Thought Hook */}
      <Sequence
        from={ctaStart}
        durationInFrames={Math.max(1, ctaEnd - ctaStart)}
        layout="none"
      >
        <SceneFadeSlide>
          <JellyfishCtaScene />
        </SceneFadeSlide>
      </Sequence>

      {/* Dark charcoal pill captions centered cleanly in bottom safe zone (no avatar) */}
      <SlicethepieCaptions captions={captions} />
    </AbsoluteFill>
  );
};

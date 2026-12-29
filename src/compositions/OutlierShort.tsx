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
import { resolvePart2StaticAsset } from "../components/money-websites-part2/Part2BrollFrame";
import {
  OutlierCtaScene,
  OutlierHookScene,
  OutlierPayScene,
  OutlierTasksScene,
  OutlierWebsiteScene,
} from "../components/outlier/OutlierScenes";
import { SlicethepieCaptions } from "../components/slicethepie/SlicethepieCaptions";
import {
  OUTLIER_AUDIO_PATHS,
  OUTLIER_SCENE_TIMES,
  OUTLIER_SFX_CUES,
  OutlierShortProps,
} from "../data/outlierData";

const OUTLIER_FPS = 30;
const OUTLIER_WIDTH = 1080;
const OUTLIER_HEIGHT = 1920;

export const calculateOutlierMetadata: CalculateMetadataFunction<
  OutlierShortProps
> = ({ props }) => {
  const durationInSeconds = Math.max(props.audioDuration, 1);
  return {
    durationInFrames: Math.max(1, Math.ceil(durationInSeconds * OUTLIER_FPS)),
    fps: OUTLIER_FPS,
    width: OUTLIER_WIDTH,
    height: OUTLIER_HEIGHT,
  };
};

class SafeOutlierAudioBoundary extends React.Component<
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
        <filter id="outlier-paper-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves={3}
            seed={23}
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect
          width="100%"
          height="100%"
          filter="url(#outlier-paper-grain)"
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

export const OutlierShort: React.FC<OutlierShortProps> = ({ captions }) => {
  const { fps, durationInFrames } = useVideoConfig();

  const voiceoverSrc = resolvePart2StaticAsset(OUTLIER_AUDIO_PATHS);
  const toFrame = (sec: number) => Math.max(0, Math.round(sec * fps));

  const hookStart = toFrame(OUTLIER_SCENE_TIMES.hook.start);
  const hookEnd = toFrame(OUTLIER_SCENE_TIMES.hook.end);

  const websiteStart = toFrame(OUTLIER_SCENE_TIMES.website.start);
  const websiteEnd = toFrame(OUTLIER_SCENE_TIMES.website.end);

  const tasksStart = toFrame(OUTLIER_SCENE_TIMES.tasks.start);
  const tasksEnd = toFrame(OUTLIER_SCENE_TIMES.tasks.end);

  const payStart = toFrame(OUTLIER_SCENE_TIMES.pay.start);
  const payEnd = toFrame(OUTLIER_SCENE_TIMES.pay.end);

  const ctaStart = toFrame(OUTLIER_SCENE_TIMES.cta.start);
  const ctaEnd = Math.max(ctaStart + 1, durationInFrames);

  return (
    <AbsoluteFill className="overflow-hidden">
      <FounderWiseBackground />

      {/* Single continuous Voiceover Audio at volume 1.0 from Frame 0 */}
      {voiceoverSrc ? (
        <SafeOutlierAudioBoundary>
          <Audio src={voiceoverSrc} volume={1} premountFor={0} />
        </SafeOutlierAudioBoundary>
      ) : null}

      {/* Strictly 4 subtle transition hits (0.16 - 0.18 volume) */}
      {OUTLIER_SFX_CUES.map((cue) => {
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
            <SafeOutlierAudioBoundary>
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
            </SafeOutlierAudioBoundary>
          </Sequence>
        );
      })}

      {/* 1. Hook */}
      <Sequence
        from={hookStart}
        durationInFrames={Math.max(1, hookEnd - hookStart)}
        layout="none"
      >
        <SceneFadeSlide immediate>
          <OutlierHookScene />
        </SceneFadeSlide>
      </Sequence>

      {/* 2. Website Reveal */}
      <Sequence
        from={websiteStart}
        durationInFrames={Math.max(1, websiteEnd - websiteStart)}
        layout="none"
      >
        <SceneFadeSlide>
          <OutlierWebsiteScene />
        </SceneFadeSlide>
      </Sequence>

      {/* 3. The Work - Tasks */}
      <Sequence
        from={tasksStart}
        durationInFrames={Math.max(1, tasksEnd - tasksStart)}
        layout="none"
      >
        <SceneFadeSlide>
          <OutlierTasksScene />
        </SceneFadeSlide>
      </Sequence>

      {/* 4. Pay Rate & Qualification */}
      <Sequence
        from={payStart}
        durationInFrames={Math.max(1, payEnd - payStart)}
        layout="none"
      >
        <SceneFadeSlide>
          <OutlierPayScene />
        </SceneFadeSlide>
      </Sequence>

      {/* 5. CTA */}
      <Sequence
        from={ctaStart}
        durationInFrames={Math.max(1, ctaEnd - ctaStart)}
        layout="none"
      >
        <SceneFadeSlide>
          <OutlierCtaScene />
        </SceneFadeSlide>
      </Sequence>

      {/* Dark charcoal pill captions centered in bottom safe zone (no avatar) */}
      <SlicethepieCaptions captions={captions} />
    </AbsoluteFill>
  );
};


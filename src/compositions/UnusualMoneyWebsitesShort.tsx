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
import { NarratorCharacter } from "../components/NarratorCharacter";
import { resolvePart2StaticAsset } from "../components/money-websites-part2/Part2BrollFrame";
import { UnusualCaptions } from "../components/unusual-money-websites/UnusualCaptions";
import {
  UnusualCtaScene,
  UnusualHookScene,
  UnusualNamingForceScene,
  UnusualPreplyScene,
  UnusualRumbleScene,
} from "../components/unusual-money-websites/UnusualScenes";
import {
  UNUSUAL_AUDIO_PATHS,
  UNUSUAL_SCENE_TIMES,
  UNUSUAL_SFX_CUES,
  UnusualMoneyWebsitesProps,
} from "../data/unusualMoneyWebsitesData";
import { ReelScene } from "../types/reel";

const UNUSUAL_FPS = 30;
const UNUSUAL_WIDTH = 1080;
const UNUSUAL_HEIGHT = 1920;

const UNUSUAL_AVATAR_SCENES: ReelScene[] = [
  {
    id: "hook",
    start: UNUSUAL_SCENE_TIMES.hook.start,
    end: UNUSUAL_SCENE_TIMES.hook.end,
    type: "concept-card",
    layout: "editorial-hook",
    title: "Hook",
    expression: "shocked",
  },
  {
    id: "rumble",
    start: UNUSUAL_SCENE_TIMES.rumble.start,
    end: UNUSUAL_SCENE_TIMES.rumble.end,
    type: "concept-card",
    layout: "editorial-cleanup",
    title: "Rumble",
    expression: "explaining",
  },
  {
    id: "namingforce",
    start: UNUSUAL_SCENE_TIMES.namingforce.start,
    end: UNUSUAL_SCENE_TIMES.namingforce.end,
    type: "concept-card",
    layout: "editorial-vocal",
    title: "Naming Force",
    expression: "confident",
  },
  {
    id: "preply",
    start: UNUSUAL_SCENE_TIMES.preply.start,
    end: UNUSUAL_SCENE_TIMES.preply.end,
    type: "concept-card",
    layout: "editorial-pairdrop",
    title: "Preply",
    expression: "thinking",
  },
  {
    id: "cta",
    start: UNUSUAL_SCENE_TIMES.cta.start,
    end: UNUSUAL_SCENE_TIMES.cta.end,
    type: "concept-card",
    layout: "editorial-cta",
    title: "CTA",
    expression: "confident",
  },
];

export const calculateUnusualMoneyWebsitesMetadata: CalculateMetadataFunction<
  UnusualMoneyWebsitesProps
> = ({ props }) => {
  const durationInSeconds = Math.max(props.audioDuration, 1);
  return {
    durationInFrames: Math.max(1, Math.ceil(durationInSeconds * UNUSUAL_FPS)),
    fps: UNUSUAL_FPS,
    width: UNUSUAL_WIDTH,
    height: UNUSUAL_HEIGHT,
  };
};

class SafeUnusualAudioBoundary extends React.Component<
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

type TransitionKind = "hook" | "slide-up" | "whip-left" | "slide-fade";

const UnusualSceneTransition: React.FC<{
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
        ? { damping: 16, stiffness: 250, mass: 0.72 }
        : { damping: 16, stiffness: 210, mass: 0.82 },
  });

  const enterOpacity =
    kind === "hook"
      ? 1
      : interpolate(frame, [0, 6], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  const enterScale =
    kind === "hook" ? 1 : interpolate(enterSpring, [0, 1], [0.94, 1]);

  const enterX =
    kind === "whip-left" ? interpolate(enterSpring, [0, 1], [440, 0]) : 0;

  const enterY =
    kind === "slide-up" || kind === "slide-fade"
      ? interpolate(enterSpring, [0, 1], [44, 0])
      : 0;

  const exitOpacity =
    durationInFrames > 14
      ? interpolate(frame, [durationInFrames - 6, durationInFrames], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  const exitX =
    durationInFrames > 14 && kind === "slide-up"
      ? interpolate(frame, [durationInFrames - 6, durationInFrames], [0, -140], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  return (
    <AbsoluteFill
      style={{
        opacity: enterOpacity * exitOpacity,
        scale: enterScale,
        translate: `${enterX + exitX}px ${enterY}px`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const UnusualMoneyWebsitesShort: React.FC<
  UnusualMoneyWebsitesProps
> = ({ captions }) => {
  const { fps, durationInFrames } = useVideoConfig();

  const voiceoverSrc = resolvePart2StaticAsset(UNUSUAL_AUDIO_PATHS);
  const toFrame = (sec: number) => Math.max(0, Math.round(sec * fps));

  const hookStart = toFrame(UNUSUAL_SCENE_TIMES.hook.start);
  const hookEnd = toFrame(UNUSUAL_SCENE_TIMES.hook.end);

  const rumbleStart = toFrame(UNUSUAL_SCENE_TIMES.rumble.start);
  const rumbleEnd = toFrame(UNUSUAL_SCENE_TIMES.rumble.end);

  const namingStart = toFrame(UNUSUAL_SCENE_TIMES.namingforce.start);
  const namingEnd = toFrame(UNUSUAL_SCENE_TIMES.namingforce.end);

  const preplyStart = toFrame(UNUSUAL_SCENE_TIMES.preply.start);
  const preplyEnd = toFrame(UNUSUAL_SCENE_TIMES.preply.end);

  const ctaStart = toFrame(UNUSUAL_SCENE_TIMES.cta.start);
  const ctaEnd = Math.max(ctaStart + 1, durationInFrames);

  return (
    <AbsoluteFill className="overflow-hidden">
      {/* Existing Editorial Dotted-Grid Paper Background */}
      <EditorialBackground />

      {/* Single uninterrupted Voiceover Audio at volume 1.0 from Frame 0 */}
      {voiceoverSrc ? (
        <SafeUnusualAudioBoundary>
          <Audio src={voiceoverSrc} volume={1} premountFor={0} />
        </SafeUnusualAudioBoundary>
      ) : null}

      {/* Trimmed, non-overlapping SFX cues (0.19 - 0.22 volume) */}
      {UNUSUAL_SFX_CUES.map((cue) => {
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
            <SafeUnusualAudioBoundary>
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
            </SafeUnusualAudioBoundary>
          </Sequence>
        );
      })}

      {/* Scene 1: Hook */}
      <Sequence
        from={hookStart}
        durationInFrames={Math.max(1, hookEnd - hookStart)}
        layout="none"
      >
        <UnusualSceneTransition kind="hook">
          <UnusualHookScene />
        </UnusualSceneTransition>
      </Sequence>

      {/* Scene 2: Website 1 - Rumble */}
      <Sequence
        from={rumbleStart}
        durationInFrames={Math.max(1, rumbleEnd - rumbleStart)}
        layout="none"
      >
        <UnusualSceneTransition kind="slide-up">
          <UnusualRumbleScene />
        </UnusualSceneTransition>
      </Sequence>

      {/* Scene 3: Website 2 - Naming Force */}
      <Sequence
        from={namingStart}
        durationInFrames={Math.max(1, namingEnd - namingStart)}
        layout="none"
      >
        <UnusualSceneTransition kind="whip-left">
          <UnusualNamingForceScene />
        </UnusualSceneTransition>
      </Sequence>

      {/* Scene 4: Website 3 - Preply */}
      <Sequence
        from={preplyStart}
        durationInFrames={Math.max(1, preplyEnd - preplyStart)}
        layout="none"
      >
        <UnusualSceneTransition kind="slide-fade">
          <UnusualPreplyScene />
        </UnusualSceneTransition>
      </Sequence>

      {/* Scene 5: CTA */}
      <Sequence
        from={ctaStart}
        durationInFrames={Math.max(1, ctaEnd - ctaStart)}
        layout="none"
      >
        <UnusualSceneTransition kind="slide-up">
          <UnusualCtaScene />
        </UnusualSceneTransition>
      </Sequence>

      {/* Bottom-left bold yellow-highlighted captions in Shorts safe zone */}
      <UnusualCaptions captions={captions} />

      {/* Bottom-right NarratorCharacter lifted into YouTube Shorts safe zone */}
      <NarratorCharacter
        captions={captions}
        scenes={UNUSUAL_AVATAR_SCENES}
        theme="editorial"
        position="bottom-right"
        bottomOffset={270}
        rightOffset={50}
        size={210}
      />
    </AbsoluteFill>
  );
};

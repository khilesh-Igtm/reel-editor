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
import {
  BugcrowdCtaScene,
  BugcrowdHomeScene,
  BugcrowdHookScene,
  BugcrowdProgramsScene,
  BugcrowdRewardsScene,
  BugcrowdRulesScene,
} from "../components/bugcrowd/BugcrowdScenes";
import { resolvePart2StaticAsset } from "../components/money-websites-part2/Part2BrollFrame";
import { UnusualCaptions } from "../components/unusual-money-websites/UnusualCaptions";
import {
  BUGCROWD_AUDIO_PATHS,
  BUGCROWD_SCENE_TIMES,
  BUGCROWD_SFX_CUES,
  BugcrowdShortProps,
} from "../data/bugcrowdData";
import { ReelScene } from "../types/reel";

const BUGCROWD_FPS = 30;
const BUGCROWD_WIDTH = 1080;
const BUGCROWD_HEIGHT = 1920;

const BUGCROWD_AVATAR_SCENES: ReelScene[] = [
  {
    id: "hook",
    start: BUGCROWD_SCENE_TIMES.hook.start,
    end: BUGCROWD_SCENE_TIMES.hook.end,
    type: "concept-card",
    layout: "editorial-hook",
    title: "Hook",
    expression: "shocked",
  },
  {
    id: "home",
    start: BUGCROWD_SCENE_TIMES.home.start,
    end: BUGCROWD_SCENE_TIMES.home.end,
    type: "concept-card",
    layout: "editorial-cleanup",
    title: "Bugcrowd Home",
    expression: "explaining",
  },
  {
    id: "programs",
    start: BUGCROWD_SCENE_TIMES.programs.start,
    end: BUGCROWD_SCENE_TIMES.programs.end,
    type: "concept-card",
    layout: "editorial-vocal",
    title: "Programs",
    expression: "confident",
  },
  {
    id: "rules",
    start: BUGCROWD_SCENE_TIMES.rules.start,
    end: BUGCROWD_SCENE_TIMES.rules.end,
    type: "concept-card",
    layout: "editorial-pairdrop",
    title: "Rules",
    expression: "thinking",
  },
  {
    id: "rewards",
    start: BUGCROWD_SCENE_TIMES.rewards.start,
    end: BUGCROWD_SCENE_TIMES.rewards.end,
    type: "concept-card",
    layout: "editorial-cleanup",
    title: "Rewards",
    expression: "confident",
  },
  {
    id: "cta",
    start: BUGCROWD_SCENE_TIMES.cta.start,
    end: BUGCROWD_SCENE_TIMES.cta.end,
    type: "concept-card",
    layout: "editorial-cta",
    title: "CTA",
    expression: "confident",
  },
];

export const calculateBugcrowdMetadata: CalculateMetadataFunction<
  BugcrowdShortProps
> = ({ props }) => {
  const durationInSeconds = Math.max(props.audioDuration, 1);
  return {
    durationInFrames: Math.max(1, Math.ceil(durationInSeconds * BUGCROWD_FPS)),
    fps: BUGCROWD_FPS,
    width: BUGCROWD_WIDTH,
    height: BUGCROWD_HEIGHT,
  };
};

class SafeBugcrowdAudioBoundary extends React.Component<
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

const BugcrowdSceneTransition: React.FC<{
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

export const BugcrowdShort: React.FC<BugcrowdShortProps> = ({ captions }) => {
  const { fps, durationInFrames } = useVideoConfig();

  const voiceoverSrc = resolvePart2StaticAsset(BUGCROWD_AUDIO_PATHS);
  const toFrame = (sec: number) => Math.max(0, Math.round(sec * fps));

  const hookStart = toFrame(BUGCROWD_SCENE_TIMES.hook.start);
  const hookEnd = toFrame(BUGCROWD_SCENE_TIMES.hook.end);

  const homeStart = toFrame(BUGCROWD_SCENE_TIMES.home.start);
  const homeEnd = toFrame(BUGCROWD_SCENE_TIMES.home.end);

  const programsStart = toFrame(BUGCROWD_SCENE_TIMES.programs.start);
  const programsEnd = toFrame(BUGCROWD_SCENE_TIMES.programs.end);

  const rulesStart = toFrame(BUGCROWD_SCENE_TIMES.rules.start);
  const rulesEnd = toFrame(BUGCROWD_SCENE_TIMES.rules.end);

  const rewardsStart = toFrame(BUGCROWD_SCENE_TIMES.rewards.start);
  const rewardsEnd = toFrame(BUGCROWD_SCENE_TIMES.rewards.end);

  const ctaStart = toFrame(BUGCROWD_SCENE_TIMES.cta.start);
  const ctaEnd = Math.max(ctaStart + 1, durationInFrames);

  return (
    <AbsoluteFill className="overflow-hidden">
      {/* Existing Editorial Dotted-Grid Paper Background */}
      <EditorialBackground />

      {/* Single continuous Voiceover Audio at volume 1.0 from Frame 0 */}
      {voiceoverSrc ? (
        <SafeBugcrowdAudioBoundary>
          <Audio src={voiceoverSrc} volume={1} premountFor={0} />
        </SafeBugcrowdAudioBoundary>
      ) : null}

      {/* Trimmed, non-overlapping SFX cues (0.19 - 0.22 volume) */}
      {BUGCROWD_SFX_CUES.map((cue) => {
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
            <SafeBugcrowdAudioBoundary>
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
            </SafeBugcrowdAudioBoundary>
          </Sequence>
        );
      })}

      {/* 1. Direct Payoff Hook */}
      <Sequence
        from={hookStart}
        durationInFrames={Math.max(1, hookEnd - hookStart)}
        layout="none"
      >
        <BugcrowdSceneTransition kind="hook">
          <BugcrowdHookScene />
        </BugcrowdSceneTransition>
      </Sequence>

      {/* 2. Bugcrowd Homepage */}
      <Sequence
        from={homeStart}
        durationInFrames={Math.max(1, homeEnd - homeStart)}
        layout="none"
      >
        <BugcrowdSceneTransition kind="whip-left">
          <BugcrowdHomeScene />
        </BugcrowdSceneTransition>
      </Sequence>

      {/* 3. Public Bounty Programs */}
      <Sequence
        from={programsStart}
        durationInFrames={Math.max(1, programsEnd - programsStart)}
        layout="none"
      >
        <BugcrowdSceneTransition kind="slide-up">
          <BugcrowdProgramsScene />
        </BugcrowdSceneTransition>
      </Sequence>

      {/* 4. Program Rules & Reward Chart Cut */}
      <Sequence
        from={rulesStart}
        durationInFrames={Math.max(1, rulesEnd - rulesStart)}
        layout="none"
      >
        <BugcrowdSceneTransition kind="slide-fade">
          <BugcrowdRulesScene />
        </BugcrowdSceneTransition>
      </Sequence>

      {/* 5. Highlight Eligible Cash Rewards */}
      <Sequence
        from={rewardsStart}
        durationInFrames={Math.max(1, rewardsEnd - rewardsStart)}
        layout="none"
      >
        <BugcrowdSceneTransition kind="whip-left">
          <BugcrowdRewardsScene />
        </BugcrowdSceneTransition>
      </Sequence>

      {/* 6. Outro & CTA */}
      <Sequence
        from={ctaStart}
        durationInFrames={Math.max(1, ctaEnd - ctaStart)}
        layout="none"
      >
        <BugcrowdSceneTransition kind="slide-up">
          <BugcrowdCtaScene />
        </BugcrowdSceneTransition>
      </Sequence>

      {/* Bottom-left bold yellow-highlighted captions in Shorts safe zone */}
      <UnusualCaptions captions={captions} />

      {/* Bottom-right NarratorCharacter lifted into YouTube Shorts safe zone */}
      <NarratorCharacter
        captions={captions}
        scenes={BUGCROWD_AVATAR_SCENES}
        theme="editorial"
        position="bottom-right"
        bottomOffset={270}
        rightOffset={50}
        size={210}
      />
    </AbsoluteFill>
  );
};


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
import { Part2Captions } from "../components/money-websites-part2/Part2Captions";
import {
  Part2CtaScene,
  Part2GengoScene,
  Part2HookScene,
  Part2OneFormaScene,
  Part2Pond5Scene,
} from "../components/money-websites-part2/Part2Scenes";
import {
  MoneyWebsitesPart2Props,
  PART2_AUDIO_PATHS,
  PART2_SCENE_TIMES,
  PART2_SFX_CUES,
} from "../data/moneyWebsitesPart2Data";
import { ReelScene } from "../types/reel";

const PART2_FPS = 30;
const PART2_WIDTH = 1080;
const PART2_HEIGHT = 1920;

const PART2_AVATAR_SCENES: ReelScene[] = [
  {
    id: "hook",
    start: PART2_SCENE_TIMES.hook.start,
    end: PART2_SCENE_TIMES.hook.end,
    type: "concept-card",
    layout: "editorial-hook",
    title: "Hook",
    expression: "shocked",
  },
  {
    id: "oneforma",
    start: PART2_SCENE_TIMES.oneforma.start,
    end: PART2_SCENE_TIMES.oneforma.end,
    type: "concept-card",
    layout: "editorial-cleanup",
    title: "OneForma",
    expression: "explaining",
  },
  {
    id: "pond5",
    start: PART2_SCENE_TIMES.pond5.start,
    end: PART2_SCENE_TIMES.pond5.end,
    type: "concept-card",
    layout: "editorial-vocal",
    title: "Pond5",
    expression: "confident",
  },
  {
    id: "gengo",
    start: PART2_SCENE_TIMES.gengo.start,
    end: PART2_SCENE_TIMES.gengo.end,
    type: "concept-card",
    layout: "editorial-pairdrop",
    title: "Gengo",
    expression: "thinking",
  },
  {
    id: "cta",
    start: PART2_SCENE_TIMES.cta.start,
    end: PART2_SCENE_TIMES.cta.end,
    type: "concept-card",
    layout: "editorial-cta",
    title: "CTA",
    expression: "confident",
  },
];

export const calculateMoneyWebsitesPart2Metadata: CalculateMetadataFunction<
  MoneyWebsitesPart2Props
> = ({ props }) => {
  const durationInSeconds = Math.max(props.audioDuration, 1);
  return {
    durationInFrames: Math.max(1, Math.ceil(durationInSeconds * PART2_FPS)),
    fps: PART2_FPS,
    width: PART2_WIDTH,
    height: PART2_HEIGHT,
  };
};

class SafePart2AudioBoundary extends React.Component<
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

const Part2SceneTransition: React.FC<{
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

export const MoneyWebsitesPart2Short: React.FC<MoneyWebsitesPart2Props> = ({
  captions,
}) => {
  const { fps, durationInFrames } = useVideoConfig();

  const voiceoverSrc = resolvePart2StaticAsset(PART2_AUDIO_PATHS);
  const toFrame = (sec: number) => Math.max(0, Math.round(sec * fps));

  const hookStart = toFrame(PART2_SCENE_TIMES.hook.start);
  const hookEnd = toFrame(PART2_SCENE_TIMES.hook.end);

  const oneformaStart = toFrame(PART2_SCENE_TIMES.oneforma.start);
  const oneformaEnd = toFrame(PART2_SCENE_TIMES.oneforma.end);

  const pond5Start = toFrame(PART2_SCENE_TIMES.pond5.start);
  const pond5End = toFrame(PART2_SCENE_TIMES.pond5.end);

  const gengoStart = toFrame(PART2_SCENE_TIMES.gengo.start);
  const gengoEnd = toFrame(PART2_SCENE_TIMES.gengo.end);

  const ctaStart = toFrame(PART2_SCENE_TIMES.cta.start);
  const ctaEnd = Math.max(ctaStart + 1, durationInFrames);

  return (
    <AbsoluteFill className="overflow-hidden">
      {/* Exact MainReel Editorial Dotted-Grid Paper Background */}
      <EditorialBackground />

      {/* Primary Voiceover Audio at volume 1.0 */}
      {voiceoverSrc ? (
        <SafePart2AudioBoundary>
          <Audio src={voiceoverSrc} volume={1} />
        </SafePart2AudioBoundary>
      ) : null}

      {/* Timed SFX cues (0.28 - 0.32 volume) */}
      {PART2_SFX_CUES.map((cue) => {
        const sfxSrc = resolvePart2StaticAsset(cue.paths);
        if (!sfxSrc) {
          return null;
        }
        const cueFrom = toFrame(cue.startSec);
        if (cueFrom >= durationInFrames) {
          return null;
        }
        const cueDuration = Math.max(
          15,
          Math.min(48, durationInFrames - cueFrom),
        );

        return (
          <Sequence
            key={cue.id}
            from={cueFrom}
            durationInFrames={cueDuration}
            layout="none"
          >
            <SafePart2AudioBoundary>
              <Audio src={sfxSrc} volume={cue.volume} />
            </SafePart2AudioBoundary>
          </Sequence>
        );
      })}

      {/* Scene 1: Hook */}
      <Sequence
        from={hookStart}
        durationInFrames={Math.max(1, hookEnd - hookStart)}
        layout="none"
      >
        <Part2SceneTransition kind="hook">
          <Part2HookScene />
        </Part2SceneTransition>
      </Sequence>

      {/* Scene 2: Website 1 - OneForma */}
      <Sequence
        from={oneformaStart}
        durationInFrames={Math.max(1, oneformaEnd - oneformaStart)}
        layout="none"
      >
        <Part2SceneTransition kind="slide-up">
          <Part2OneFormaScene />
        </Part2SceneTransition>
      </Sequence>

      {/* Scene 3: Website 2 - Pond5 */}
      <Sequence
        from={pond5Start}
        durationInFrames={Math.max(1, pond5End - pond5Start)}
        layout="none"
      >
        <Part2SceneTransition kind="whip-left">
          <Part2Pond5Scene />
        </Part2SceneTransition>
      </Sequence>

      {/* Scene 4: Website 3 - Gengo */}
      <Sequence
        from={gengoStart}
        durationInFrames={Math.max(1, gengoEnd - gengoStart)}
        layout="none"
      >
        <Part2SceneTransition kind="slide-fade">
          <Part2GengoScene />
        </Part2SceneTransition>
      </Sequence>

      {/* Scene 5: CTA */}
      <Sequence
        from={ctaStart}
        durationInFrames={Math.max(1, ctaEnd - ctaStart)}
        layout="none"
      >
        <Part2SceneTransition kind="slide-up">
          <Part2CtaScene />
        </Part2SceneTransition>
      </Sequence>

      {/* Yellow-highlighted synced captions cleanly between browser mockup and avatar */}
      <Part2Captions captions={captions} />

      {/* Existing MainReel NarratorCharacter kept visible continuously at bottom-center */}
      <NarratorCharacter
        captions={captions}
        scenes={PART2_AVATAR_SCENES}
        theme="editorial"
        position="bottom-center"
        bottomOffset={140}
      />
    </AbsoluteFill>
  );
};

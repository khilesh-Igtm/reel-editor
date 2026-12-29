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
import {
  SkillsCtaScene,
  SkillsGumroadScene,
  SkillsHookScene,
  SkillsStudypoolScene,
  SkillsTopcoderScene,
} from "../components/skills-money-websites/SkillsScenes";
import { UnusualCaptions } from "../components/unusual-money-websites/UnusualCaptions";
import {
  SKILLS_AUDIO_PATHS,
  SKILLS_SCENE_TIMES,
  SKILLS_SFX_CUES,
  SkillsMoneyWebsitesProps,
} from "../data/skillsMoneyWebsitesData";
import { ReelScene } from "../types/reel";

const SKILLS_FPS = 30;
const SKILLS_WIDTH = 1080;
const SKILLS_HEIGHT = 1920;

const SKILLS_AVATAR_SCENES: ReelScene[] = [
  {
    id: "hook",
    start: SKILLS_SCENE_TIMES.hook.start,
    end: SKILLS_SCENE_TIMES.hook.end,
    type: "concept-card",
    layout: "editorial-hook",
    title: "Hook",
    expression: "shocked",
  },
  {
    id: "studypool",
    start: SKILLS_SCENE_TIMES.studypool.start,
    end: SKILLS_SCENE_TIMES.studypool.end,
    type: "concept-card",
    layout: "editorial-cleanup",
    title: "Studypool",
    expression: "explaining",
  },
  {
    id: "topcoder",
    start: SKILLS_SCENE_TIMES.topcoder.start,
    end: SKILLS_SCENE_TIMES.topcoder.end,
    type: "concept-card",
    layout: "editorial-vocal",
    title: "Topcoder",
    expression: "confident",
  },
  {
    id: "gumroad",
    start: SKILLS_SCENE_TIMES.gumroad.start,
    end: SKILLS_SCENE_TIMES.gumroad.end,
    type: "concept-card",
    layout: "editorial-pairdrop",
    title: "Gumroad",
    expression: "thinking",
  },
  {
    id: "cta",
    start: SKILLS_SCENE_TIMES.cta.start,
    end: SKILLS_SCENE_TIMES.cta.end,
    type: "concept-card",
    layout: "editorial-cta",
    title: "CTA",
    expression: "confident",
  },
];

export const calculateSkillsMoneyWebsitesMetadata: CalculateMetadataFunction<
  SkillsMoneyWebsitesProps
> = ({ props }) => {
  const durationInSeconds = Math.max(props.audioDuration, 1);
  return {
    durationInFrames: Math.max(1, Math.ceil(durationInSeconds * SKILLS_FPS)),
    fps: SKILLS_FPS,
    width: SKILLS_WIDTH,
    height: SKILLS_HEIGHT,
  };
};

class SafeSkillsAudioBoundary extends React.Component<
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

const SkillsSceneTransition: React.FC<{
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

export const SkillsMoneyWebsitesShort: React.FC<SkillsMoneyWebsitesProps> = ({
  captions,
}) => {
  const { fps, durationInFrames } = useVideoConfig();

  const voiceoverSrc = resolvePart2StaticAsset(SKILLS_AUDIO_PATHS);
  const toFrame = (sec: number) => Math.max(0, Math.round(sec * fps));

  const hookStart = toFrame(SKILLS_SCENE_TIMES.hook.start);
  const hookEnd = toFrame(SKILLS_SCENE_TIMES.hook.end);

  const studypoolStart = toFrame(SKILLS_SCENE_TIMES.studypool.start);
  const studypoolEnd = toFrame(SKILLS_SCENE_TIMES.studypool.end);

  const topcoderStart = toFrame(SKILLS_SCENE_TIMES.topcoder.start);
  const topcoderEnd = toFrame(SKILLS_SCENE_TIMES.topcoder.end);

  const gumroadStart = toFrame(SKILLS_SCENE_TIMES.gumroad.start);
  const gumroadEnd = toFrame(SKILLS_SCENE_TIMES.gumroad.end);

  const ctaStart = toFrame(SKILLS_SCENE_TIMES.cta.start);
  const ctaEnd = Math.max(ctaStart + 1, durationInFrames);

  return (
    <AbsoluteFill className="overflow-hidden">
      {/* Existing Editorial Dotted-Grid Paper Background */}
      <EditorialBackground />

      {/* Single continuous Voiceover Audio at volume 1.0 from Frame 0 */}
      {voiceoverSrc ? (
        <SafeSkillsAudioBoundary>
          <Audio src={voiceoverSrc} volume={1} premountFor={0} />
        </SafeSkillsAudioBoundary>
      ) : null}

      {/* Trimmed, non-overlapping SFX cues (0.19 - 0.22 volume) */}
      {SKILLS_SFX_CUES.map((cue) => {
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
            <SafeSkillsAudioBoundary>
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
            </SafeSkillsAudioBoundary>
          </Sequence>
        );
      })}

      {/* Scene 1: Hook */}
      <Sequence
        from={hookStart}
        durationInFrames={Math.max(1, hookEnd - hookStart)}
        layout="none"
      >
        <SkillsSceneTransition kind="hook">
          <SkillsHookScene />
        </SkillsSceneTransition>
      </Sequence>

      {/* Scene 2: Website 1 - Studypool */}
      <Sequence
        from={studypoolStart}
        durationInFrames={Math.max(1, studypoolEnd - studypoolStart)}
        layout="none"
      >
        <SkillsSceneTransition kind="slide-up">
          <SkillsStudypoolScene />
        </SkillsSceneTransition>
      </Sequence>

      {/* Scene 3: Website 2 - Topcoder */}
      <Sequence
        from={topcoderStart}
        durationInFrames={Math.max(1, topcoderEnd - topcoderStart)}
        layout="none"
      >
        <SkillsSceneTransition kind="whip-left">
          <SkillsTopcoderScene />
        </SkillsSceneTransition>
      </Sequence>

      {/* Scene 4: Website 3 - Gumroad */}
      <Sequence
        from={gumroadStart}
        durationInFrames={Math.max(1, gumroadEnd - gumroadStart)}
        layout="none"
      >
        <SkillsSceneTransition kind="slide-fade">
          <SkillsGumroadScene />
        </SkillsSceneTransition>
      </Sequence>

      {/* Scene 5: CTA */}
      <Sequence
        from={ctaStart}
        durationInFrames={Math.max(1, ctaEnd - ctaStart)}
        layout="none"
      >
        <SkillsSceneTransition kind="slide-up">
          <SkillsCtaScene />
        </SkillsSceneTransition>
      </Sequence>

      {/* Bottom-left bold yellow-highlighted captions in Shorts safe zone */}
      <UnusualCaptions captions={captions} />

      {/* Bottom-right NarratorCharacter lifted into YouTube Shorts safe zone */}
      <NarratorCharacter
        captions={captions}
        scenes={SKILLS_AVATAR_SCENES}
        theme="editorial"
        position="bottom-right"
        bottomOffset={270}
        rightOffset={50}
        size={210}
      />
    </AbsoluteFill>
  );
};


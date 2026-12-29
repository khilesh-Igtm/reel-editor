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
import { resolveMoneyStaticAsset } from "../components/money-websites/BrowserMockup";
import { MoneyCaptions } from "../components/money-websites/MoneyCaptions";
import { MoneyCtaScene } from "../components/money-websites/MoneyCtaScene";
import { MoneyHookScene } from "../components/money-websites/MoneyHookScene";
import {
  PayhipScene,
  RespondentScene,
  UTestScene,
} from "../components/money-websites/MoneyWebsiteScenes";
import {
  MONEY_SCENE_TIMES,
  MONEY_SFX_CUES,
  MoneyWebsitesProps,
} from "../data/moneyWebsitesData";
import { MONO_FONT } from "../utils/fonts";

const SHORT_FPS = 30;
const SHORT_WIDTH = 1080;
const SHORT_HEIGHT = 1920;

export const calculateMoneyWebsitesMetadata: CalculateMetadataFunction<
  MoneyWebsitesProps
> = ({ props }) => {
  const durationInSeconds = Math.max(props.audioDuration, 1);
  return {
    durationInFrames: Math.max(1, Math.ceil(durationInSeconds * SHORT_FPS)),
    fps: SHORT_FPS,
    width: SHORT_WIDTH,
    height: SHORT_HEIGHT,
  };
};

class SafeAudioBoundary extends React.Component<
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

const AmbientEditorialAccents: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const driftA = Math.sin((frame / fps) * 1.4) * 12;
  const driftB = Math.cos((frame / fps) * 1.2 + 1.1) * 14;
  const twinkle = 0.35 + 0.25 * Math.sin((frame / fps) * 3.1);

  return (
    <AbsoluteFill className="pointer-events-none overflow-hidden">
      {/* Floating top-right editorial currency chip */}
      <div
        className="absolute rounded-xl px-3.5 py-1.5"
        style={{
          top: 72,
          right: 38,
          backgroundColor: "#FFFFFF",
          border: "1.5px solid #18181B",
          boxShadow: "3px 3px 0px #18181B",
          rotate: "6deg",
          translate: `0px ${driftA}px`,
          opacity: 0.72,
        }}
      >
        <span
          style={{
            fontFamily: MONO_FONT,
            fontWeight: 800,
            fontSize: 16,
            color: "#15803D",
          }}
        >
          $ ONLINE PAY
        </span>
      </div>

      {/* Floating top-left sparkle SVG */}
      <svg
        aria-hidden="true"
        width="36"
        height="36"
        viewBox="0 0 36 36"
        className="absolute"
        style={{
          top: 84,
          left: 40,
          opacity: twinkle,
          translate: `0px ${-driftB * 0.5}px`,
        }}
      >
        <path
          d="M18 2 L21 15 L34 18 L21 21 L18 34 L15 21 L2 18 L15 15 Z"
          fill="#8B1E24"
        />
      </svg>

      {/* Bottom-left subtle mini browser tab chip above caption safe zone */}
      <div
        className="absolute rounded-lg px-3 py-1"
        style={{
          bottom: 430,
          left: 36,
          backgroundColor: "#FFFFFF",
          border: "1.5px solid #18181B",
          rotate: "-4deg",
          translate: `${driftB * 0.4}px 0px`,
          opacity: 0.55,
        }}
      >
        <span
          style={{
            fontFamily: MONO_FONT,
            fontWeight: 700,
            fontSize: 14,
            color: "#18181B",
          }}
        >
          ⌘ + D BOOKMARK
        </span>
      </div>
    </AbsoluteFill>
  );
};

const SceneTransition: React.FC<{
  sceneIndex: number;
  children: React.ReactNode;
}> = ({ sceneIndex, children }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 220, mass: 0.8 },
  });

  const enterOpacity =
    sceneIndex === 0
      ? 1
      : interpolate(frame, [0, 6], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  const enterScale =
    sceneIndex === 0 ? 1 : interpolate(enterSpring, [0, 1], [0.95, 1]);

  const enterY =
    sceneIndex === 0 ? 0 : interpolate(enterSpring, [0, 1], [28, 0]);

  const exitOpacity =
    durationInFrames > 14
      ? interpolate(frame, [durationInFrames - 6, durationInFrames], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  return (
    <AbsoluteFill
      style={{
        opacity: enterOpacity * exitOpacity,
        scale: enterScale,
        translate: `0px ${enterY}px`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const MoneyWebsitesShort: React.FC<MoneyWebsitesProps> = ({
  captions,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const voiceoverSrc = resolveMoneyStaticAsset([
    "money-webites/audio/voiceover.mp3",
    "money-websites/audio/voiceover.mp3",
  ]);

  const toFrame = (sec: number) => Math.max(0, Math.round(sec * fps));

  const hookStart = toFrame(MONEY_SCENE_TIMES.hook.start);
  const hookEnd = toFrame(MONEY_SCENE_TIMES.hook.end);

  const utestStart = toFrame(MONEY_SCENE_TIMES.utest.start);
  const utestEnd = toFrame(MONEY_SCENE_TIMES.utest.end);

  const respondentStart = toFrame(MONEY_SCENE_TIMES.respondent.start);
  const respondentEnd = toFrame(MONEY_SCENE_TIMES.respondent.end);

  const payhipStart = toFrame(MONEY_SCENE_TIMES.payhip.start);
  const payhipEnd = toFrame(MONEY_SCENE_TIMES.payhip.end);

  const ctaStart = toFrame(MONEY_SCENE_TIMES.cta.start);
  const ctaEnd = Math.max(ctaStart + 1, durationInFrames);

  const progressPct = interpolate(
    frame,
    [0, Math.max(durationInFrames - 1, 1)],
    [0, 100],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  return (
    <AbsoluteFill className="overflow-hidden">
      {/* Exact MainReel Editorial Dotted-Grid Paper Background */}
      <EditorialBackground />

      {/* Subtle Floating Editorial Ambient Icons */}
      <AmbientEditorialAccents />

      {/* Primary Voiceover Audio at volume 1.0 */}
      {voiceoverSrc ? (
        <SafeAudioBoundary>
          <Audio src={voiceoverSrc} volume={1} />
        </SafeAudioBoundary>
      ) : null}

      {/* Timed SFX Cues (0.28 - 0.32 volume so voiceover stays crisp) */}
      {MONEY_SFX_CUES.map((cue) => {
        const sfxSrc = resolveMoneyStaticAsset(cue.paths);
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
            <SafeAudioBoundary>
              <Audio src={sfxSrc} volume={cue.volume} />
            </SafeAudioBoundary>
          </Sequence>
        );
      })}

      {/* Scene 1: Hook */}
      <Sequence
        from={hookStart}
        durationInFrames={Math.max(1, hookEnd - hookStart)}
        layout="none"
      >
        <SceneTransition sceneIndex={0}>
          <MoneyHookScene />
        </SceneTransition>
      </Sequence>

      {/* Scene 2: Website 1 - uTest */}
      <Sequence
        from={utestStart}
        durationInFrames={Math.max(1, utestEnd - utestStart)}
        layout="none"
      >
        <SceneTransition sceneIndex={1}>
          <UTestScene />
        </SceneTransition>
      </Sequence>

      {/* Scene 3: Website 2 - Respondent */}
      <Sequence
        from={respondentStart}
        durationInFrames={Math.max(1, respondentEnd - respondentStart)}
        layout="none"
      >
        <SceneTransition sceneIndex={2}>
          <RespondentScene />
        </SceneTransition>
      </Sequence>

      {/* Scene 4: Website 3 - Payhip */}
      <Sequence
        from={payhipStart}
        durationInFrames={Math.max(1, payhipEnd - payhipStart)}
        layout="none"
      >
        <SceneTransition sceneIndex={3}>
          <PayhipScene />
        </SceneTransition>
      </Sequence>

      {/* Scene 5: CTA */}
      <Sequence
        from={ctaStart}
        durationInFrames={Math.max(1, ctaEnd - ctaStart)}
        layout="none"
      >
        <SceneTransition sceneIndex={4}>
          <MoneyCtaScene />
        </SceneTransition>
      </Sequence>

      {/* Bottom-Third Synced Captions */}
      <MoneyCaptions captions={captions} />

      {/* Thin Top Progress Bar */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-50"
        style={{
          height: 8,
          backgroundColor: "rgba(24, 24, 27, 0.14)",
        }}
      >
        <div
          className="h-full"
          style={{
            width: `${progressPct}%`,
            background: "linear-gradient(90deg, #8B1E24 0%, #15803D 100%)",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

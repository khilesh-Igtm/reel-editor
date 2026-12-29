import React from "react";
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  getStaticFiles,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  ReelCameraZoom,
  ReelScene,
  ReelSticker,
  ReelStickerPosition,
  ReelTheme,
} from "../types/reel";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../utils/fonts";
import { CutoutElement, CutoutEntranceDirection } from "./CutoutElement";
import { AlternativeToScene } from "./scenes/AlternativeToScene";
import { AncientEarthScene } from "./scenes/AncientEarthScene";
import { ArrogantVsConfident } from "./scenes/ArrogantVsConfident";
import { BlacklightScanner } from "./scenes/BlacklightScanner";
import { BookmarkCta } from "./scenes/BookmarkCta";
import { BoredHook } from "./scenes/BoredHook";
import { BrainGamesOutro } from "./scenes/BrainGamesOutro";
import { CheatCodesCta } from "./scenes/CheatCodesCta";
import { CheatCodesHook } from "./scenes/CheatCodesHook";
import { ConnectionsGrid } from "./scenes/ConnectionsGrid";
import { CyberCta } from "./scenes/CyberCta";
import { CyberHook } from "./scenes/CyberHook";
import { CybermapBrowser } from "./scenes/CybermapBrowser";
import { DeepSeaScene } from "./scenes/DeepSeaScene";
import { DelusionalHook } from "./scenes/DelusionalHook";
import { DelusionalOutro } from "./scenes/DelusionalOutro";
import { DoomscrollAlert } from "./scenes/DoomscrollAlert";
import { EditorialCtaScene } from "./scenes/EditorialCtaScene";
import { EditorialHookScene } from "./scenes/EditorialHookScene";
import { EditorialWebsiteScene } from "./scenes/EditorialWebsiteScene";
import { FakeRealHook } from "./scenes/FakeRealHook";
import { FermiMeter } from "./scenes/FermiMeter";
import { HumanBenchmarkScene } from "./scenes/HumanBenchmarkScene";
import { IFixitScene } from "./scenes/IFixitScene";
import { JustWatchScene } from "./scenes/JustWatchScene";
import { LiveEarthHud } from "./scenes/LiveEarthHud";
import { MurdleBoard } from "./scenes/MurdleBoard";
import { MyFridgeFoodScene } from "./scenes/MyFridgeFoodScene";
import { OldRulebook } from "./scenes/OldRulebook";
import { OpportunityRadar } from "./scenes/OpportunityRadar";
import { OptimistFlip } from "./scenes/OptimistFlip";
import { PasswordGameScene } from "./scenes/PasswordGameScene";
import { PatatapScene } from "./scenes/PatatapScene";
import { PointerPointerScene } from "./scenes/PointerPointerScene";
import { QuickDrawScene } from "./scenes/QuickDrawScene";
import { RadioGardenScene } from "./scenes/RadioGardenScene";
import { RasRadar } from "./scenes/RasRadar";
import { RealismBreaker } from "./scenes/RealismBreaker";
import { ScaleOfUniverseScene } from "./scenes/ScaleOfUniverseScene";
import { SchoolBoringHook } from "./scenes/SchoolBoringHook";
import { SchoolSitesCta } from "./scenes/SchoolSitesCta";
import { SimbiotiksScene } from "./scenes/SimbiotiksScene";
import { StayVisibleOutro } from "./scenes/StayVisibleOutro";
import { ThreeSitesCta } from "./scenes/ThreeSitesCta";
import { TryingFirstCta } from "./scenes/TryingFirstCta";
import { VisibilityHook } from "./scenes/VisibilityHook";
import { WindowSwapScene } from "./scenes/WindowSwapScene";
import { WishHook } from "./scenes/WishHook";

const VIDEO_EXT_REGEX = /\.(mp4|mov|webm|m4v)$/i;

const STICKER_PALETTES = [
  { bg: "#FFE047", text: "#18181B" },
  { bg: "#22D3EE", text: "#18181B" },
  { bg: "#FF4D4D", text: "#FFFFFF" },
  { bg: "#FFFDF8", text: "#18181B" },
] as const;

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

const CameraRig: React.FC<{
  cameraZoom?: ReelCameraZoom;
  children: React.ReactNode;
}> = ({ cameraZoom = "zoom-in", children }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const endFrame = Math.max(durationInFrames, 2);

  const scale =
    cameraZoom === "zoom-in"
      ? interpolate(frame, [0, endFrame], [1.0, 1.07], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : cameraZoom === "zoom-out"
        ? interpolate(frame, [0, endFrame], [1.07, 1.0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : cameraZoom === "pan-left"
          ? 1.05
          : 1.0;

  const translateX =
    cameraZoom === "pan-left"
      ? interpolate(frame, [0, endFrame], [24, -24], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  return (
    <AbsoluteFill
      style={{
        scale,
        translate: `${translateX}px 0px`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

const AmbientCanvasShapes: React.FC<{ sceneIndex: number }> = ({
  sceneIndex,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const driftA = Math.sin((frame / fps) * 1.1 + sceneIndex) * 16;
  const driftB = Math.cos((frame / fps) * 0.9 + sceneIndex) * 14;

  const accentA =
    sceneIndex % 3 === 0
      ? "rgba(255, 224, 71, 0.34)"
      : sceneIndex % 3 === 1
        ? "rgba(34, 211, 238, 0.24)"
        : "rgba(251, 146, 60, 0.24)";

  const accentB =
    sceneIndex % 2 === 0
      ? "rgba(34, 211, 238, 0.2)"
      : "rgba(167, 243, 208, 0.32)";

  return (
    <AbsoluteFill className="pointer-events-none overflow-hidden">
      {/* Top-left floating paper blob */}
      <div
        className="absolute rounded-full"
        style={{
          top: 90,
          left: -90,
          width: 340,
          height: 340,
          backgroundColor: accentA,
          translate: `${driftA}px ${driftB * 0.6}px`,
        }}
      />

      {/* Top-right halftone dot patch */}
      <div
        className="absolute rounded-3xl"
        style={{
          top: 130,
          right: 40,
          width: 240,
          height: 240,
          opacity: 0.35,
          backgroundImage:
            "radial-gradient(rgba(24, 24, 27, 0.24) 2.5px, transparent 2.5px)",
          backgroundSize: "20px 20px",
          translate: `${-driftB * 0.5}px ${driftA * 0.5}px`,
          rotate: "12deg",
        }}
      />

      {/* Mid-left soft ring shape */}
      <div
        className="absolute rounded-full"
        style={{
          top: 760,
          left: -110,
          width: 300,
          height: 300,
          border: `28px solid ${accentB}`,
          translate: `${driftB * 0.7}px ${-driftA * 0.5}px`,
        }}
      />
    </AbsoluteFill>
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
          <div
            key={`${sticker.label}-${idx}`}
            className="pointer-events-none absolute z-30"
            style={posStyle}
          >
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
  theme?: ReelTheme;
};

const BIZARRE_HOOK_TARGETS = [
  { num: "01", domain: "zoomquilt.org", label: "INFINITE ART", start: 0, end: 28 },
  { num: "02", domain: "calligrapher.ai", label: "HANDWRITING", start: 28, end: 54 },
  { num: "03", domain: "libraryofbabel.info", label: "EVERY BOOK", start: 54, end: 85 },
];

const BIZARRE_CTA_ITEMS = [
  { num: "01", domain: "zoomquilt.org", tag: "Infinite Art", highlightStart: 4, highlightEnd: 22 },
  { num: "02", domain: "calligrapher.ai", tag: "Handwriting", highlightStart: 22, highlightEnd: 40 },
  { num: "03", domain: "libraryofbabel.info", tag: "Infinite Books", highlightStart: 40, highlightEnd: 62 },
];

const MISSING_HOOK_TARGETS = [
  { num: "01", domain: "proxyium.com", label: "WEB PROXY", start: 0, end: 36 },
  { num: "02", domain: "openalternative.co", label: "FREE APPS", start: 36, end: 70 },
  { num: "03", domain: "playphrase.me", label: "MOVIE CLIPS", start: 70, end: 110 },
];

const MISSING_CTA_ITEMS = [
  { num: "01", domain: "proxyium.com", tag: "Web Proxy", highlightStart: 4, highlightEnd: 22 },
  { num: "02", domain: "openalternative.co", tag: "Open Source", highlightStart: 22, highlightEnd: 40 },
  { num: "03", domain: "playphrase.me", tag: "Movie Clips", highlightStart: 40, highlightEnd: 62 },
];

const CREATIVE_HOOK_TARGETS = [
  { num: "01", domain: "weavesilk.com", label: "SILK ART", start: 18, end: 52 },
  { num: "02", domain: "musiclab.chromeexperiments.com", label: "MUSIC LAB", start: 52, end: 84 },
  { num: "03", domain: "autosaved.org/spritecraft", label: "PIXEL ART", start: 84, end: 118 },
];

const CREATIVE_CTA_ITEMS = [
  { num: "01", domain: "weavesilk.com", tag: "Silk Art", highlightStart: 8, highlightEnd: 34 },
  { num: "02", domain: "musiclab.chromeexperiments.com", tag: "Music Lab", highlightStart: 34, highlightEnd: 60 },
  { num: "03", domain: "autosaved.org/spritecraft", tag: "Spritecraft", highlightStart: 60, highlightEnd: 88 },
];

const DETECTIVE_CTA_ITEMS = [
  { num: "01", domain: "web.archive.org", tag: "Time Machine", highlightStart: 6, highlightEnd: 24 },
  { num: "02", domain: "manualslib.com", tag: "Model Manuals", highlightStart: 24, highlightEnd: 42 },
  { num: "03", domain: "whatfontis.com", tag: "Font Finder", highlightStart: 42, highlightEnd: 60 },
];

export const SceneRenderer: React.FC<SceneRendererProps> = ({
  scene,
  sceneIndex = 0,
  theme = "paper",
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const isEditorial = theme === "editorial";

  // Never fade in Scene 0 on Frame 0; subsequent scenes smoothly fade in
  const enterOpacity =
    sceneIndex === 0
      ? 1
      : interpolate(frame, [0, 7], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  const enterScale = isEditorial
    ? 1.0
    : interpolate(frame, [0, 9], [1.05, 1.0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
  const exitOpacity =
    durationInFrames > 14
      ? interpolate(
          frame,
          [durationInFrames - 6, durationInFrames],
          [1, 0],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          },
        )
      : 1;
  const exitScale =
    !isEditorial && durationInFrames > 14
      ? interpolate(
          frame,
          [durationInFrames - 6, durationInFrames],
          [1.0, 0.97],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          },
        )
      : 1.0;

  const defaultZoom: ReelCameraZoom = isEditorial
    ? "none"
    : sceneIndex % 3 === 0
      ? "zoom-in"
      : sceneIndex % 3 === 1
        ? "zoom-out"
        : "pan-left";

  return (
    <AbsoluteFill
      style={{
        opacity: enterOpacity * exitOpacity,
        scale: enterScale * exitScale,
      }}
    >
      {theme === "paper" ? (
        <AmbientCanvasShapes sceneIndex={sceneIndex} />
      ) : null}

      <CameraRig cameraZoom={scene.cameraZoom ?? defaultZoom}>
        {scene.layout === "bizarre-hook" && (
          <EditorialHookScene
            stampText="[3] BIZARRE WEBSITES"
            eyebrowText="STRANGE // INTERNET ARCHIVE"
            headlinePrefix="HOW DO THESE "
            headlineAccent="WEBSITES EXIST?!"
            headlineSuffix=""
            searchTargets={BIZARRE_HOOK_TARGETS}
            subtitleLine="zoomquilt.org • calligrapher.ai • libraryofbabel.info"
            variant="bizarre"
          />
        )}
        {scene.layout === "editorial-zoomquilt" && (
          <EditorialWebsiteScene
            rankLabel={scene.badge ?? "#1 Zoomquilt"}
            statPill={scene.subtitle ?? "Infinite Zoom • Living Painting"}
            url={scene.title}
            mediaUrl={scene.mediaUrl ?? "clips/Zoomquilt.mp4"}
            playbackRate={1.0}
            footerNote="Endlessly zoom into a surreal painting revealing new worlds"
            accentTheme="zoomquilt"
          />
        )}
        {scene.layout === "editorial-calligrapher" && (
          <EditorialWebsiteScene
            rankLabel={scene.badge ?? "#2 Calligrapher AI"}
            statPill={scene.subtitle ?? "Text to Handwriting • Custom Style"}
            url={scene.title}
            mediaUrl={scene.mediaUrl ?? "clips/CalligrapherAI.mp4"}
            playbackRate={0.95}
            footerNote="Convert any typed text into realistic custom handwriting"
            accentTheme="calligrapher"
          />
        )}
        {scene.layout === "editorial-babel" && (
          <EditorialWebsiteScene
            rankLabel={scene.badge ?? "#3 Library of Babel"}
            statPill={scene.subtitle ?? "3,200-Char Pages • Infinite Library"}
            url={scene.title}
            mediaUrl={scene.mediaUrl ?? "clips/Library.mp4"}
            playbackRate={0.77}
            footerNote="Search every possible 3,200-character combination ever written"
            accentTheme="babel"
          />
        )}
        {scene.layout === "bizarre-cta" && (
          <EditorialCtaScene
            items={BIZARRE_CTA_ITEMS}
            stampLabel="COMMENT 1, 2 OR 3"
          />
        )}
        {scene.layout === "missing-hook" && (
          <EditorialHookScene
            stampText="[3] BOOKMARK-WORTHY"
            eyebrowText="UTILITY // SECRET TOOLS"
            headlinePrefix="3 WEBSITES YOU'RE "
            headlineAccent="MISSING OUT ON!"
            headlineSuffix=""
            searchTargets={MISSING_HOOK_TARGETS}
            subtitleLine="proxyium.com • openalternative.co • playphrase.me"
            variant="missing"
          />
        )}
        {scene.layout === "editorial-proxyium" && (
          <EditorialWebsiteScene
            rankLabel={scene.badge ?? "#1 Proxyium"}
            statPill={scene.subtitle ?? "Free Web Proxy • No VPN Install"}
            url={scene.title}
            mediaUrl={scene.mediaUrl ?? "clips/Proxyium.mp4"}
            playbackRate={0.75}
            footerNote="Paste any blocked URL to open it right in browser"
            accentTheme="proxyium"
          />
        )}
        {scene.layout === "editorial-openalternative" && (
          <EditorialWebsiteScene
            rankLabel={scene.badge ?? "#2 OpenAlternative"}
            statPill={scene.subtitle ?? "Open-Source • Free Alternatives"}
            url={scene.title}
            mediaUrl={scene.mediaUrl ?? "clips/OpenAlternative.mp4"}
            playbackRate={0.68}
            footerNote="Discover free open-source alternatives to paid apps"
            accentTheme="openalternative"
          />
        )}
        {scene.layout === "editorial-playphrase" && (
          <EditorialWebsiteScene
            rankLabel={scene.badge ?? "#3 PlayPhrase"}
            statPill={scene.subtitle ?? "Movie Dialogue • Instant Search"}
            url={scene.title}
            mediaUrl={scene.mediaUrl ?? "clips/PlayPhrase.mp4"}
            playbackRate={0.82}
            footerNote="Search any English phrase across real movie clips"
            accentTheme="playphrase"
          />
        )}
        {scene.layout === "missing-cta" && (
          <EditorialCtaScene
            items={MISSING_CTA_ITEMS}
            stampLabel="SAVE FOR LATER"
          />
        )}
        {scene.layout === "creative-hook" && (
          <EditorialHookScene
            stampText="[3] CREATIVE MAGIC"
            eyebrowText="CREATIVE LABS // WEB TOOLS"
            headlinePrefix="THESE WEBSITES ARE "
            headlineAccent="INSANELY COOL!"
            headlineSuffix=""
            searchTargets={CREATIVE_HOOK_TARGETS}
            subtitleLine="weavesilk.com • musiclab.chromeexperiments.com • autosaved.org/spritecraft"
          />
        )}
        {scene.layout === "editorial-silk" && (
          <EditorialWebsiteScene
            rankLabel={scene.badge ?? "#1 Silk"}
            statPill={scene.subtitle ?? "Generative Art • Zero Drawing Skill"}
            url={scene.title}
            mediaUrl={scene.mediaUrl ?? "clips/silk.mp4"}
            playbackRate={1.0}
            footerNote="Move your mouse around to paint glowing symmetrical art"
            accentTheme="silk"
          />
        )}
        {scene.layout === "editorial-musiclab" && (
          <EditorialWebsiteScene
            rankLabel={scene.badge ?? "#2 Chrome Music Lab"}
            statPill={scene.subtitle ?? "Instant Beats • No Music Theory"}
            url={scene.title}
            mediaUrl={scene.mediaUrl ?? "clips/chromeMusicTab.mp4"}
            playbackRate={1.0}
            footerNote="Click colourful squares to build rhythms & melodies"
            accentTheme="musiclab"
          />
        )}
        {scene.layout === "editorial-spritecraft" && (
          <EditorialWebsiteScene
            rankLabel={scene.badge ?? "#3 Spritecraft"}
            statPill={scene.subtitle ?? "Photo to Minecraft • Pixel Art"}
            url={scene.title}
            mediaUrl={scene.mediaUrl ?? "clips/spriteCraft.mp4"}
            playbackRate={1.0}
            footerNote="Upload any picture to build Minecraft block pixel art"
            accentTheme="spritecraft"
          />
        )}
        {scene.layout === "creative-cta" && (
          <EditorialCtaScene
            items={CREATIVE_CTA_ITEMS}
            stampLabel="SAVE FOR LATER"
          />
        )}
        {scene.layout === "detective-hook" && (
          <EditorialHookScene
            stampText="[3] INTERNET DETECTIVE"
            eyebrowText="ARCHIVE // RESEARCH TOOLS"
            headlinePrefix="THE INTERNET HAS A "
            headlineAccent="TIME MACHINE!"
            headlineSuffix=""
          />
        )}
        {scene.layout === "editorial-wayback" && (
          <EditorialWebsiteScene
            rankLabel={scene.badge ?? "#1 Wayback Machine"}
            statPill={scene.subtitle ?? "Internet Time Machine • Free"}
            url={scene.title}
            mediaUrl={scene.mediaUrl ?? "clips/wayback.mp4"}
            playbackRate={0.9}
            footerNote="Browse archived snapshots of almost any website"
          />
        )}
        {scene.layout === "editorial-manualslib" && (
          <EditorialWebsiteScene
            rankLabel={scene.badge ?? "#2 ManualsLib"}
            statPill={scene.subtitle ?? "Missing Manuals • Search by Model"}
            url={scene.title}
            mediaUrl={scene.mediaUrl ?? "clips/manualslib.mp4"}
            playbackRate={0.95}
            footerNote="Look up model numbers to view instruction manuals"
          />
        )}
        {scene.layout === "editorial-whatfontis" && (
          <EditorialWebsiteScene
            rankLabel={scene.badge ?? "#3 WhatFontIs"}
            statPill={scene.subtitle ?? "Image to Font • Instant Match"}
            url={scene.title}
            mediaUrl={scene.mediaUrl ?? "clips/whatfontis.mp4"}
            playbackRate={1.0}
            footerNote="Upload any image to match the exact typeface"
          />
        )}
        {scene.layout === "detective-cta" && (
          <EditorialCtaScene
            items={DETECTIVE_CTA_ITEMS}
            stampLabel="SAVE THIS REEL"
          />
        )}
        {scene.layout === "editorial-hook" && <EditorialHookScene />}
        {scene.layout === "editorial-cleanup" && (
          <EditorialWebsiteScene
            rankLabel={scene.badge ?? "#1 Cleanup Pictures"}
            statPill={scene.subtitle ?? "Remove Objects • Free & Instant"}
            url={scene.title}
            mediaUrl={scene.mediaUrl ?? "clips/cleanup.mp4"}
            playbackRate={0.65}
            footerNote="Brush over any object and make it vanish cleanly"
          />
        )}
        {scene.layout === "editorial-vocal" && (
          <EditorialWebsiteScene
            rankLabel={scene.badge ?? "#2 Vocal Remover"}
            statPill={scene.subtitle ?? "AI Track Split • Karaoke Ready"}
            url={scene.title}
            mediaUrl={scene.mediaUrl ?? "clips/vocalremover.mp4"}
            playbackRate={0.59}
            footerNote="Split vocals & music into separate stems in seconds"
          />
        )}
        {scene.layout === "editorial-pairdrop" && (
          <EditorialWebsiteScene
            rankLabel={scene.badge ?? "#3 PairDrop"}
            statPill={scene.subtitle ?? "Cross-Device • No App Needed"}
            url={scene.title}
            mediaUrl={scene.mediaUrl ?? "clips/pairdrop.mp4"}
            playbackRate={0.78}
            footerNote="Instant AirDrop-style transfers in any browser"
          />
        )}
        {scene.layout === "editorial-cta" && <EditorialCtaScene />}
        {scene.layout === "school-boring-hook" && <SchoolBoringHook />}
        {scene.layout === "human-benchmark" && <HumanBenchmarkScene />}
        {scene.layout === "simbiotiks-3d" && <SimbiotiksScene />}
        {scene.layout === "scale-of-universe" && <ScaleOfUniverseScene />}
        {scene.layout === "school-sites-cta" && <SchoolSitesCta />}
        {scene.layout === "cheat-codes-hook" && <CheatCodesHook />}
        {scene.layout === "alternative-to" && <AlternativeToScene />}
        {scene.layout === "my-fridge-food" && <MyFridgeFoodScene />}
        {scene.layout === "just-watch" && <JustWatchScene />}
        {scene.layout === "cheat-codes-cta" && <CheatCodesCta />}
        {scene.layout === "bored-hook" && <BoredHook />}
        {scene.layout === "quick-draw" && <QuickDrawScene />}
        {scene.layout === "patatap-synth" && <PatatapScene />}
        {scene.layout === "password-game" && <PasswordGameScene />}
        {scene.layout === "three-sites-cta" && <ThreeSitesCta />}
        {scene.layout === "fake-real-hook" && <FakeRealHook />}
        {scene.layout === "pointer-pointer" && <PointerPointerScene />}
        {scene.layout === "deep-sea-scroll" && <DeepSeaScene />}
        {scene.layout === "ancient-earth-globe" && <AncientEarthScene />}
        {scene.layout === "trying-first-cta" && <TryingFirstCta />}
        {scene.layout === "wish-hook" && <WishHook />}
        {scene.layout === "radio-garden" && <RadioGardenScene />}
        {scene.layout === "window-swap" && <WindowSwapScene />}
        {scene.layout === "ifixit-guide" && <IFixitScene />}
        {scene.layout === "bookmark-cta" && <BookmarkCta />}
        {scene.layout === "cyber-hook" && <CyberHook />}
        {scene.layout === "cybermap-browser" && <CybermapBrowser />}
        {scene.layout === "live-earth-hud" && <LiveEarthHud />}
        {scene.layout === "blacklight-scanner" && <BlacklightScanner />}
        {scene.layout === "cyber-cta" && <CyberCta />}
        {scene.layout === "visibility-hook" && <VisibilityHook />}
        {scene.layout === "old-rulebook" && <OldRulebook />}
        {scene.layout === "opportunity-radar" && <OpportunityRadar />}
        {scene.layout === "arrogant-vs-confident" && <ArrogantVsConfident />}
        {scene.layout === "stay-visible-outro" && <StayVisibleOutro />}
        {scene.layout === "delusional-hook" && <DelusionalHook />}
        {scene.layout === "optimist-flip" && <OptimistFlip />}
        {scene.layout === "ras-radar" && <RasRadar />}
        {scene.layout === "realism-breaker" && <RealismBreaker />}
        {scene.layout === "delusional-outro" && <DelusionalOutro />}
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
      </CameraRig>

      <StickerLayer stickers={scene.stickers} sceneIndex={sceneIndex} />
    </AbsoluteFill>
  );
};

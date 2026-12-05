import React from "react";
import { Composition } from "remotion";
import {
  calculateMainReelMetadata,
  MainReel,
} from "./compositions/MainReel";
import sampleReelJson from "./data/sample-reel.json";
import { ReelConfig } from "./types/reel";

const sampleReel = sampleReelJson as ReelConfig;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MainReel"
        component={MainReel}
        durationInFrames={995}
        fps={30}
        width={1080}
        height={1920}
        calculateMetadata={calculateMainReelMetadata}
        defaultProps={sampleReel}
      />
    </>
  );
};

import React from "react";
import { Composition } from "remotion";
import {
  calculateMainReelMetadata,
  MainReel,
} from "./compositions/MainReel";
import {
  calculateMoneyWebsitesMetadata,
  MoneyWebsitesShort,
} from "./compositions/MoneyWebsitesShort";
import {
  calculateMoneyWebsitesPart2Metadata,
  MoneyWebsitesPart2Short,
} from "./compositions/MoneyWebsitesPart2Short";
import {
  calculateUnusualMoneyWebsitesMetadata,
  UnusualMoneyWebsitesShort,
} from "./compositions/UnusualMoneyWebsitesShort";
import {
  calculateSkillsMoneyWebsitesMetadata,
  SkillsMoneyWebsitesShort,
} from "./compositions/SkillsMoneyWebsitesShort";
import {
  BugcrowdShort,
  calculateBugcrowdMetadata,
} from "./compositions/BugcrowdShort";
import {
  calculateGoKunaMetadata,
  GoKunaShort,
} from "./compositions/GoKunaShort";
import {
  calculateSlicethepieMetadata,
  SlicethepieShort,
} from "./compositions/SlicethepieShort";
import {
  calculateOutlierMetadata,
  OutlierShort,
} from "./compositions/OutlierShort";
import {
  calculateImmortalJellyfishMetadata,
  ImmortalJellyfishShort,
} from "./compositions/ImmortalJellyfishShort";
import moneyWebsitesJson from "./data/money-websites.json";
import moneyWebsitesPart2Json from "./data/money-websites-part2.json";
import unusualMoneyWebsitesJson from "./data/unusual-money-websites.json";
import skillsMoneyWebsitesJson from "./data/skills-money-websites.json";
import bugcrowdJson from "./data/bugcrowd.json";
import gokunaJson from "./data/gokuna.json";
import slicethepieJson from "./data/slicethepie.json";
import outlierJson from "./data/outlier.json";
import immortalJellyfishJson from "./data/immortal-jellyfish.json";
import { MoneyWebsitesProps } from "./data/moneyWebsitesData";
import { MoneyWebsitesPart2Props } from "./data/moneyWebsitesPart2Data";
import { UnusualMoneyWebsitesProps } from "./data/unusualMoneyWebsitesData";
import { SkillsMoneyWebsitesProps } from "./data/skillsMoneyWebsitesData";
import { BugcrowdShortProps } from "./data/bugcrowdData";
import { GoKunaShortProps } from "./data/gokunaData";
import { SlicethepieShortProps } from "./data/slicethepieData";
import { OutlierShortProps } from "./data/outlierData";
import { ImmortalJellyfishShortProps } from "./data/immortalJellyfishData";
import sampleReelJson from "./data/sample-reel.json";
import { ReelConfig } from "./types/reel";

const sampleReel = sampleReelJson as ReelConfig;
const moneyWebsitesDefaults = moneyWebsitesJson as MoneyWebsitesProps;
const moneyWebsitesPart2Defaults =
  moneyWebsitesPart2Json as MoneyWebsitesPart2Props;
const unusualMoneyWebsitesDefaults =
  unusualMoneyWebsitesJson as UnusualMoneyWebsitesProps;
const skillsMoneyWebsitesDefaults =
  skillsMoneyWebsitesJson as SkillsMoneyWebsitesProps;
const bugcrowdDefaults = bugcrowdJson as BugcrowdShortProps;
const gokunaDefaults = gokunaJson as GoKunaShortProps;
const slicethepieDefaults = slicethepieJson as SlicethepieShortProps;
const outlierDefaults = outlierJson as OutlierShortProps;
const immortalJellyfishDefaults =
  immortalJellyfishJson as ImmortalJellyfishShortProps;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MainReel"
        component={MainReel}
        durationInFrames={824}
        fps={30}
        width={1080}
        height={1920}
        calculateMetadata={calculateMainReelMetadata}
        defaultProps={sampleReel}
      />
      <Composition
        id="MoneyWebsitesShort"
        component={MoneyWebsitesShort}
        durationInFrames={879}
        fps={30}
        width={1080}
        height={1920}
        calculateMetadata={calculateMoneyWebsitesMetadata}
        defaultProps={moneyWebsitesDefaults}
      />
      <Composition
        id="MoneyWebsitesPart2Short"
        component={MoneyWebsitesPart2Short}
        durationInFrames={887}
        fps={30}
        width={1080}
        height={1920}
        calculateMetadata={calculateMoneyWebsitesPart2Metadata}
        defaultProps={moneyWebsitesPart2Defaults}
      />
      <Composition
        id="UnusualMoneyWebsitesShort"
        component={UnusualMoneyWebsitesShort}
        durationInFrames={776}
        fps={30}
        width={1080}
        height={1920}
        calculateMetadata={calculateUnusualMoneyWebsitesMetadata}
        defaultProps={unusualMoneyWebsitesDefaults}
      />
      <Composition
        id="SkillsMoneyWebsitesShort"
        component={SkillsMoneyWebsitesShort}
        durationInFrames={786}
        fps={30}
        width={1080}
        height={1920}
        calculateMetadata={calculateSkillsMoneyWebsitesMetadata}
        defaultProps={skillsMoneyWebsitesDefaults}
      />
      <Composition
        id="BugcrowdShort"
        component={BugcrowdShort}
        durationInFrames={721}
        fps={30}
        width={1080}
        height={1920}
        calculateMetadata={calculateBugcrowdMetadata}
        defaultProps={bugcrowdDefaults}
      />
      <Composition
        id="GoKunaShort"
        component={GoKunaShort}
        durationInFrames={670}
        fps={30}
        width={1080}
        height={1920}
        calculateMetadata={calculateGoKunaMetadata}
        defaultProps={gokunaDefaults}
      />
      <Composition
        id="SlicethepieShort"
        component={SlicethepieShort}
        durationInFrames={594}
        fps={30}
        width={1080}
        height={1920}
        calculateMetadata={calculateSlicethepieMetadata}
        defaultProps={slicethepieDefaults}
      />
      <Composition
        id="OutlierShort"
        component={OutlierShort}
        durationInFrames={685}
        fps={30}
        width={1080}
        height={1920}
        calculateMetadata={calculateOutlierMetadata}
        defaultProps={outlierDefaults}
      />
      <Composition
        id="ImmortalJellyfishShort"
        component={ImmortalJellyfishShort}
        durationInFrames={691}
        fps={30}
        width={1080}
        height={1920}
        calculateMetadata={calculateImmortalJellyfishMetadata}
        defaultProps={immortalJellyfishDefaults}
      />
    </>
  );
};

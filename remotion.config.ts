/**
 * Note: When using the Node.JS APIs, the config file
 * doesn't apply. Instead, pass options directly to the APIs.
 *
 * All configuration options: https://remotion.dev/docs/config
 */

import fs from "node:fs";
import path from "node:path";
import { Config } from "@remotion/cli/config";
import { enableTailwind } from "@remotion/tailwind-v4";

// Isolate Remotion's render temp folders inside the project so Windows %TEMP%
// cleaners cannot delete empty working dirs (e.g. remotion-stitch-temp-dir) mid-render.
const localTempDir = path.resolve(process.cwd(), ".remotion-temp");
fs.mkdirSync(localTempDir, { recursive: true });
process.env.TEMP = localTempDir;
process.env.TMP = localTempDir;

Config.setRspack(true);
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setDefaultPremountInSeconds(2);
Config.setConcurrency(2);
Config.overrideFfmpegCommand(({ args }) => {
  const outArg = args[args.length - 1];
  if (outArg && !outArg.startsWith("-") && path.isAbsolute(outArg)) {
    fs.mkdirSync(path.dirname(outArg), { recursive: true });
  }
  return args;
});
Config.overrideBundlerConfig((currentConfiguration) => {
  return enableTailwind(currentConfiguration);
});

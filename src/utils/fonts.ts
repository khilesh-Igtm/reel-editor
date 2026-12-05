import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";

const montserrat = loadMontserrat("normal", {
  weights: ["700", "800", "900"],
  subsets: ["latin"],
});

const inter = loadInter("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

const jetbrainsMono = loadJetBrainsMono("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});

export const DISPLAY_FONT = montserrat.fontFamily;
export const BODY_FONT = inter.fontFamily;
export const MONO_FONT = jetbrainsMono.fontFamily;


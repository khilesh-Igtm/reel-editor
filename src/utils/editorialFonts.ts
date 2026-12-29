import { loadFont as loadPlayfairDisplay } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as loadPlusJakartaSans } from "@remotion/google-fonts/PlusJakartaSans";

const plusJakarta = loadPlusJakartaSans("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin"],
});

const playfairItalic = loadPlayfairDisplay("italic", {
  weights: ["600", "700"],
  subsets: ["latin"],
});

export const EDITORIAL_SANS_FONT = plusJakarta.fontFamily;
export const EDITORIAL_SERIF_ITALIC_FONT = playfairItalic.fontFamily;


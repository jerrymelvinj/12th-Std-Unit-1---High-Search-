import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

/**
 * Google Fonts "Noto Serif Tamil" + "Plus Jakarta Sans" (SIL OFL), bundled as
 * variable fonts in public/fonts so every weight renders offline and identically.
 */
export const TAMIL_FONT = "Noto Serif Tamil";
export const SANS_FONT = "Plus Jakarta Sans";

loadFont({ family: TAMIL_FONT, url: staticFile("fonts/NotoSerifTamil.ttf"), weight: "100 900", format: "truetype" });
loadFont({ family: SANS_FONT, url: staticFile("fonts/PlusJakartaSans.ttf"), weight: "200 800", format: "truetype" });

export const C = {
  gold: "#FFD166",
  goldDeep: "#E9A23B",
  goldDark: "#9A6418",
  ember: "#FF8A3D",
  saffron: "#F46B2A",
  night: "#07061A",
  indigo: "#151140",
  plum: "#3A1C5C",
  ink: "#0B0A1E",
  cream: "#FFF4DC",
  palm: "#D9B77A",
};

export const W = 1920;
export const H = 1080;

import { loadFont as loadPlusJakartaSans } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

const { fontFamily: displayFont } = loadPlusJakartaSans("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

const { fontFamily: bodyFont } = loadInter("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const FONTS = {
  display: displayFont,
  body: bodyFont,
} as const;

export const COLORS = {
  // GCash-inspired blue & white fintech palette
  gcashBlue: "#007DFE",
  gcashBlueDeep: "#0B46C6",
  gcashBlueRoyal: "#1E4EB8",
  gcashBlueDark: "#071B45",
  gcashBlueSoft: "#EBF4FF",
  gcashBlueBorder: "#C5DFFF",
  gcashCyan: "#38BDF8",

  // Surfaces & neutrals
  bgLight: "#F6F9FF",
  bgWhite: "#FFFFFF",
  surfaceCard: "rgba(255, 255, 255, 0.94)",
  borderSubtle: "#DCE7F7",
  inkPrimary: "#0B1B3B",
  inkSecondary: "#42567A",
  inkMuted: "#6C80A3",

  // Semantic accents (color-redundant pairing with icons)
  danger: "#E11D48",
  dangerBg: "#FFF1F2",
  dangerBorder: "#FECDD3",
  warning: "#D97706",
  warningBg: "#FFFBEB",
  warningBorder: "#FDE68A",
  success: "#059669",
  successBg: "#ECFDF5",
  successBorder: "#A7F3D0",
} as const;

export const SHADOWS = {
  card: "0 20px 50px rgba(11, 70, 198, 0.08), 0 4px 16px rgba(11, 27, 59, 0.04)",
  cardStrong:
    "0 28px 70px rgba(7, 27, 69, 0.14), 0 8px 24px rgba(0, 125, 254, 0.10)",
  phone:
    "0 40px 90px rgba(7, 27, 69, 0.28), 0 12px 32px rgba(0, 125, 254, 0.16)",
  badge: "0 10px 28px rgba(0, 125, 254, 0.16)",
} as const;

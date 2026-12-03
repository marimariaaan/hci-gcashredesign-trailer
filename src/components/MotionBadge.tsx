import React from "react";
import { COLORS, FONTS } from "../config/theme";

type EyebrowPillProps = {
  readonly label: string;
  readonly tone?: "blue" | "danger" | "light";
  readonly style?: React.CSSProperties;
};

export const EyebrowPill: React.FC<EyebrowPillProps> = ({
  label,
  tone = "blue",
  style,
}) => {
  const palette =
    tone === "danger"
      ? {
          bg: COLORS.dangerBg,
          border: COLORS.dangerBorder,
          text: COLORS.danger,
          dot: COLORS.danger,
        }
      : tone === "light"
        ? {
            bg: "rgba(255, 255, 255, 0.16)",
            border: "rgba(255, 255, 255, 0.34)",
            text: COLORS.bgWhite,
            dot: COLORS.gcashCyan,
          }
        : {
            bg: COLORS.gcashBlueSoft,
            border: COLORS.gcashBlueBorder,
            text: COLORS.gcashBlueDeep,
            dot: COLORS.gcashBlue,
          };

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        padding: "10px 20px",
        borderRadius: 999,
        backgroundColor: palette.bg,
        border: `1.5px solid ${palette.border}`,
        fontFamily: FONTS.body,
        fontSize: 16,
        fontWeight: 700,
        letterSpacing: "0.08em",
        color: palette.text,
        textTransform: "uppercase",
        ...style,
      }}
    >
      <span
        style={{
          width: 9,
          height: 9,
          borderRadius: "50%",
          backgroundColor: palette.dot,
          display: "inline-block",
        }}
      />
      {label}
    </div>
  );
};

export const GCashEmblem: React.FC<{
  readonly size?: number;
  readonly inverted?: boolean;
}> = ({ size = 64, inverted = false }) => {
  const ring = inverted ? "#FFFFFF" : COLORS.gcashBlue;
  const inner = inverted ? "#DBEAFE" : COLORS.gcashBlueDeep;
  const wave = inverted ? "#7DD3FC" : COLORS.gcashCyan;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M66 26C59.5 19.5 50.5 16 41 17C24 18.8 11.5 34 13.5 51.5C15.4 68.4 30.2 81 47.2 79.5C57.5 78.6 66 72.8 71.2 64.5"
        stroke={ring}
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M57 38C53.2 34.4 47.7 32.8 42.2 34C34.2 35.7 28.8 43.3 30.2 51.4C31.6 59.5 39.2 65 47.4 63.8C54.2 62.8 59.2 57.5 60 51H46"
        stroke={inner}
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M73 35C77.5 41.2 79 49.5 76.5 57.5"
        stroke={wave}
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M84 26C91.5 35.8 93.8 49.2 89.8 62"
        stroke={wave}
        strokeWidth="8"
        strokeLinecap="round"
      />
    </svg>
  );
};

export const CheckCircleIcon: React.FC<{
  readonly size?: number;
  readonly color?: string;
}> = ({ size = 24, color = COLORS.success }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" fill={color} fillOpacity="0.14" />
    <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="2" />
    <path
      d="M8.2 12.4L10.8 15L16.2 9.4"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const AlertTriangleIcon: React.FC<{
  readonly size?: number;
  readonly color?: string;
}> = ({ size = 22, color = COLORS.danger }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 3.5L21 19.5H3L12 3.5Z"
      fill={color}
      fillOpacity="0.14"
      stroke={color}
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M12 9.5V13.5"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <circle cx="12" cy="16.5" r="1.2" fill={color} />
  </svg>
);

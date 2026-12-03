import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, SHADOWS } from "../config/theme";
import type { HighlightBox } from "../config/walkthroughHighlights";

type PhoneMockupProps = {
  readonly children: React.ReactNode;
  readonly screenWidth?: number;
  readonly screenHeight?: number;
  readonly highlight?: HighlightBox;
  /** Progress 0..1 controlling animated visibility of the highlight box */
  readonly highlightVisibility?: number;
};

const ACCENT_MAP = {
  blue: {
    stroke: "#38BDF8",
    glow: "rgba(56, 189, 248, 0.45)",
    fill: "rgba(0, 125, 254, 0.12)",
  },
  green: {
    stroke: "#34D399",
    glow: "rgba(52, 211, 153, 0.48)",
    fill: "rgba(16, 185, 129, 0.12)",
  },
  amber: {
    stroke: "#FBBF24",
    glow: "rgba(251, 191, 36, 0.50)",
    fill: "rgba(245, 158, 11, 0.12)",
  },
} as const;

export const PhoneMockup: React.FC<PhoneMockupProps> = ({
  children,
  screenWidth = 500,
  screenHeight = 742,
  highlight,
  highlightVisibility = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bezel = 16;
  const outerWidth = screenWidth + bezel * 2;
  const outerHeight = screenHeight + bezel * 2;

  const pulse = 0.72 + 0.28 * Math.sin((frame / fps) * Math.PI * 2.2);
  const accentStyle = ACCENT_MAP[highlight?.accent ?? "blue"];

  const boxScale = spring({
    frame: Math.round(highlightVisibility * 18),
    fps,
    config: { damping: 18, stiffness: 200 },
    from: 0.94,
    to: 1,
  });

  return (
    <div
      style={{
        position: "relative",
        width: outerWidth,
        height: outerHeight,
        borderRadius: 54,
        background:
          "linear-gradient(145deg, #27344E 0%, #0F172A 45%, #1E293B 100%)",
        padding: bezel,
        boxSizing: "border-box",
        boxShadow: `${SHADOWS.phone}, inset 0 1px 2px rgba(255,255,255,0.28), inset 0 -2px 6px rgba(0,0,0,0.6)`,
        border: "2px solid rgba(148, 163, 184, 0.35)",
      }}
    >
      {/* Subtle hardware side buttons */}
      <div
        style={{
          position: "absolute",
          left: -5,
          top: 155,
          width: 4,
          height: 54,
          borderRadius: "3px 0 0 3px",
          background: "linear-gradient(180deg, #475569, #1E293B)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: -5,
          top: 228,
          width: 4,
          height: 54,
          borderRadius: "3px 0 0 3px",
          background: "linear-gradient(180deg, #475569, #1E293B)",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: -5,
          top: 196,
          width: 4,
          height: 82,
          borderRadius: "0 3px 3px 0",
          background: "linear-gradient(180deg, #475569, #1E293B)",
        }}
      />

      {/* Inner screen viewport */}
      <div
        style={{
          position: "relative",
          width: screenWidth,
          height: screenHeight,
          borderRadius: 40,
          overflow: "hidden",
          backgroundColor: "#090F1E",
          boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.08)",
        }}
      >
        {children}

        {/* Animated rounded highlight box aligned directly in screen coordinates */}
        {highlight && highlightVisibility > 0.01 && (
          <div
            style={{
              position: "absolute",
              left: `${highlight.left}%`,
              top: `${highlight.top}%`,
              width: `${highlight.width}%`,
              height: `${highlight.height}%`,
              borderRadius: 20,
              border: `3px solid ${accentStyle.stroke}`,
              backgroundColor: accentStyle.fill,
              boxShadow: `0 0 ${interpolate(pulse, [0.7, 1], [14, 28])}px ${accentStyle.glow}, inset 0 0 14px ${accentStyle.glow}`,
              opacity: highlightVisibility,
              scale: `${interpolate(
                highlightVisibility,
                [0, 1],
                [0.96, boxScale],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                },
              )}`,
              pointerEvents: "none",
              boxSizing: "border-box",
            }}
          >
            {/* Corner ticks for crisp SaaS product callout look */}
            <div
              style={{
                position: "absolute",
                top: -4,
                left: -4,
                width: 14,
                height: 14,
                borderTop: `4px solid ${COLORS.bgWhite}`,
                borderLeft: `4px solid ${COLORS.bgWhite}`,
                borderRadius: "6px 0 0 0",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: -4,
                right: -4,
                width: 14,
                height: 14,
                borderBottom: `4px solid ${COLORS.bgWhite}`,
                borderRight: `4px solid ${COLORS.bgWhite}`,
                borderRadius: "0 0 6px 0",
              }}
            />
          </div>
        )}

        {/* Subtle glass screen specular highlight */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: 40,
            background:
              "linear-gradient(130deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0) 28%)",
            pointerEvents: "none",
          }}
        />
      </div>
    </div>
  );
};

import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { StudioBackground } from "../components/StudioBackground";
import {
  CheckCircleIcon,
  EyebrowPill,
  GCashEmblem,
} from "../components/MotionBadge";
import { COLORS, FONTS } from "../config/theme";

const SUMMARY_IMPROVEMENTS = [
  {
    title: "Customizable Home Layout",
    detail:
      "Pin only the daily shortcuts you need while keeping partner ads strictly isolated below.",
    delay: 16,
  },
  {
    title: "Live Agent Support Fallback",
    detail:
      "Escape unhelpful Gigi AI loops with direct human chat and in-app priority voice calls.",
    delay: 26,
  },
  {
    title: "Color-Redundant High Contrast",
    detail:
      "Pair clear icons, text badges, and high contrast so color-blind and low-vision users navigate safely.",
    delay: 36,
  },
  {
    title: "Expanded Touch Targets",
    detail:
      "Spacious controls and transparent confirmation steps prevent accidental mis-taps for seniors.",
    delay: 46,
  },
] as const;

export const Scene4ClosingSummary: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const heroSpring = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 175 },
  });

  const stampSpring = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14, stiffness: 210 },
  });

  const footerSpring = spring({
    frame: Math.max(0, frame - 52),
    fps,
    config: { damping: 18, stiffness: 160 },
  });

  return (
    <AbsoluteFill>
      <StudioBackground variant="blue" />

      {/* Closing Summary Narration & Celebratory SFX */}
      <Audio
        src={staticFile("vo/vo_21_outro.mp3")}
        from={Math.round(0.5 * fps)}
        volume={1}
      />
      <Audio src={staticFile("sfx/ding.wav")} from={8} volume={0.34} />
      <Audio src={staticFile("sfx/mouse-click.wav")} from={16} volume={0.22} />
      <Audio src={staticFile("sfx/mouse-click.wav")} from={26} volume={0.22} />
      <Audio src={staticFile("sfx/mouse-click.wav")} from={36} volume={0.22} />
      <Audio src={staticFile("sfx/mouse-click.wav")} from={46} volume={0.22} />

      <AbsoluteFill
        style={{
          padding: "70px 104px 62px",
          justifyContent: "space-between",
        }}
      >
        {/* Top Hero Lockup */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            opacity: heroSpring,
            translate: `0px ${interpolate(heroSpring, [0, 1], [24, 0])}px`,
          }}
        >
          <EyebrowPill label="Human & Computer Interaction" tone="light" />

          <div
            style={{
              marginTop: 22,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 24,
            }}
          >
            <div
              style={{
                width: 88,
                height: 88,
                borderRadius: 24,
                backgroundColor: "rgba(255, 255, 255, 0.14)",
                border: "2px solid rgba(255, 255, 255, 0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <GCashEmblem size={60} inverted />
            </div>

            <h1
              style={{
                margin: 0,
                fontFamily: FONTS.display,
                fontSize: 88,
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: COLORS.bgWhite,
                lineHeight: 1,
              }}
            >
              GCash Redesign
            </h1>

            <div
              style={{
                padding: "10px 22px",
                borderRadius: 14,
                backgroundColor: COLORS.bgWhite,
                color: COLORS.gcashBlueDeep,
                fontFamily: FONTS.display,
                fontSize: 24,
                fontWeight: 800,
                rotate: "-3deg",
                boxShadow: "0 14px 36px rgba(7, 27, 69, 0.25)",
                opacity: stampSpring,
                scale: `${interpolate(stampSpring, [0, 1], [1.22, 1])}`,
              }}
            >
              HCI Proposal
            </div>
          </div>

          <p
            style={{
              margin: "20px 0 0",
              fontFamily: FONTS.body,
              fontSize: 28,
              fontWeight: 500,
              color: "rgba(255, 255, 255, 0.92)",
              maxWidth: 1060,
            }}
          >
            Clearer hierarchy. Accessible controls. Human support when it
            matters most.
          </p>
        </div>

        {/* 2x2 Key Improvements Wrap-Up Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 26,
            marginTop: 28,
          }}
        >
          {SUMMARY_IMPROVEMENTS.map((item) => {
            const cardSpring = spring({
              frame: Math.max(0, frame - item.delay),
              fps,
              config: { damping: 16, stiffness: 190 },
            });

            return (
              <div
                key={item.title}
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.97)",
                  borderRadius: 26,
                  padding: "30px 34px",
                  boxShadow: "0 22px 50px rgba(7, 27, 69, 0.22)",
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 20,
                  opacity: cardSpring,
                  translate: `0px ${interpolate(cardSpring, [0, 1], [32, 0])}px`,
                  scale: `${interpolate(cardSpring, [0, 1], [0.95, 1])}`,
                }}
              >
                <div style={{ marginTop: 2, flexShrink: 0 }}>
                  <CheckCircleIcon size={32} color={COLORS.gcashBlue} />
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: FONTS.display,
                      fontSize: 26,
                      fontWeight: 800,
                      color: COLORS.inkPrimary,
                      letterSpacing: "-0.015em",
                    }}
                  >
                    {item.title}
                  </div>
                  <div
                    style={{
                      marginTop: 8,
                      fontFamily: FONTS.body,
                      fontSize: 20,
                      fontWeight: 500,
                      color: "#1E293B",
                      lineHeight: 1.46,
                    }}
                  >
                    {item.detail}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Group 9 Credits Strip */}
        <div
          style={{
            marginTop: 28,
            paddingTop: 22,
            borderTop: "1.5px solid rgba(255, 255, 255, 0.26)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontFamily: FONTS.body,
            color: COLORS.bgWhite,
            opacity: footerSpring,
            translate: `0px ${interpolate(footerSpring, [0, 1], [14, 0])}px`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span style={{ fontSize: 20, opacity: 0.9 }}>Presented by</span>
            <span
              style={{
                fontFamily: FONTS.display,
                fontSize: 24,
                fontWeight: 800,
                padding: "7px 18px",
                borderRadius: 99,
                backgroundColor: "rgba(255, 255, 255, 0.18)",
                border: "1.5px solid rgba(255, 255, 255, 0.34)",
              }}
            >
              Group 9
            </span>
          </div>

          <div
            style={{
              fontSize: 21,
              fontWeight: 600,
              letterSpacing: "0.02em",
              color: "rgba(255, 255, 255, 0.95)",
            }}
          >
            Bagay · Cruz · Duron · Galera · Velasquez
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

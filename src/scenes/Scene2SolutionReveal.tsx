import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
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
import { COLORS, FONTS, SHADOWS } from "../config/theme";

const CORE_PILLARS = [
  {
    title: "Customizable Home Layout",
    detail: "Pin only the actions you need · Keep ads strictly separate below",
    delay: 42,
    highlightStartSec: 6.2,
    highlightEndSec: 9.2,
  },
  {
    title: "Live Agent Fallback",
    detail:
      "Escape Gigi AI loops · Connect via live chat or priority voice call",
    delay: 64,
    highlightStartSec: 9.2,
    highlightEndSec: 11.8,
  },
  {
    title: "Clearer Color Scheme",
    detail:
      "Color-redundant icons & badges · Expanded touch targets for seniors",
    delay: 86,
    highlightStartSec: 11.8,
    highlightEndSec: 15.0,
  },
] as const;

export const Scene2SolutionReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  // Clean expanding clarity ring wiping away clutter at scene start
  const waveProgress = interpolate(frame, [0, 32], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const emblemSpring = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 14, stiffness: 185 },
  });

  const titleSpring = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 16, stiffness: 180 },
  });

  const badgeStampSpring = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: { damping: 13, stiffness: 210 },
  });

  const subtitleSpring = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: { damping: 18, stiffness: 165 },
  });

  return (
    <AbsoluteFill>
      <StudioBackground variant="light" />

      {/* Solution Reveal Narration & Crisp Infomercial SFX */}
      <Audio
        src={staticFile("vo/vo_03_reveal.mp3")}
        from={Math.round(0.4 * fps)}
        volume={1}
      />
      <Audio src={staticFile("sfx/ding.wav")} from={6} volume={0.34} />
      <Audio
        src={staticFile("sfx/shutter-modern.wav")}
        from={20}
        volume={0.24}
      />
      <Audio src={staticFile("sfx/switch.wav")} from={42} volume={0.28} />
      <Audio src={staticFile("sfx/switch.wav")} from={64} volume={0.28} />
      <Audio src={staticFile("sfx/switch.wav")} from={86} volume={0.28} />

      {/* Expanding clarity pulse ring */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: 1800,
          height: 1800,
          marginLeft: -900,
          marginTop: -900,
          borderRadius: "50%",
          border: `3px solid ${COLORS.gcashBlue}`,
          opacity: interpolate(waveProgress, [0, 0.35, 1], [0.55, 0.25, 0]),
          scale: `${interpolate(waveProgress, [0, 1], [0.18, 1.15])}`,
          pointerEvents: "none",
        }}
      />

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          padding: "0 100px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            width: "100%",
            maxWidth: 1600,
          }}
        >
          {/* Top Eyebrow */}
          <div
            style={{
              opacity: emblemSpring,
              translate: `0px ${interpolate(emblemSpring, [0, 1], [16, 0])}px`,
              marginBottom: 24,
            }}
          >
            <EyebrowPill label="Introducing the Solution · Group 9" />
          </div>

          {/* Hero Lockup */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 28,
              opacity: titleSpring,
              scale: `${interpolate(titleSpring, [0, 1], [0.9, 1])}`,
              translate: `0px ${interpolate(titleSpring, [0, 1], [26, 0])}px`,
            }}
          >
            <div
              style={{
                width: 112,
                height: 112,
                borderRadius: 30,
                backgroundColor: COLORS.bgWhite,
                border: `2px solid ${COLORS.gcashBlueBorder}`,
                boxShadow: SHADOWS.cardStrong,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                scale: `${interpolate(emblemSpring, [0, 1], [0.7, 1])}`,
              }}
            >
              <GCashEmblem size={76} />
            </div>

            <div
              style={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                gap: 22,
              }}
            >
              <h1
                style={{
                  margin: 0,
                  fontFamily: FONTS.display,
                  fontSize: 108,
                  fontWeight: 800,
                  letterSpacing: "-0.035em",
                  lineHeight: 1,
                  background: `linear-gradient(135deg, ${COLORS.gcashBlueDeep} 0%, ${COLORS.gcashBlue} 100%)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                GCash Redesign
              </h1>

              {/* Signature HCI Proposal Stamp */}
              <div
                style={{
                  padding: "12px 24px",
                  borderRadius: 14,
                  backgroundColor: COLORS.bgWhite,
                  border: `3px solid ${COLORS.gcashBlueDeep}`,
                  color: COLORS.gcashBlueDeep,
                  fontFamily: FONTS.display,
                  fontSize: 26,
                  fontWeight: 800,
                  boxShadow: SHADOWS.badge,
                  rotate: "-3.5deg",
                  opacity: badgeStampSpring,
                  scale: `${interpolate(badgeStampSpring, [0, 1], [1.28, 1])}`,
                }}
              >
                HCI Proposal
              </div>
            </div>
          </div>

          {/* Core Objectives Subtitle */}
          <p
            style={{
              margin: "30px 0 0",
              fontFamily: FONTS.body,
              fontSize: 30,
              fontWeight: 500,
              color: "#1E293B",
              maxWidth: 1180,
              lineHeight: 1.48,
              opacity: subtitleSpring,
              translate: `0px ${interpolate(subtitleSpring, [0, 1], [18, 0])}px`,
            }}
          >
            Clutter cleared. High-contrast hierarchy, mistake-proof workflows,
            and direct human support—built so{" "}
            <strong style={{ color: COLORS.inkPrimary, fontWeight: 700 }}>
              everyone
            </strong>{" "}
            can transact safely and independently.
          </p>

          {/* 3 Core Redesign Pillars (high readability + voiceover spotlight) */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 26,
              width: "100%",
              marginTop: 52,
            }}
          >
            {CORE_PILLARS.map((pillar) => {
              const pSpring = spring({
                frame: Math.max(0, frame - pillar.delay),
                fps,
                config: { damping: 16, stiffness: 195 },
              });
              const isHighlighted =
                currentSec >= pillar.highlightStartSec &&
                currentSec <= pillar.highlightEndSec;

              return (
                <div
                  key={pillar.title}
                  style={{
                    backgroundColor: COLORS.bgWhite,
                    borderRadius: 26,
                    border: isHighlighted
                      ? `2.5px solid ${COLORS.gcashBlue}`
                      : `1.5px solid ${COLORS.gcashBlueBorder}`,
                    padding: "30px 30px",
                    boxShadow: isHighlighted
                      ? SHADOWS.cardStrong
                      : SHADOWS.card,
                    textAlign: "left",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 18,
                    opacity: pSpring,
                    translate: `0px ${interpolate(pSpring, [0, 1], [34, 0])}px`,
                    scale: `${interpolate(pSpring, [0, 1], [0.94, 1]) * (isHighlighted ? 1.03 : 1)}`,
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
                      {pillar.title}
                    </div>
                    <div
                      style={{
                        marginTop: 8,
                        fontFamily: FONTS.body,
                        fontSize: 19.5,
                        fontWeight: 500,
                        color: "#1E293B",
                        lineHeight: 1.44,
                      }}
                    >
                      {pillar.detail}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

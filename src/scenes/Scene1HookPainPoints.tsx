import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { StudioBackground } from "../components/StudioBackground";
import { AlertTriangleIcon, EyebrowPill } from "../components/MotionBadge";
import { COLORS, FONTS, SHADOWS } from "../config/theme";

type ProblemCardSpec = {
  readonly num: string;
  readonly title: string;
  readonly desc: string;
  readonly impact: string;
  readonly screenshot: string;
  readonly objectPosition: string;
  readonly calloutLabel: string;
  readonly highlightBox: {
    readonly left: number;
    readonly top: number;
    readonly width: number;
    readonly height: number;
  };
  readonly startFrame: number;
  readonly spotlightStartSec: number;
  readonly spotlightEndSec: number;
  readonly clearDirX: number;
  readonly clearRot: number;
};

export const Scene1HookPainPoints: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  // Phase A (0s - 13.4s / frames 0..402): Relatable hook + Senior Persona card
  // Matched to vo_01_hook.mp3 (12.46s, starting at 0.4s -> ends 12.86s)
  const hookLine1 = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 170 },
  });
  const hookLine2 = spring({
    frame: Math.max(0, frame - 9),
    fps,
    config: { damping: 18, stiffness: 170 },
  });
  const hookSub = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: { damping: 20, stiffness: 160 },
  });
  const personaSpring = spring({
    frame: Math.max(0, frame - 36),
    fps,
    config: { damping: 18, stiffness: 160 },
  });

  const underlineProgress = interpolate(frame, [24, 52], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Smooth Phase A exit around 13.0s - 13.6s (frames 390..408)
  const phaseAExit = interpolate(frame, [388, 408], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const phaseAShiftY = interpolate(frame, [388, 408], [0, -48], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Phase B (13.4s - 35.5s / frames 402..1065): Real GCash Screenshot Problem Cards
  // Matched to vo_02_problems.mp3 (20.30s, starting at 13.8s -> ends 34.10s)
  const phaseBStart = Math.round(13.4 * fps); // frame 402
  const phaseBHeader = spring({
    frame: Math.max(0, frame - phaseBStart),
    fps,
    config: { damping: 18, stiffness: 180 },
  });

  // Clutter clears away cleanly at frames 1030..1072 right before Scene 2
  const clutterClearProgress = interpolate(frame, [1030, 1072], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

  const problems: readonly ProblemCardSpec[] = [
    {
      num: "PROBLEM 01",
      title: "Overcrowded Home & Promos",
      desc: "Banners, crowded icon grids, and full-width game promos compete with Send and Pay Bills.",
      impact: "Users accidentally tap ads instead of core wallet actions",
      screenshot: "screenshots/gcash-cluttered-home.jpg",
      objectPosition: "center 68%",
      calloutLabel: "Promo Banner & Clutter",
      highlightBox: { left: 7, top: 38, width: 86, height: 48 },
      startFrame: phaseBStart + 14,
      spotlightStartSec: 17.5,
      spotlightEndSec: 23.6,
      clearDirX: -120,
      clearRot: -4,
    },
    {
      num: "PROBLEM 02",
      title: "Trapped in AI Chatbot Support",
      desc: "Help Center funnels distressed users into Gigi's automated loop with no live human fallback.",
      impact: "Older adults get stuck with no way to reach a real agent",
      screenshot: "screenshots/gcash-help-gigi.jpg",
      objectPosition: "center 72%",
      calloutLabel: "No Live Agent Fallback",
      highlightBox: { left: 6, top: 68, width: 88, height: 22 },
      startFrame: phaseBStart + 32,
      spotlightStartSec: 23.8,
      spotlightEndSec: 29.4,
      clearDirX: 0,
      clearRot: 0,
    },
    {
      num: "PROBLEM 03",
      title: "Ad-Heavy Feed & Blended Colors",
      desc: "Sponsored merchant tiles dominate beneath a pale blended balance header and cramped controls.",
      impact: "Hard to read for seniors with low vision or color blindness",
      screenshot: "screenshots/gcash-ads-feed.jpg",
      objectPosition: "center 36%",
      calloutLabel: "Low Contrast & Ad Wall",
      highlightBox: { left: 6, top: 26, width: 88, height: 64 },
      startFrame: phaseBStart + 50,
      spotlightStartSec: 29.5,
      spotlightEndSec: 34.4,
      clearDirX: 120,
      clearRot: 4,
    },
  ];

  const pulse = 0.72 + 0.28 * Math.sin((frame / fps) * Math.PI * 2.4);

  return (
    <AbsoluteFill>
      <StudioBackground variant="light" />

      {/* Scene 1 Natural Infomercial Voiceover Clips */}
      <Audio
        src={staticFile("vo/vo_01_hook.mp3")}
        from={Math.round(0.3 * fps)}
        volume={1}
      />
      <Audio
        src={staticFile("vo/vo_02_problems.mp3")}
        from={Math.round(13.8 * fps)}
        volume={1}
      />

      {/* Crisp Infomercial UI & Transition SFX */}
      <Audio src={staticFile("sfx/ding.wav")} from={4} volume={0.22} />
      <Audio src={staticFile("sfx/mouse-click.wav")} from={36} volume={0.26} />
      <Audio
        src={staticFile("sfx/whip.wav")}
        from={Math.round(13.1 * fps)}
        volume={0.34}
      />
      <Audio
        src={staticFile("sfx/switch.wav")}
        from={phaseBStart + 14}
        volume={0.28}
      />
      <Audio
        src={staticFile("sfx/switch.wav")}
        from={phaseBStart + 32}
        volume={0.28}
      />
      <Audio
        src={staticFile("sfx/switch.wav")}
        from={phaseBStart + 50}
        volume={0.28}
      />
      <Audio src={staticFile("sfx/page-turn.wav")} from={1030} volume={0.34} />

      {/* PHASE A: Relatable Everyday & Senior User Hook (0s - 13.4s) */}
      {phaseAExit > 0.01 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            padding: "0 120px",
            opacity: phaseAExit,
            translate: `0px ${phaseAShiftY}px`,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              maxWidth: 1480,
            }}
          >
            <div
              style={{
                opacity: hookLine1,
                translate: `0px ${interpolate(hookLine1, [0, 1], [18, 0])}px`,
                marginBottom: 28,
              }}
            >
              <EyebrowPill label="Human & Computer Interaction · Group 9" />
            </div>

            <h1
              style={{
                margin: 0,
                fontFamily: FONTS.display,
                fontSize: 90,
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
                color: COLORS.inkPrimary,
                opacity: hookLine1,
                translate: `0px ${interpolate(hookLine1, [0, 1], [28, 0])}px`,
              }}
            >
              Sending money shouldn&apos;t feel
            </h1>

            <div
              style={{
                position: "relative",
                display: "inline-block",
                marginTop: 6,
                opacity: hookLine2,
                translate: `0px ${interpolate(hookLine2, [0, 1], [28, 0])}px`,
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 90,
                  fontWeight: 800,
                  lineHeight: 1.08,
                  letterSpacing: "-0.03em",
                  color: COLORS.gcashBlue,
                }}
              >
                like navigating a maze.
              </span>
              <div
                style={{
                  height: 8,
                  borderRadius: 99,
                  background: `linear-gradient(90deg, ${COLORS.gcashBlue} 0%, ${COLORS.gcashCyan} 100%)`,
                  width: `${underlineProgress * 100}%`,
                  marginTop: 4,
                }}
              />
            </div>

            <p
              style={{
                margin: "34px 0 0",
                fontFamily: FONTS.body,
                fontSize: 30,
                fontWeight: 500,
                lineHeight: 1.48,
                color: "#1E293B",
                maxWidth: 1220,
                opacity: hookSub,
                translate: `0px ${interpolate(hookSub, [0, 1], [20, 0])}px`,
              }}
            >
              Everyday Filipinos—especially{" "}
              <strong style={{ color: COLORS.inkPrimary, fontWeight: 700 }}>
                grandmothers and older adults
              </strong>
              —struggle with cluttered screens, pop-up ads, and dead-end support
              just to send money or pay bills.
            </p>

            {/* Senior Persona Spotlight Card directly from Slide 6 */}
            <div
              style={{
                marginTop: 44,
                display: "flex",
                alignItems: "center",
                gap: 26,
                backgroundColor: COLORS.bgWhite,
                border: `2px solid ${COLORS.gcashBlueBorder}`,
                borderRadius: 26,
                padding: "26px 36px",
                boxShadow: SHADOWS.cardStrong,
                maxWidth: 1120,
                textAlign: "left",
                opacity: personaSpring,
                scale: `${interpolate(personaSpring, [0, 1], [0.94, 1])}`,
                translate: `0px ${interpolate(personaSpring, [0, 1], [24, 0])}px`,
              }}
            >
              <div
                style={{
                  width: 76,
                  height: 76,
                  borderRadius: 22,
                  background: `linear-gradient(135deg, ${COLORS.gcashBlueSoft} 0%, #DBEAFE 100%)`,
                  border: `2px solid ${COLORS.gcashBlueBorder}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  fontFamily: FONTS.display,
                  fontSize: 30,
                  fontWeight: 800,
                  color: COLORS.gcashBlueDeep,
                }}
              >
                67
              </div>
              <div>
                <div
                  style={{
                    fontFamily: FONTS.body,
                    fontSize: 16,
                    fontWeight: 800,
                    color: COLORS.gcashBlueDeep,
                    letterSpacing: "0.05em",
                    textTransform: "uppercase",
                  }}
                >
                  User Persona · Retiree · Low Vision &amp; Red-Green Color
                  Blind
                </div>
                <div
                  style={{
                    marginTop: 8,
                    fontFamily: FONTS.body,
                    fontSize: 23,
                    fontWeight: 600,
                    color: COLORS.inkPrimary,
                    lineHeight: 1.42,
                  }}
                >
                  &ldquo;I need a clean, high-contrast screen with clear buttons
                  so I can send money and pay bills safely—without ads or
                  unhelpful chatbots.&rdquo;
                </div>
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* PHASE B: Real GCash Screenshot Problem Cards (13.4s - 35.5s) */}
      {frame >= phaseBStart - 4 && (
        <AbsoluteFill
          style={{
            padding: "56px 80px 64px",
            justifyContent: "center",
          }}
        >
          {/* Section Header */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              opacity:
                phaseBHeader *
                interpolate(clutterClearProgress, [0, 0.7], [1, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              translate: `0px ${interpolate(phaseBHeader, [0, 1], [20, 0]) - clutterClearProgress * 30}px`,
            }}
          >
            <EyebrowPill
              label="Real GCash App · Usability Pain Points"
              tone="danger"
            />
            <h2
              style={{
                margin: "16px 0 0",
                fontFamily: FONTS.display,
                fontSize: 58,
                fontWeight: 800,
                letterSpacing: "-0.025em",
                color: COLORS.inkPrimary,
              }}
            >
              Three friction points in the current GCash app
            </h2>
          </div>

          {/* 3 Real Screenshot Problem Cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 28,
              marginTop: 36,
              alignItems: "stretch",
            }}
          >
            {problems.map((item) => {
              const enter = spring({
                frame: Math.max(0, frame - item.startFrame),
                fps,
                config: { damping: 16, stiffness: 185 },
              });

              const isSpotlight =
                currentSec >= item.spotlightStartSec &&
                currentSec <= item.spotlightEndSec;

              const clearY = clutterClearProgress * -90;
              const clearX = clutterClearProgress * item.clearDirX;
              const clearScale = interpolate(
                clutterClearProgress,
                [0, 1],
                [1, 0.88],
              );
              const clearOpacity = interpolate(
                clutterClearProgress,
                [0, 0.85],
                [1, 0],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              );

              return (
                <div
                  key={item.num}
                  style={{
                    backgroundColor: COLORS.bgWhite,
                    borderRadius: 28,
                    border: isSpotlight
                      ? `2.5px solid ${COLORS.danger}`
                      : `1.5px solid ${COLORS.borderSubtle}`,
                    padding: 24,
                    boxShadow: isSpotlight
                      ? "0 28px 65px rgba(225, 29, 72, 0.16), 0 8px 24px rgba(11, 27, 59, 0.08)"
                      : SHADOWS.cardStrong,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    opacity: enter * clearOpacity,
                    translate: `${clearX}px ${interpolate(enter, [0, 1], [44, 0]) + clearY}px`,
                    scale: `${interpolate(enter, [0, 1], [0.93, 1]) * (isSpotlight ? 1.02 : 1) * clearScale}`,
                    rotate: `${clutterClearProgress * item.clearRot}deg`,
                  }}
                >
                  <div>
                    {/* Top Row: Problem Tag + Real App Source Pill */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginBottom: 14,
                      }}
                    >
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 8,
                          padding: "6px 14px",
                          borderRadius: 99,
                          backgroundColor: COLORS.dangerBg,
                          border: `1.5px solid ${COLORS.dangerBorder}`,
                          color: COLORS.danger,
                          fontFamily: FONTS.body,
                          fontSize: 13.5,
                          fontWeight: 800,
                          letterSpacing: "0.06em",
                        }}
                      >
                        <AlertTriangleIcon size={16} color={COLORS.danger} />
                        {item.num}
                      </span>
                      <span
                        style={{
                          fontFamily: FONTS.body,
                          fontSize: 12.5,
                          fontWeight: 700,
                          color: COLORS.inkSecondary,
                          backgroundColor: "#F1F5F9",
                          padding: "5px 12px",
                          borderRadius: 99,
                        }}
                      >
                        Real GCash Screenshot
                      </span>
                    </div>

                    {/* Real GCash Screenshot Showcase Window */}
                    <div
                      style={{
                        position: "relative",
                        height: 360,
                        borderRadius: 20,
                        overflow: "hidden",
                        backgroundColor: "#E8F0FE",
                        border: `1.5px solid ${COLORS.borderSubtle}`,
                      }}
                    >
                      <Img
                        src={staticFile(item.screenshot)}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          objectPosition: item.objectPosition,
                        }}
                      />

                      {/* Animated Red Highlight Box Directly Over Real Screenshot */}
                      <div
                        style={{
                          position: "absolute",
                          left: `${item.highlightBox.left}%`,
                          top: `${item.highlightBox.top}%`,
                          width: `${item.highlightBox.width}%`,
                          height: `${item.highlightBox.height}%`,
                          borderRadius: 14,
                          border: `3px solid ${COLORS.danger}`,
                          backgroundColor: "rgba(225, 29, 72, 0.12)",
                          boxShadow: `0 0 ${isSpotlight ? 24 * pulse : 12}px rgba(225, 29, 72, 0.45)`,
                          boxSizing: "border-box",
                        }}
                      />

                      {/* Floating Issue Label Pill */}
                      <div
                        style={{
                          position: "absolute",
                          bottom: 12,
                          left: 12,
                          padding: "6px 14px",
                          borderRadius: 99,
                          backgroundColor: "rgba(159, 18, 57, 0.92)",
                          color: "#FFFFFF",
                          fontFamily: FONTS.body,
                          fontSize: 13.5,
                          fontWeight: 800,
                          letterSpacing: "0.02em",
                          boxShadow: "0 6px 18px rgba(159, 18, 57, 0.35)",
                        }}
                      >
                        ✕ {item.calloutLabel}
                      </div>
                    </div>

                    {/* Crisp, High-Contrast Readable Explanation */}
                    <h3
                      style={{
                        margin: "20px 0 8px",
                        fontFamily: FONTS.display,
                        fontSize: 28,
                        fontWeight: 800,
                        lineHeight: 1.18,
                        letterSpacing: "-0.02em",
                        color: COLORS.inkPrimary,
                      }}
                    >
                      {item.title}
                    </h3>

                    <p
                      style={{
                        margin: 0,
                        fontFamily: FONTS.body,
                        fontSize: 19.5,
                        fontWeight: 500,
                        lineHeight: 1.44,
                        color: "#1E293B",
                      }}
                    >
                      {item.desc}
                    </p>
                  </div>

                  {/* Impact Footer Pill */}
                  <div
                    style={{
                      marginTop: 16,
                      padding: "12px 16px",
                      borderRadius: 14,
                      backgroundColor: COLORS.dangerBg,
                      border: `1.5px solid ${COLORS.dangerBorder}`,
                      fontFamily: FONTS.body,
                      fontSize: 15.5,
                      fontWeight: 700,
                      color: "#9F1239",
                      lineHeight: 1.35,
                    }}
                  >
                    {item.impact}
                  </div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

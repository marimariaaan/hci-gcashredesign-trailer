import React from "react";
import { Audio, Video } from "@remotion/media";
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
import { PhoneMockup } from "../components/PhoneMockup";
import { CheckCircleIcon, GCashEmblem } from "../components/MotionBadge";
import { COLORS, FONTS, SHADOWS } from "../config/theme";
import { DEMO_VIDEO_FRAMES } from "../config/timeline";
import {
  WALKTHROUGH_BEATS,
  WALKTHROUGH_CHAPTERS,
  type WalkthroughBeat,
  type WalkthroughChapterId,
} from "../config/walkthroughHighlights";

const CAMERA_RAMP_SEC = 0.65;
const HIGHLIGHT_RAMP_SEC = 0.35;

const ACCENT_PILL = {
  blue: {
    bg: COLORS.gcashBlueSoft,
    border: COLORS.gcashBlueBorder,
    text: COLORS.gcashBlueDeep,
    dot: COLORS.gcashBlue,
  },
  green: {
    bg: COLORS.successBg,
    border: COLORS.successBorder,
    text: COLORS.success,
    dot: COLORS.success,
  },
  amber: {
    bg: COLORS.warningBg,
    border: COLORS.warningBorder,
    text: COLORS.warning,
    dot: COLORS.warning,
  },
} as const;

function computeBeatWeight(
  sec: number,
  startSec: number,
  endSec: number,
  rampSec: number,
): number {
  if (sec <= startSec || sec >= endSec) {
    return 0;
  }
  const safeRamp = Math.min(rampSec, (endSec - startSec) / 2);
  if (sec < startSec + safeRamp) {
    return interpolate(sec, [startSec, startSec + safeRamp], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });
  }
  if (sec > endSec - safeRamp) {
    return interpolate(sec, [endSec - safeRamp, endSec], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });
  }
  return 1;
}

function getActiveBeatInfo(sec: number): {
  beat: WalkthroughBeat | null;
  index: number;
} {
  for (let i = 0; i < WALKTHROUGH_BEATS.length; i++) {
    const beat = WALKTHROUGH_BEATS[i];
    if (sec >= beat.startSec && sec <= beat.endSec) {
      return { beat, index: i };
    }
  }
  return { beat: null, index: -1 };
}

function getCurrentChapter(sec: number): WalkthroughChapterId {
  let latest: WalkthroughChapterId = "home";
  for (const beat of WALKTHROUGH_BEATS) {
    if (sec >= beat.startSec) {
      latest = beat.chapter;
    }
  }
  return latest;
}

export const Scene3AppWalkthrough: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  // Smooth spring entrance of the phone mockup into the studio
  const phoneEntrance = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 150 },
  });

  // Compute silky-smooth camera zoom & pan across all beats
  let zoom = 1;
  let panX = 0;
  let panY = 0;
  for (const beat of WALKTHROUGH_BEATS) {
    const w = computeBeatWeight(
      currentSec,
      beat.startSec,
      beat.endSec,
      CAMERA_RAMP_SEC,
    );
    if (w > 0) {
      zoom += w * (beat.zoom - 1);
      panX += w * beat.panX;
      panY += w * beat.panY;
    }
  }

  const { beat: activeBeat, index: activeBeatIndex } =
    getActiveBeatInfo(currentSec);
  const activeChapterId = activeBeat
    ? activeBeat.chapter
    : getCurrentChapter(currentSec);

  const highlightVisibility = activeBeat
    ? computeBeatWeight(
        currentSec,
        activeBeat.startSec,
        activeBeat.endSec,
        HIGHLIGHT_RAMP_SEC,
      )
    : 0;

  // Spring pop-in for the active callout card
  const beatLocalFrame = activeBeat
    ? Math.max(0, frame - Math.round(activeBeat.startSec * fps))
    : 0;
  const calloutSpring = spring({
    frame: beatLocalFrame,
    fps,
    config: { damping: 17, stiffness: 200 },
  });
  const calloutExitFade = activeBeat
    ? interpolate(
        currentSec,
        [activeBeat.endSec - 0.3, activeBeat.endSec],
        [1, 0],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
      )
    : 0;

  const progressRatio = interpolate(frame, [0, DEMO_VIDEO_FRAMES - 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const activeChapterIndex = WALKTHROUGH_CHAPTERS.findIndex(
    (c) => c.id === activeChapterId,
  );

  const calloutAccent = ACCENT_PILL[activeBeat?.highlight?.accent ?? "blue"];

  return (
    <AbsoluteFill>
      <StudioBackground variant="slate" />

      {/* Synced Natural Voiceover Clips & Crisp Infomercial UI SFX */}
      {WALKTHROUGH_BEATS.map((beat) => (
        <React.Fragment key={beat.id}>
          {beat.voiceoverFile && beat.voiceoverStartSec !== undefined && (
            <Audio
              src={staticFile(beat.voiceoverFile)}
              from={Math.round(beat.voiceoverStartSec * fps)}
              volume={1}
            />
          )}
          {beat.sfx && (
            <Audio
              src={staticFile(
                beat.sfx === "ding"
                  ? "sfx/ding.wav"
                  : beat.sfx === "notify"
                    ? "sfx/snapchat-notification.wav"
                    : beat.sfx === "click"
                      ? "sfx/mouse-click.wav"
                      : "sfx/switch.wav",
              )}
              from={Math.max(0, Math.round(beat.startSec * fps))}
              volume={
                beat.sfx === "ding" ? 0.34 : beat.sfx === "notify" ? 0.28 : 0.26
              }
            />
          )}
        </React.Fragment>
      ))}

      {/* Top Studio Header Bar */}
      <div
        style={{
          position: "absolute",
          top: 28,
          left: 56,
          right: 56,
          height: 60,
          zIndex: 25,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 26px",
          borderRadius: 18,
          backgroundColor: "rgba(255, 255, 255, 0.96)",
          border: `1.5px solid ${COLORS.borderSubtle}`,
          boxShadow: "0 10px 30px rgba(11, 70, 198, 0.08)",
          opacity: phoneEntrance,
          translate: `0px ${interpolate(phoneEntrance, [0, 1], [-18, 0])}px`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <GCashEmblem size={34} />
          <span
            style={{
              fontFamily: FONTS.display,
              fontSize: 22,
              fontWeight: 800,
              color: COLORS.inkPrimary,
              letterSpacing: "-0.02em",
            }}
          >
            GCash Redesign
          </span>
          <span
            style={{
              width: 1.5,
              height: 20,
              backgroundColor: COLORS.borderSubtle,
              display: "inline-block",
            }}
          />
          <span
            style={{
              fontFamily: FONTS.body,
              fontSize: 16.5,
              fontWeight: 600,
              color: "#334155",
            }}
          >
            Redesigned App Walkthrough
          </span>
        </div>

        {/* Live Walkthrough Progress Pill */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span
            style={{
              fontFamily: FONTS.body,
              fontSize: 14.5,
              fontWeight: 800,
              color: COLORS.gcashBlueDeep,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            {activeChapterIndex >= 0
              ? `Chapter 0${activeChapterIndex + 1} / 0${WALKTHROUGH_CHAPTERS.length}`
              : "Walkthrough"}
          </span>
          <div
            style={{
              width: 220,
              height: 9,
              borderRadius: 99,
              backgroundColor: COLORS.gcashBlueSoft,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${progressRatio * 100}%`,
                height: "100%",
                borderRadius: 99,
                background: `linear-gradient(90deg, ${COLORS.gcashBlueDeep} 0%, ${COLORS.gcashBlue} 100%)`,
              }}
            />
          </div>
        </div>
      </div>

      {/* LEFT COLUMN: High-Readability Chapter Navigation Rail */}
      <div
        style={{
          position: "absolute",
          left: 56,
          top: 146,
          width: 444,
          zIndex: 15,
          display: "flex",
          flexDirection: "column",
          gap: 16,
          opacity: phoneEntrance,
          translate: `${interpolate(phoneEntrance, [0, 1], [-28, 0])}px 0px`,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.body,
            fontSize: 14,
            fontWeight: 800,
            letterSpacing: "0.09em",
            textTransform: "uppercase",
            color: COLORS.inkSecondary,
            paddingLeft: 6,
            marginBottom: 2,
          }}
        >
          Redesign Highlights
        </div>

        {WALKTHROUGH_CHAPTERS.map((chapter, idx) => {
          const isActive = chapter.id === activeChapterId;
          const isCompleted = activeChapterIndex > idx;

          return (
            <div
              key={chapter.id}
              style={{
                position: "relative",
                borderRadius: 22,
                padding: "20px 22px",
                backgroundColor: isActive
                  ? COLORS.bgWhite
                  : "rgba(255, 255, 255, 0.72)",
                border: isActive
                  ? `2.5px solid ${COLORS.gcashBlue}`
                  : `1.5px solid ${COLORS.borderSubtle}`,
                boxShadow: isActive ? SHADOWS.cardStrong : "none",
                display: "flex",
                alignItems: "flex-start",
                gap: 16,
                scale: isActive ? "1.02" : "1",
              }}
            >
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 13,
                  backgroundColor: isActive
                    ? COLORS.gcashBlue
                    : isCompleted
                      ? COLORS.successBg
                      : COLORS.gcashBlueSoft,
                  color: isActive
                    ? "#FFFFFF"
                    : isCompleted
                      ? COLORS.success
                      : COLORS.gcashBlueDeep,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONTS.display,
                  fontSize: 17,
                  fontWeight: 800,
                  flexShrink: 0,
                }}
              >
                {isCompleted ? "✓" : chapter.number}
              </div>

              <div>
                <div
                  style={{
                    fontFamily: FONTS.display,
                    fontSize: 21,
                    fontWeight: 800,
                    color: isActive ? COLORS.inkPrimary : "#334155",
                    letterSpacing: "-0.015em",
                  }}
                >
                  {chapter.label}
                </div>
                <div
                  style={{
                    marginTop: 5,
                    fontFamily: FONTS.body,
                    fontSize: 16,
                    fontWeight: 500,
                    color: isActive ? "#1E293B" : COLORS.inkSecondary,
                    lineHeight: 1.4,
                  }}
                >
                  {chapter.sublabel}
                </div>
              </div>
            </div>
          );
        })}

        {/* HCI Design Goals Reminder Card */}
        <div
          style={{
            marginTop: 10,
            borderRadius: 20,
            padding: "18px 22px",
            backgroundColor: "rgba(11, 70, 198, 0.08)",
            border: `1.5px solid ${COLORS.gcashBlueBorder}`,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.body,
              fontSize: 13.5,
              fontWeight: 800,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: COLORS.gcashBlueDeep,
            }}
          >
            HCI Accessibility Goals
          </div>
          <div
            style={{
              marginTop: 8,
              fontFamily: FONTS.body,
              fontSize: 16,
              fontWeight: 600,
              color: "#1E293B",
              lineHeight: 1.48,
            }}
          >
            High contrast · Expanded touch targets · Color-redundant status cues
            · Direct live agent support
          </div>
        </div>
      </div>

      {/* CENTER STAGE: Edge-to-Edge Smartphone Frame + Smooth Camera Zoom/Pan */}
      <div
        style={{
          position: "absolute",
          top: 98,
          bottom: 14,
          left: 520,
          right: 540,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          zIndex: 10,
        }}
      >
        <div
          style={{
            opacity: phoneEntrance,
            scale: `${interpolate(phoneEntrance, [0, 1], [0.92, 1]) * zoom}`,
            translate: `${panX}px ${interpolate(phoneEntrance, [0, 1], [40, 0]) + panY}px`,
            transformOrigin: "center center",
          }}
        >
          {/*
            Updated public/demo.mp4 is 492x702 with inner light-mode app screen at
            x:[90..385] (296px), y:[16..699] (683px). Scaling 1.1689x into a 346x798
            screen viewport fills our studio bezel edge-to-edge cleanly.
          */}
          <PhoneMockup
            screenWidth={346}
            screenHeight={798}
            highlight={activeBeat?.highlight}
            highlightVisibility={highlightVisibility}
          >
            <Video
              src={staticFile("demo.mp4")}
              muted
              style={{
                position: "absolute",
                width: 575,
                height: 821,
                left: -105,
                top: -19,
              }}
            />
          </PhoneMockup>
        </div>
      </div>

      {/* RIGHT COLUMN: High-Readability Informative Feature Callout Card */}
      <div
        style={{
          position: "absolute",
          right: 56,
          top: 196,
          width: 472,
          zIndex: 15,
        }}
      >
        {activeBeat && calloutExitFade > 0.01 && (
          <div
            style={{
              backgroundColor: COLORS.bgWhite,
              borderRadius: 28,
              border: `2px solid ${calloutAccent.border}`,
              padding: "32px 34px 30px",
              boxShadow: SHADOWS.cardStrong,
              opacity: calloutSpring * calloutExitFade,
              translate: `0px ${interpolate(calloutSpring, [0, 1], [28, 0])}px`,
              scale: `${interpolate(calloutSpring, [0, 1], [0.94, 1])}`,
            }}
          >
            {/* Top Row: Category Pill + Step Counter */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 10,
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 9,
                  padding: "8px 15px",
                  borderRadius: 99,
                  backgroundColor: calloutAccent.bg,
                  border: `1.5px solid ${calloutAccent.border}`,
                  fontFamily: FONTS.body,
                  fontSize: 13.5,
                  fontWeight: 800,
                  letterSpacing: "0.06em",
                  color: calloutAccent.text,
                }}
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    backgroundColor: calloutAccent.dot,
                  }}
                />
                {activeBeat.badgeTag}
              </div>

              <span
                style={{
                  fontFamily: FONTS.body,
                  fontSize: 13.5,
                  fontWeight: 800,
                  color: COLORS.inkMuted,
                  letterSpacing: "0.06em",
                }}
              >
                {String(activeBeatIndex + 1).padStart(2, "0")} /{" "}
                {WALKTHROUGH_BEATS.length}
              </span>
            </div>

            {/* Large Readable Feature Title */}
            <h3
              style={{
                margin: "22px 0 14px",
                fontFamily: FONTS.display,
                fontSize: 36,
                fontWeight: 800,
                lineHeight: 1.16,
                letterSpacing: "-0.02em",
                color: COLORS.inkPrimary,
              }}
            >
              {activeBeat.title}
            </h3>

            {/* Large High-Contrast Body Explanation */}
            <p
              style={{
                margin: 0,
                fontFamily: FONTS.body,
                fontSize: 22,
                fontWeight: 500,
                lineHeight: 1.54,
                color: "#1E293B",
              }}
            >
              {activeBeat.description}
            </p>

            {/* Bottom Metric / Impact Pill */}
            <div
              style={{
                marginTop: 26,
                paddingTop: 20,
                borderTop: `1.5px solid ${COLORS.borderSubtle}`,
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              <CheckCircleIcon size={26} color={calloutAccent.dot} />
              <span
                style={{
                  fontFamily: FONTS.body,
                  fontSize: 18,
                  fontWeight: 700,
                  color: COLORS.inkPrimary,
                }}
              >
                {activeBeat.metricPill}
              </span>
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

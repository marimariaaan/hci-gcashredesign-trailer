import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../config/theme";

type StudioBackgroundProps = {
  readonly variant?: "light" | "blue" | "slate";
};

export const StudioBackground: React.FC<StudioBackgroundProps> = ({
  variant = "light",
}) => {
  const frame = useCurrentFrame();
  const driftX = interpolate(Math.sin(frame / 90), [-1, 1], [-24, 24]);
  const driftY = interpolate(Math.cos(frame / 110), [-1, 1], [-18, 18]);

  if (variant === "blue") {
    return (
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(135deg, #072A7E 0%, #0B46C6 48%, #007DFE 100%)",
          overflow: "hidden",
        }}
      >
        {/* Subtle white architectural grid */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
        {/* Soft glowing orbs */}
        <div
          style={{
            position: "absolute",
            width: 820,
            height: 820,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(56,189,248,0.34) 0%, rgba(56,189,248,0) 70%)",
            top: -220,
            right: -140,
            translate: `${driftX}px ${driftY}px`,
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 720,
            height: 720,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0) 70%)",
            bottom: -260,
            left: -160,
            translate: `${-driftX}px ${-driftY}px`,
          }}
        />
      </AbsoluteFill>
    );
  }

  const isSlate = variant === "slate";

  return (
    <AbsoluteFill
      style={{
        background: isSlate
          ? "linear-gradient(160deg, #F1F6FF 0%, #E7F0FF 50%, #F7FAFF 100%)"
          : `linear-gradient(160deg, #FFFFFF 0%, ${COLORS.bgLight} 55%, #EAF2FF 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Crisp subtle studio grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(11, 70, 198, 0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(11, 70, 198, 0.045) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      {/* Radial blue spotlight behind center/top */}
      <div
        style={{
          position: "absolute",
          width: 1100,
          height: 1100,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,125,254,0.12) 0%, rgba(0,125,254,0.03) 45%, rgba(0,125,254,0) 70%)",
          top: -320,
          left: "50%",
          marginLeft: -550,
          translate: `${driftX}px ${driftY}px`,
        }}
      />
      {/* Secondary soft cyan glow bottom right */}
      <div
        style={{
          position: "absolute",
          width: 760,
          height: 760,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(56,189,248,0.13) 0%, rgba(56,189,248,0) 70%)",
          bottom: -240,
          right: -120,
          translate: `${-driftX}px ${driftY}px`,
        }}
      />
    </AbsoluteFill>
  );
};

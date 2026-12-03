import React from "react";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import {
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Scene1HookPainPoints } from "./scenes/Scene1HookPainPoints";
import { Scene2SolutionReveal } from "./scenes/Scene2SolutionReveal";
import { Scene3AppWalkthrough } from "./scenes/Scene3AppWalkthrough";
import { Scene4ClosingSummary } from "./scenes/Scene4ClosingSummary";
import {
  SCENE1_DURATION,
  SCENE2_DURATION,
  SCENE3_DURATION,
  SCENE4_DURATION,
  TOTAL_DURATION_FRAMES,
  TRANSITION_FRAMES,
} from "./config/timeline";

/** Upbeat commercial background music bed with dynamic swell on reveals & outro */
const AmbientMusicBed: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scene2Start = SCENE1_DURATION - TRANSITION_FRAMES;
  const scene3Start = scene2Start + SCENE2_DURATION - TRANSITION_FRAMES;
  const scene4Start = scene3Start + SCENE3_DURATION - TRANSITION_FRAMES;

  return (
    <Audio
      src={staticFile("sfx/ambient-bed.mp3")}
      loop
      volume={interpolate(
        frame,
        [
          0,
          1.2 * fps,
          scene2Start - 0.5 * fps,
          scene2Start + 0.5 * fps,
          scene3Start,
          scene4Start - 0.5 * fps,
          scene4Start + 0.5 * fps,
          TOTAL_DURATION_FRAMES - 1.8 * fps,
          TOTAL_DURATION_FRAMES - 1,
        ],
        [0, 0.2, 0.2, 0.25, 0.19, 0.19, 0.28, 0.28, 0],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        },
      )}
    />
  );
};

export const GCashTrailer: React.FC = () => {
  const scene2Start = SCENE1_DURATION - TRANSITION_FRAMES;
  const scene3Start = scene2Start + SCENE2_DURATION - TRANSITION_FRAMES;
  const scene4Start = scene3Start + SCENE3_DURATION - TRANSITION_FRAMES;

  return (
    <>
      {/* Upbeat 114 BPM commercial background audio underneath voiceover & SFX */}
      <AmbientMusicBed />

      {/* Punchy transition whooshes & whips at scene cuts */}
      <Audio
        src={staticFile("sfx/whip.wav")}
        from={scene2Start - 4}
        volume={0.34}
      />
      <Audio
        src={staticFile("sfx/whoosh.wav")}
        from={scene3Start - 4}
        volume={0.38}
      />
      <Audio
        src={staticFile("sfx/whoosh.wav")}
        from={scene4Start - 4}
        volume={0.34}
      />

      <TransitionSeries>
        {/* Scene 1: Hook & Real GCash Pain Points (0s - 35.5s) */}
        <TransitionSeries.Sequence
          name="Scene 1 — Hook & Real GCash Pain Points"
          durationInFrames={SCENE1_DURATION}
        >
          <Scene1HookPainPoints />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* Scene 2: Solution Reveal (35.5s - 50.7s) */}
        <TransitionSeries.Sequence
          name="Scene 2 — Solution Reveal"
          durationInFrames={SCENE2_DURATION}
        >
          <Scene2SolutionReveal />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* Scene 3: Redesigned App Walkthrough (Full 190.2s public/demo.mp4) */}
        <TransitionSeries.Sequence
          name="Scene 3 — Redesigned App Walkthrough"
          durationInFrames={SCENE3_DURATION}
        >
          <Scene3AppWalkthrough />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* Scene 4: Closing Summary (Final 10s) */}
        <TransitionSeries.Sequence
          name="Scene 4 — Closing Summary"
          durationInFrames={SCENE4_DURATION}
        >
          <Scene4ClosingSummary />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </>
  );
};

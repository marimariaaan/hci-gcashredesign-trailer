import React from "react";
import { Composition, Folder } from "remotion";
import { GCashTrailer } from "./GCashTrailer";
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
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from "./config/timeline";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Main Full Product Trailer Composition (1920x1080 @ 30fps) */}
      <Composition
        id="GCashRedesignTrailer"
        component={GCashTrailer}
        durationInFrames={TOTAL_DURATION_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      {/* Individual Scenes for quick isolated previewing and tweaking in Remotion Studio */}
      <Folder name="Scenes">
        <Composition
          id="Scene1-HookPainPoints"
          component={Scene1HookPainPoints}
          durationInFrames={SCENE1_DURATION}
          fps={VIDEO_FPS}
          width={VIDEO_WIDTH}
          height={VIDEO_HEIGHT}
        />
        <Composition
          id="Scene2-SolutionReveal"
          component={Scene2SolutionReveal}
          durationInFrames={SCENE2_DURATION}
          fps={VIDEO_FPS}
          width={VIDEO_WIDTH}
          height={VIDEO_HEIGHT}
        />
        <Composition
          id="Scene3-AppWalkthrough"
          component={Scene3AppWalkthrough}
          durationInFrames={SCENE3_DURATION}
          fps={VIDEO_FPS}
          width={VIDEO_WIDTH}
          height={VIDEO_HEIGHT}
        />
        <Composition
          id="Scene4-ClosingSummary"
          component={Scene4ClosingSummary}
          durationInFrames={SCENE4_DURATION}
          fps={VIDEO_FPS}
          width={VIDEO_WIDTH}
          height={VIDEO_HEIGHT}
        />
      </Folder>
    </>
  );
};

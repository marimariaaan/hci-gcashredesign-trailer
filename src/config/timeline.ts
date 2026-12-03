/**
 * Centralized timing configuration for the GCash Redesign informative product trailer.
 * Calibrated to:
 * - Updated public/demo.mp4 (492x702, 30fps, 190.20s / 5705 frames)
 * - Exact measured voiceover clip durations in public/vo/ so narration never overlaps
 *   and every informative card has comfortable reading time.
 */
export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1920;
export const VIDEO_HEIGHT = 1080;

// Measured from updated public/demo.mp4 via ffprobe (5705 video frames @ 30fps, 190.199966s)
export const DEMO_VIDEO_WIDTH = 492;
export const DEMO_VIDEO_HEIGHT = 702;
export const DEMO_VIDEO_DURATION_SEC = 190.2;
export const DEMO_VIDEO_FRAMES = 5705;

// Smooth TransitionSeries overlap between scenes (0.5s)
export const TRANSITION_FRAMES = 15;

// Scene durations aligned to readable pacing + measured voiceover durations:
// - Scene 1: 35.5s visible (Phase A hook 0-13.4s, Phase B 3 real GCash problem cards 13.4-35.5s)
// - Scene 2: 15.2s visible (Solution Reveal + 3 UX pillars with full narration)
// - Scene 3: 190.17s (plays all 5705 frames of updated public/demo.mp4 cleanly)
// - Scene 4: 10.0s visible (Closing summary + Group 9 credits + outro narration)
export const SCENE1_DURATION = Math.round(35.5 * VIDEO_FPS) + TRANSITION_FRAMES; // 1080f
export const SCENE2_DURATION = Math.round(15.2 * VIDEO_FPS) + TRANSITION_FRAMES; // 471f
export const SCENE3_DURATION = DEMO_VIDEO_FRAMES; // 5705f
export const SCENE4_DURATION = Math.round(10.0 * VIDEO_FPS) + TRANSITION_FRAMES; // 315f

// Total composition frames = sum of sequences minus 3 transition overlaps = 7526 frames (~250.87s)
export const TOTAL_DURATION_FRAMES =
  SCENE1_DURATION +
  SCENE2_DURATION +
  SCENE3_DURATION +
  SCENE4_DURATION -
  TRANSITION_FRAMES * 3;

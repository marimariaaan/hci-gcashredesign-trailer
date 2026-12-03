# GCash Redesign — Product Trailer (HCI Proposal)

A SaaS-style product demo trailer (`1920×1080`, `30 fps`) built with [Remotion](https://www.remotion.dev/) for **Group 9's Human and Computer Interaction (HCI) Proposal** (`Bagay · Cruz · Duron · Galera · Velasquez`).

## Structure

- **Scene 1 — Hook & Real GCash Pain Points** ([Scene1HookPainPoints.tsx](src/scenes/Scene1HookPainPoints.tsx)): Relatable everyday & senior user hook followed by three usability pain point cards using real GCash app screenshots.
- **Scene 2 — Solution Reveal** ([Scene2SolutionReveal.tsx](src/scenes/Scene2SolutionReveal.tsx)): Introduces **GCash Redesign · HCI Proposal** and the three core UX pillars.
- **Scene 3 — Redesigned App Walkthrough** ([Scene3AppWalkthrough.tsx](src/scenes/Scene3AppWalkthrough.tsx)): Full `public/demo.mp4` prototype walkthrough inside an edge-to-edge studio smartphone frame with eased camera zooms, animated highlight boxes, chapter rail, and contextual feature callouts.
- **Scene 4 — Closing Summary** ([Scene4ClosingSummary.tsx](src/scenes/Scene4ClosingSummary.tsx)): Wrap-up card summarizing the four key UX improvements and Group 9 credits.

## Key Configuration Files

- [src/config/timeline.ts](src/config/timeline.ts) — FPS, dimensions, scene durations, transition overlap, and total frame count.
- [src/config/walkthroughHighlights.ts](src/config/walkthroughHighlights.ts) — Walkthrough timestamps, camera zoom/pan focus, highlight box percentages, callout copy, voiceover cues, and UI SFX.
- [src/config/theme.ts](src/config/theme.ts) — GCash-inspired blue/white palette, Google Fonts (`Plus Jakarta Sans` & `Inter`), and elevation tokens.

## Commands

**Install dependencies**

```bash
npm install
```

**Preview in Remotion Studio**

```bash
npm run dev
```

**Lint & type-check**

```bash
npm run lint
```

**Format source files**

```bash
npm run format
```

**Render final MP4**

```bash
npx remotion render GCashRedesignTrailer out/gcash-trailer.mp4 --codec=h264 --crf=19
```

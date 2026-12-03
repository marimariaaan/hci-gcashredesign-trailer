export type HighlightBox = {
  /** Percentage (0-100) from left edge of phone screen */
  readonly left: number;
  /** Percentage (0-100) from top edge of phone screen */
  readonly top: number;
  /** Percentage (0-100) of phone screen width */
  readonly width: number;
  /** Percentage (0-100) of phone screen height */
  readonly height: number;
  /** Accent color for highlight border & glow */
  readonly accent?: "blue" | "green" | "amber";
};

export type WalkthroughChapterId = "home" | "customize" | "send" | "support";

export type WalkthroughBeat = {
  readonly id: string;
  /** Start time in seconds relative to updated public/demo.mp4 (0..190.2s) */
  readonly startSec: number;
  /** End time in seconds relative to updated public/demo.mp4 */
  readonly endSec: number;
  readonly chapter: WalkthroughChapterId;
  readonly badgeTag: string;
  readonly title: string;
  readonly description: string;
  readonly metricPill: string;
  /** Camera zoom factor on the smartphone frame (1.0 = full phone, up to ~1.14) */
  readonly zoom: number;
  /** Horizontal pan offset in px applied while zoomed */
  readonly panX: number;
  /** Vertical pan offset in px applied while zoomed */
  readonly panY: number;
  /** Optional rounded highlight box inside the edge-to-edge 346x798 screen */
  readonly highlight?: HighlightBox;
  /** Optional voiceover file in public/vo/ synced to this beat */
  readonly voiceoverFile?: string;
  /** Start second for voiceover relative to Scene 3 start */
  readonly voiceoverStartSec?: number;
  /** Optional subtle UI sound effect played when this beat enters */
  readonly sfx?: "switch" | "ding" | "click" | "notify";
};

export const WALKTHROUGH_CHAPTERS: readonly {
  readonly id: WalkthroughChapterId;
  readonly number: string;
  readonly label: string;
  readonly sublabel: string;
}[] = [
  {
    id: "home",
    number: "01",
    label: "Accessible Entry & Home",
    sublabel: "Clutter-free hierarchy & isolated ads",
  },
  {
    id: "customize",
    number: "02",
    label: "Customizable Shortcuts",
    sublabel: "Pin only the actions you need daily",
  },
  {
    id: "send",
    number: "03",
    label: "Safe Express Send",
    sublabel: "Clear breakdown & color-redundant receipt",
  },
  {
    id: "support",
    number: "04",
    label: "Live Agent Fallback",
    sublabel: "Escape AI loops & call human support",
  },
];

/**
 * Frame-verified beats synced to updated light-mode public/demo.mp4 (190.2s / 5705f)
 * and paired with non-overlapping voiceover clips in public/vo/.
 */
export const WALKTHROUGH_BEATS: readonly WalkthroughBeat[] = [
  {
    id: "mpin-lock",
    startSec: 0.2,
    endSec: 5.8,
    chapter: "home",
    badgeTag: "EXPANDED TOUCH TARGETS",
    title: "High-Contrast MPIN Keypad",
    description:
      "Oversized, well-spaced numeric buttons and bold typography prevent accidental mis-taps for seniors and low-vision users.",
    metricPill: "Senior-Friendly Touch Targets",
    zoom: 1.08,
    panX: 0,
    panY: -8,
    highlight: {
      left: 5,
      top: 40,
      width: 90,
      height: 39,
      accent: "blue",
    },
    voiceoverFile: "vo/vo_04_mpin.mp3",
    voiceoverStartSec: 0.1,
    sfx: "click",
  },
  {
    id: "clean-home",
    startSec: 6.2,
    endSec: 13.0,
    chapter: "home",
    badgeTag: "SIMPLIFIED VISUAL HIERARCHY",
    title: "Calm, Focused Home Layout",
    description:
      "Available Balance and four spacious Quick Actions take center stage—replacing the chaotic 20-icon dashboard.",
    metricPill: "4 Core Actions Up Front",
    zoom: 1.1,
    panX: 0,
    panY: -5,
    highlight: {
      left: 4,
      top: 38,
      width: 92,
      height: 36,
      accent: "blue",
    },
    voiceoverFile: "vo/vo_05_home.mp3",
    voiceoverStartSec: 7.3,
    sfx: "switch",
  },
  {
    id: "isolated-ads",
    startSec: 13.3,
    endSec: 20.8,
    chapter: "home",
    badgeTag: "ZERO DECEPTIVE POP-UPS",
    title: "Isolated Ads & Promotions",
    description:
      "Partner offers live strictly in a clearly labeled Sponsored section below—never blocking money transfers or bills.",
    metricPill: "Ads Separated from Wallet",
    zoom: 1.12,
    panX: 0,
    panY: -50,
    highlight: {
      left: 4,
      top: 72,
      width: 92,
      height: 24,
      accent: "amber",
    },
    voiceoverFile: "vo/vo_06_ads.mp3",
    voiceoverStartSec: 14.3,
    sfx: "click",
  },
  {
    id: "other-services",
    startSec: 21.0,
    endSec: 28.8,
    chapter: "home",
    badgeTag: "PROGRESSIVE DISCLOSURE",
    title: "Organized Other Services",
    description:
      "Secondary tools like GSave, QR Pay, Cards, and Commute stay neatly tucked inside Other Actions until needed.",
    metricPill: "Decluttered Primary Screen",
    zoom: 1.1,
    panX: 0,
    panY: -25,
    highlight: {
      left: 4,
      top: 40,
      width: 92,
      height: 55,
      accent: "blue",
    },
    voiceoverFile: "vo/vo_07_other.mp3",
    voiceoverStartSec: 21.2,
    sfx: "switch",
  },
  {
    id: "customize-drawer",
    startSec: 29.2,
    endSec: 44.2,
    chapter: "customize",
    badgeTag: "CUSTOMIZABLE HOME LAYOUT",
    title: "Pin Only Essential Actions",
    description:
      "Users choose up to four daily shortcuts—or simplify all the way down to a single Send button for effortless senior use.",
    metricPill: "Tailored to Every User",
    zoom: 1.1,
    panX: 0,
    panY: -18,
    highlight: {
      left: 4,
      top: 23,
      width: 92,
      height: 73,
      accent: "blue",
    },
    voiceoverFile: "vo/vo_08_customize.mp3",
    voiceoverStartSec: 29.8,
    sfx: "switch",
  },
  {
    id: "minimal-home",
    startSec: 44.6,
    endSec: 51.4,
    chapter: "customize",
    badgeTag: "INSTANT PERSONALIZATION",
    title: "Your Layout, Zero Clutter",
    description:
      "The dashboard updates immediately with only pinned actions visible, dramatically lowering cognitive load.",
    metricPill: "Effortless Daily Navigation",
    zoom: 1.12,
    panX: 0,
    panY: 0,
    highlight: {
      left: 4,
      top: 38,
      width: 92,
      height: 29,
      accent: "green",
    },
    voiceoverFile: "vo/vo_09_minimal.mp3",
    voiceoverStartSec: 44.8,
    sfx: "ding",
  },
  {
    id: "express-send-flow",
    startSec: 51.8,
    endSec: 64.2,
    chapter: "send",
    badgeTag: "PRIMARY WORKFLOW",
    title: "Guided Express Send",
    description:
      "Clean input fields, clearly tagged Recent contacts, and quick amount presets guide transfers without guesswork.",
    metricPill: "Clear Information Structure",
    zoom: 1.1,
    panX: 0,
    panY: 12,
    highlight: {
      left: 4,
      top: 15,
      width: 92,
      height: 62,
      accent: "blue",
    },
    voiceoverFile: "vo/vo_10_send.mp3",
    voiceoverStartSec: 52.0,
    sfx: "click",
  },
  {
    id: "confirm-guardrail",
    startSec: 64.5,
    endSec: 72.4,
    chapter: "send",
    badgeTag: "TRANSPARENT CONFIRMATION",
    title: "Mistake-Proof Breakdown",
    description:
      "Itemized fees, masked recipient verification, and a required confirmation checkbox stop accidental transfers before sending.",
    metricPill: "Explicit Safety Guardrail",
    zoom: 1.12,
    panX: 0,
    panY: -12,
    highlight: {
      left: 4,
      top: 26,
      width: 92,
      height: 55,
      accent: "amber",
    },
    voiceoverFile: "vo/vo_11_confirm.mp3",
    voiceoverStartSec: 64.5,
    sfx: "switch",
  },
  {
    id: "color-redundant-receipt",
    startSec: 72.6,
    endSec: 79.2,
    chapter: "send",
    badgeTag: "COLOR-REDUNDANT FEEDBACK",
    title: "Unmistakable Status Receipt",
    description:
      "Combines bold green contrast, checkmark icons, and clear text badges so red-green color-blind users read status effortlessly.",
    metricPill: "Icon + Text + High Contrast",
    zoom: 1.12,
    panX: 0,
    panY: 36,
    highlight: {
      left: 4,
      top: 5,
      width: 92,
      height: 36,
      accent: "green",
    },
    voiceoverFile: "vo/vo_12_receipt.mp3",
    voiceoverStartSec: 72.7,
    sfx: "ding",
  },
  {
    id: "help-center-access",
    startSec: 79.6,
    endSec: 87.6,
    chapter: "support",
    badgeTag: "ALWAYS-REACHABLE HELP",
    title: "One-Tap Help Center",
    description:
      "A high-contrast Help button stays pinned to the top header so users never have to hunt through buried menus.",
    metricPill: "Direct Support Entry",
    zoom: 1.14,
    panX: -14,
    panY: 48,
    highlight: {
      left: 65,
      top: 6,
      width: 31,
      height: 8.5,
      accent: "blue",
    },
    voiceoverFile: "vo/vo_13_help.mp3",
    voiceoverStartSec: 81.6,
    sfx: "click",
  },
  {
    id: "transactions-history",
    startSec: 88.2,
    endSec: 99.2,
    chapter: "support",
    badgeTag: "TRANSPARENT RECORDS",
    title: "Clear Transaction History",
    description:
      "Every transfer displays full reference details and color-redundant Success badges—never relying on color alone.",
    metricPill: "Color-Blind Accessible Pills",
    zoom: 1.1,
    panX: 0,
    panY: -18,
    highlight: {
      left: 4,
      top: 23,
      width: 92,
      height: 67,
      accent: "green",
    },
    voiceoverFile: "vo/vo_14_transactions.mp3",
    voiceoverStartSec: 88.5,
    sfx: "switch",
  },
  {
    id: "support-tickets",
    startSec: 100.0,
    endSec: 111.2,
    chapter: "support",
    badgeTag: "TRANSPARENT TRACKING",
    title: "Readable Support Tickets",
    description:
      "Users track open and resolved inquiries with clear ticket IDs, assigned agent numbers, and plain-language updates.",
    metricPill: "Full Status Visibility",
    zoom: 1.12,
    panX: 0,
    panY: -45,
    highlight: {
      left: 4,
      top: 52,
      width: 92,
      height: 41,
      accent: "green",
    },
    voiceoverFile: "vo/vo_15_tickets.mp3",
    voiceoverStartSec: 100.3,
    sfx: "click",
  },
  {
    id: "service-advisories",
    startSec: 112.0,
    endSec: 123.2,
    chapter: "support",
    badgeTag: "TRANSPARENT SYSTEM STATUS",
    title: "Live Service Advisories",
    description:
      "Distinct checkmark and warning icons paired with Operational and Maintenance labels keep system status unmistakable.",
    metricPill: "Real-Time Service Clarity",
    zoom: 1.12,
    panX: 0,
    panY: -22,
    highlight: {
      left: 4,
      top: 25,
      width: 92,
      height: 67,
      accent: "amber",
    },
    voiceoverFile: "vo/vo_16_advisories.mp3",
    voiceoverStartSec: 112.4,
    sfx: "switch",
  },
  {
    id: "structured-faqs",
    startSec: 124.0,
    endSec: 136.5,
    chapter: "support",
    badgeTag: "SELF-SERVICE CLARITY",
    title: "Readable Help Center FAQs",
    description:
      "Plain-language answers to common transfer and cash-in questions are structured clearly for quick reading.",
    metricPill: "Clear Everyday Guidance",
    zoom: 1.1,
    panX: 0,
    panY: -20,
    highlight: {
      left: 4,
      top: 23,
      width: 92,
      height: 69,
      accent: "blue",
    },
    voiceoverFile: "vo/vo_17_faqs.mp3",
    voiceoverStartSec: 124.5,
    sfx: "click",
  },
  {
    id: "gigi-fallback",
    startSec: 143.0,
    endSec: 154.5,
    chapter: "support",
    badgeTag: "KEY REDESIGN · LIVE FALLBACK",
    title: "Escape the AI Chatbot Loop",
    description:
      "When Gigi cannot resolve an issue, a prominent amber fallback card immediately offers 'Talk to a Live Agent'—zero dead ends.",
    metricPill: "Instant Human Escalation",
    zoom: 1.14,
    panX: 0,
    panY: -25,
    highlight: {
      left: 4,
      top: 47,
      width: 92,
      height: 23,
      accent: "amber",
    },
    voiceoverFile: "vo/vo_18_gigi_fallback.mp3",
    voiceoverStartSec: 143.5,
    sfx: "ding",
  },
  {
    id: "live-agent-chat",
    startSec: 155.0,
    endSec: 165.2,
    chapter: "support",
    badgeTag: "HUMAN SPECIALIST SUPPORT",
    title: "Direct Live Agent Chat",
    description:
      "Connects straight to Agent #124 with Online status and your issue context already loaded—no repeating yourself.",
    metricPill: "Context-Aware Human Support",
    zoom: 1.12,
    panX: 0,
    panY: 36,
    highlight: {
      left: 4,
      top: 5,
      width: 92,
      height: 40,
      accent: "green",
    },
    voiceoverFile: "vo/vo_19_live_agent.mp3",
    voiceoverStartSec: 155.4,
    sfx: "notify",
  },
  {
    id: "priority-voice-call",
    startSec: 166.0,
    endSec: 190.2,
    chapter: "support",
    badgeTag: "PRIORITY VOICE ESCALATION",
    title: "In-App Priority Voice Call",
    description:
      "For grandmothers and older adults who prefer speaking to a person, one tap starts a clear voice call with accessible controls.",
    metricPill: "Accessible Voice Channel",
    zoom: 1.08,
    panX: 0,
    panY: -10,
    highlight: {
      left: 10,
      top: 20,
      width: 80,
      height: 72,
      accent: "green",
    },
    voiceoverFile: "vo/vo_20_voice_call.mp3",
    voiceoverStartSec: 166.8,
    sfx: "ding",
  },
];

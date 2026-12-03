export type TransitionKind =
  | "cut"
  | "slide-left"
  | "slide-up"
  | "diagonal-wipe"
  | "highlighter-wipe"
  | "zoom";

export type SfxKind = "pop" | "ding" | "whoosh" | "slam" | "scribble" | "paper_flip" | "tick";

export interface CaptionWord {
  text: string;
  atSec: number;
  highlight?: boolean;
}

export interface CaptionChunk {
  startSec: number;
  endSec: number;
  words: CaptionWord[];
}

export interface SfxCue {
  atSec: number;
  sfx: SfxKind;
  volume?: number;
}

export interface BaseScene {
  id: string;
  durationSec: number;
  transitionIn?: TransitionKind;
  captions: CaptionChunk[];
  sfx?: SfxCue[];
}

export type PumpItemKind =
  | "flowing-pump"
  | "dry-roaring-pump"
  | "priming-dipper"
  | "impeller-air"
  | "impeller-water"
  | "water-house";

export interface ShelfHookSceneData extends BaseScene {
  type: "shelf_hook";
  bannerText: string;
  bannerColor?: string;
  items: Array<{
    label: string;
    sublabel?: string;
    tagBadge: string;
    kind: PumpItemKind;
    accentColor: string;
    showQuestionMark?: boolean;
    appearAtSec: number;
  }>;
  panStepsSec: number[];
  warnBadgeAtSec?: number;
  warnBadgeText?: string;
}

export interface StampRevealSceneData extends BaseScene {
  type: "stamp_reveal";
  cardKind: PumpItemKind;
  cardLabel: string;
  accentColor: string;
  badgeTopText: string;
  badgeTopColor: string;
  badgeTopAtSec: number;
  stampText: string;
  stampColor?: string;
  stampAtSec: number;
}

export interface CompareBarsSceneData extends BaseScene {
  type: "compare_bars";
  headingText: string;
  topCard: {
    name: string;
    subtitle: string;
    price: string;
    priceColor?: string;
    metricLabel: string;
    metricValue: number;
    barColor: string;
    accentColor: string;
    kind: PumpItemKind;
    appearAtSec: number;
    barAtSec: number;
  };
  bottomCard: {
    name: string;
    subtitle: string;
    price: string;
    priceColor?: string;
    metricLabel: string;
    metricValue: number;
    barColor: string;
    accentColor: string;
    kind: PumpItemKind;
    appearAtSec: number;
    barAtSec: number;
  };
}

export interface PivotChipSceneData extends BaseScene {
  type: "pivot_chip";
  topOldBanner: string;
  outgoingLabel: string;
  outgoingSublabel: string;
  rejectAtSec: number;
  rejectStampText: string;
  newBannerText: string;
  newBannerAtSec: number;
  incomingLabel: string;
  incomingSublabel: string;
  incomingColor: string;
  pivotAtSec: number;
  perks: Array<{ text: string; color: string; atSec: number }>;
}

export interface CurtainTeaserSceneData extends BaseScene {
  type: "curtain_teaser";
  titleBadge: string;
  titleBadgeColor?: string;
  step1AtSec: number;
  step2AtSec: number;
  step3AtSec: number;
  claims: Array<{
    label: string;
    widthPct: number;
    color: string;
    atSec: number;
  }>;
}

export interface GrowthPayoffSceneData extends BaseScene {
  type: "growth_payoff";
  heading: string;
  leftBarLabel: string;
  leftTopLabel: string;
  rightBarLabel: string;
  rightTopLabel: string;
  surgeAtSec: number;
  coinLabel: string;
  coinAtSec: number;
  shieldLabel: string;
  shieldAtSec: number;
}

export interface OutroCtaSceneData extends BaseScene {
  type: "outro_cta";
  headline: string;
  ctaBadge: string;
  ctaAtSec: number;
  sublabel: string;
  sublabelAtSec: number;
  cardAccent: string;
  showHeartAtSec: number;
}

export type SceneData =
  | ShelfHookSceneData
  | StampRevealSceneData
  | CompareBarsSceneData
  | PivotChipSceneData
  | CurtainTeaserSceneData
  | GrowthPayoffSceneData
  | OutroCtaSceneData;

export interface ExplainerScriptData {
  title: string;
  voiceoverFile: string;
  bgmFile: string;
  bgmVolume: number;
  scenes: SceneData[];
}

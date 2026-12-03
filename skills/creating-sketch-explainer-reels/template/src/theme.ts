export const VIDEO_CONFIG = {
  width: 1080,
  height: 1920,
  fps: 30,
} as const;

export const COLORS = {
  paper: "#eee8dd",
  paperCard: "#faf6ee",
  gridLine: "rgba(150, 138, 118, 0.28)",
  ink: "#16161a",
  upcomingText: "#a9a49c",

  // Accent palette (solid flat ink fills)
  yellow: "#fbc50f",
  red: "#ef462b",
  redDark: "#c9311a",
  green: "#24993f",
  bannerGreen: "#9bd628",
  oliveGreen: "#6da003",
  orange: "#f7a015",
  purple: "#7651d6",
  blue: "#406bfb",
  skyLight: "#98b8ff",
  shelfWood: "#8c5828",
  shelfWoodDark: "#6a401a",
  gold: "#d8a454",

  // Architectural muted solid neutrals (never semi-transparent ghosting)
  stoneLight: "#e7decb",
  stoneMid: "#cfc3ab",
  stoneDark: "#9c9282",
  metalLight: "#c8c4bc",
  metalMid: "#949088",
  metalDark: "#5e5b56",
  rust: "#c65028",
  white: "#ffffff",
  darkCard: "#1c202a",
} as const;

export const FONTS = {
  caption: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
  sketch: "'Patrick Hand', 'Comic Sans MS', cursive, sans-serif",
} as const;

export const SAFE_ZONES = {
  captionTop: 300,
  stageTop: 480,
  stageBottom: 1420,
  shelfY: 1320,
} as const;

export const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

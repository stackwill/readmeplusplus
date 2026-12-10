export type RenderTheme = "light" | "dark";

/** GitHub's exact README page grounds. Slices paint nothing else, so the seam disappears. */
export const GITHUB_PAGE_BACKGROUNDS: Record<RenderTheme, string> = {
  light: "#ffffff",
  dark: "#0d1117",
} as const;

export interface RenderPalette {
  colorScheme: "light" | "dark";
  ground: string;
  ink: string;
  text: string;
  muted: string;
  line: string;
  lineStrong: string;
  subtle: string;
  /** Proof magenta: marks things that are rendered pixels. */
  proof: string;
  proofSoft: string;
  /** Native green: points at real, live Markdown. */
  live: string;
  liveSoft: string;
  /** Lava-lamp blob colours: amber, coral, sage, sky. Soft colour for blobs and accents. */
  blob: readonly [string, string, string, string];
  /** GitHub's own h2 rule colour. */
  rule: string;
  link: string;
  code: string;
  selection: string;
}

/** Colour tokens taken from GitHub's own Primer palette so slices sit inside the page. */
export const GITHUB_RENDER_THEMES: Record<RenderTheme, RenderPalette> = {
  light: {
    colorScheme: "light",
    ground: "#ffffff",
    ink: "#1f2328",
    text: "#1f2328",
    muted: "#59636e",
    line: "#d1d9e0",
    lineStrong: "#818b98",
    subtle: "#f6f8fa",
    proof: "#d4541c",
    proofSoft: "rgba(212, 84, 28, 0.1)",
    live: "#0969da",
    liveSoft: "rgba(9, 105, 218, 0.08)",
    blob: ["#f3c56c", "#f0a27f", "#b3c9a0", "#a9c8dd"],
    rule: "rgba(209, 217, 224, 0.7)",
    link: "#0969da",
    code: "#f6f8fa",
    selection: "rgba(9, 105, 218, 0.18)",
  },
  dark: {
    colorScheme: "dark",
    ground: "#0d1117",
    ink: "#f0f6fc",
    text: "#f0f6fc",
    muted: "#9198a1",
    line: "#3d444d",
    lineStrong: "#656c76",
    subtle: "#151b23",
    proof: "#ff7a3d",
    proofSoft: "rgba(255, 122, 61, 0.14)",
    live: "#4493f8",
    liveSoft: "rgba(68, 147, 248, 0.12)",
    blob: ["#f3c56c", "#f0a27f", "#b3c9a0", "#a9c8dd"],
    rule: "rgba(61, 68, 77, 0.7)",
    link: "#4493f8",
    code: "#151b23",
    selection: "rgba(68, 147, 248, 0.25)",
  },
};

export const RENDER_THEMES: readonly RenderTheme[] = ["light", "dark"] as const;

/** GitHub's README column: 838 px on desktop. Narrow slices serve phones and tablets. */
export const SLICE_WIDTHS = {
  wide: { width: 838, scale: 2 },
  // 2.5x: GitHub shows phone slices about 324 px wide, which a 3x phone draws with ~970 pixels.
  narrow: { width: 380, scale: 2.5 },
} as const;

export type SliceSize = keyof typeof SLICE_WIDTHS;

/** Below this viewport width GitHub's README column is 570 px or less, so narrow slices win. */
export const NARROW_MEDIA_MAX = 1011;

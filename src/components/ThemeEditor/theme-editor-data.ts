import { ensureContrast } from "../../utils/theme";
import "../Button/Button.css";
import "./ThemeEditor.css";

export type ThemeBase =
  | "dark"
  | "light"
  | "hueco-mundo"
  | "canto"
  | "canto-claro"
  | "dracula"
  | "glass"
  | "aurora"
  | "papel"
  | "papel-escuro";
export type ColorKey = "accent" | "accent-2" | "aqua" | "gold" | "bg" | "surface" | "text" | "on-accent";

/** Cores-base dos 10 temas (espelham tokens.css; um teste garante que não divergem). */
export const THEME_BASES: Record<ThemeBase, { label: string; colors: Record<ColorKey, string> }> = {
  dark: {
    label: "Grafite",
    colors: {
      accent: "#f3f4f6",
      "accent-2": "#c4b0ff",
      aqua: "#46f0c1",
      gold: "#ffc15e",
      bg: "#0f1013",
      surface: "#181a1f",
      text: "#f3f4f6",
      "on-accent": "#111318",
    },
  },
  light: {
    label: "Alvorada",
    colors: {
      accent: "#111318",
      "accent-2": "#6532d6",
      aqua: "#09685f",
      gold: "#8f5c12",
      bg: "#f3f4f7",
      surface: "#ffffff",
      text: "#111318",
      "on-accent": "#ffffff",
    },
  },
  "hueco-mundo": {
    label: "Hueco Mundo",
    colors: {
      accent: "#e68582",
      "accent-2": "#d6d0c4",
      aqua: "#86efac",
      gold: "#fcd34d",
      bg: "#050506",
      surface: "#0c0c0f",
      text: "#ede9e0",
      "on-accent": "#ffffff",
    },
  },
  canto: {
    label: "Canto",
    colors: {
      accent: "#62d286",
      "accent-2": "#38bdf8",
      aqua: "#2dd4bf",
      gold: "#fbbf24",
      bg: "#0a0f16",
      surface: "#111827",
      text: "#e2e8f0",
      "on-accent": "#071206",
    },
  },
  "canto-claro": {
    label: "Orvalho",
    colors: {
      accent: "#166534",
      "accent-2": "#0369a1",
      aqua: "#0f766e",
      gold: "#92400e",
      bg: "#f1f5f9",
      surface: "#ffffff",
      text: "#0f172a",
      "on-accent": "#ffffff",
    },
  },
  dracula: {
    label: "Drácula",
    colors: {
      accent: "#bd93f9",
      "accent-2": "#ff79c6",
      aqua: "#8be9fd",
      gold: "#ffb86c",
      bg: "#21222c",
      surface: "#282a36",
      text: "#f8f8f2",
      "on-accent": "#21222c",
    },
  },
  glass: {
    label: "Glass",
    colors: {
      accent: "#409cff",
      "accent-2": "#64d2ff",
      aqua: "#64d2ff",
      gold: "#ffd60a",
      bg: "#0b1019",
      surface: "#141c2b",
      text: "#f5f5f7",
      "on-accent": "#001026",
    },
  },
  aurora: {
    label: "Aurora",
    colors: {
      accent: "#ff9be4",
      "accent-2": "#8b7bff",
      aqua: "#5eead4",
      gold: "#fcd34d",
      bg: "#0b091c",
      surface: "#13102b",
      text: "#f1eefc",
      "on-accent": "#1a0614",
    },
  },
  papel: {
    label: "Papel",
    colors: {
      accent: "#b8502d",
      "accent-2": "#2f6b62",
      aqua: "#1f6f6a",
      gold: "#8a6418",
      bg: "#f5f4ed",
      surface: "#fbfaf6",
      text: "#1f1e1b",
      "on-accent": "#ffffff",
    },
  },
  "papel-escuro": {
    label: "Papel Escuro",
    colors: {
      accent: "#d97757",
      "accent-2": "#e0a96d",
      aqua: "#8fb8ae",
      gold: "#e0b56e",
      bg: "#181816",
      surface: "#22211e",
      text: "#edeae1",
      "on-accent": "#1c120d",
    },
  },
};

export const HEADING_FONTS = {
  bricolage: {
    label: "Bricolage Grotesque",
    stack: '"Bricolage Grotesque Variable", "Bricolage Grotesque", Inter, sans-serif',
  },
  inter: { label: "Inter", stack: '"Inter Variable", Inter, ui-sans-serif, sans-serif' },
  space: { label: "Space Grotesk", stack: '"Space Grotesk", Inter, sans-serif' },
  fraunces: { label: "Fraunces", stack: "Fraunces, Georgia, serif" },
} as const;
export type HeadingFont = keyof typeof HEADING_FONTS;

export interface ThemeEditorState {
  base: ThemeBase;
  colors: Record<ColorKey, string>;
  radius: number;
  font: HeadingFont;
}

/** Variáveis CSS do tema editado (cores, gradiente, anel de foco, raios e fonte de títulos). */
export function themeEditorVars({ colors: c, radius, font }: ThemeEditorState): Record<string, string> {
  const v: Record<string, string> = {};
  for (const [k, val] of Object.entries(c)) v[`--sn-color-${k}`] = val;
  return {
    ...v,
    "--sn-color-surface-2": `color-mix(in oklab, ${c.surface} 88%, ${c.text} 6%)`,
    "--sn-color-surface-hover": `color-mix(in oklab, ${c.surface} 82%, ${c.text} 10%)`,
    "--sn-color-border": `color-mix(in oklab, ${c.surface} 80%, ${c.text} 14%)`,
    "--sn-color-text-dim": `color-mix(in oklab, ${c.text} 72%, ${c.bg})`,
    "--sn-color-accent-solid": ensureContrast(c.accent, c["on-accent"]),
    "--sn-color-btn-primary-bg": ensureContrast(c.accent, c["on-accent"]),
    "--sn-color-btn-primary-fg": c["on-accent"],
    "--sn-color-btn-primary-border": ensureContrast(c.accent, c["on-accent"]),
    "--sn-color-btn-primary-press": `color-mix(in oklab, ${c.accent} 55%, ${c.bg})`,
    "--sn-color-btn-secondary-bg": `color-mix(in oklab, ${c.surface} 88%, ${c.text} 6%)`,
    "--sn-color-btn-secondary-fg": c.text,
    "--sn-color-btn-secondary-border": `color-mix(in oklab, ${c.surface} 80%, ${c.text} 14%)`,
    "--sn-color-btn-secondary-hover": `color-mix(in oklab, ${c.surface} 82%, ${c.text} 10%)`,
    "--sn-gradient": `linear-gradient(135deg, ${c.accent}, ${c["accent-2"]})`,
    "--sn-gradient-soft": `linear-gradient(135deg, color-mix(in oklab, ${c.accent} 16%, transparent), transparent)`,
    "--sn-ring": `0 0 0 2px ${c["accent-2"]}, 0 0 0 5px color-mix(in oklab, ${c["accent-2"]} 30%, transparent)`,
    "--sn-radius-sm": `${Math.round(radius * 0.57)}px`,
    "--sn-radius-control": `${Math.round(radius * 0.86)}px`,
    "--sn-radius": `${radius}px`,
    "--sn-radius-lg": `${Math.round(radius * 1.43)}px`,
    "--sn-font-display": HEADING_FONTS[font].stack,
  };
}

/** CSS pronto para colar, com o seletor do tema. */
export function themeEditorCss(state: ThemeEditorState, name = "meu-tema"): string {
  const lines = Object.entries(themeEditorVars(state))
    .map(([k, v]) => `  ${k}: ${v};`)
    .join("\n");
  return `/* Tema "${name}" gerado no editor do Sonido. Base: ${state.base} */\n:root[data-theme="${name}"],\n.sn-theme-${name} {\n${lines}\n}\n`;
}

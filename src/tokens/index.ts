/** Tokens em JS, espelhando tokens.css. Use em CSS-in-JS, gráficos ou testes. */
export const color = {
  bg: "var(--sn-color-bg)",
  surface: "var(--sn-color-surface)",
  surface2: "var(--sn-color-surface-2)",
  surfaceHover: "var(--sn-color-surface-hover)",
  border: "var(--sn-color-border)",
  /** Borda de controle (campo, checkbox, switch, radio): 3:1 sobre a superfície, WCAG 1.4.11. */
  borderControl: "var(--sn-color-border-control)",
  text: "var(--sn-color-text)",
  textDim: "var(--sn-color-text-dim)",
  textFaint: "var(--sn-color-text-faint)",
  accent: "var(--sn-color-accent)",
  /** Cor de ação sólida com 4.5:1 sobre `--sn-color-on-accent`: fundo de checkbox, switch, aba e botão pequeno. */
  accentSolid: "var(--sn-color-accent-solid)",
  accent2: "var(--sn-color-accent-2)",
  /** Fundo de selo sólido violeta, com 4.5:1 sobre `--sn-color-on-accent`. */
  accent2Solid: "var(--sn-color-accent-2-solid)",
  aqua: "var(--sn-color-aqua)",
  gold: "var(--sn-color-gold)",
  success: "var(--sn-color-success)",
  warning: "var(--sn-color-warning)",
  danger: "var(--sn-color-danger)",
  info: "var(--sn-color-info)",
} as const;

export const space = { 1: 4, "1-5": 6, 2: 8, "2-5": 10, 3: 12, 4: 16, 5: 24, 6: 40, 7: 64, 8: 96 } as const;
export const radius = { xs: 4, sm: 8, control: 10, md: 14, lg: 18, xl: 28, pill: 999 } as const;
export const duration = { fast: 140, base: 220, slow: 240, data: 800 } as const;
export const container = { sm: 640, md: 960, lg: 1200 } as const;
export const zIndex = {
  base: 0,
  raised: 10,
  sticky: 20,
  dropdown: 30,
  overlay: 40,
  modal: 50,
  popover: 60,
  toast: 70,
  tooltip: 80,
  top: 90,
} as const;
export const easing = {
  standard: "cubic-bezier(0.22, 1, 0.36, 1)",
  /** @deprecated Igual a `standard`: saídas também usam ease-out. */
  in: "cubic-bezier(0.22, 1, 0.36, 1)",
  spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
} as const;

/** Valores crus do tema escuro (padrão), úteis para docs e canvas. */
export const palette = {
  dark: {
    bg: "#0b0c10",
    surface: "#13141a",
    accent: "#ff3d6e",
    accent2: "#7f60ff",
    aqua: "#3fe3d3",
    gold: "#f5b73d",
    text: "#f1f2f8",
  },
  light: {
    bg: "#f3f3f8",
    surface: "#ffffff",
    accent: "#c81e45",
    accent2: "#5b3fd9",
    aqua: "#09685f",
    gold: "#8f5c12",
    text: "#14122b",
  },
} as const;

export type ColorToken = keyof typeof color;

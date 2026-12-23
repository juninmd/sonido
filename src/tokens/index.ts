/** Tokens em JS, espelhando tokens.css. Use em CSS-in-JS, gráficos ou testes. */
export const color = {
  bg: "var(--sn-color-bg)",
  surface: "var(--sn-color-surface)",
  surface2: "var(--sn-color-surface-2)",
  surfaceHover: "var(--sn-color-surface-hover)",
  border: "var(--sn-color-border)",
  /** Borda de controle (campo, checkbox, switch, radio): pelo menos 3,6:1 sobre o fundo do campo, WCAG 1.4.11 (piso normativo 3:1). */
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
export const radius = { xs: 4, sm: 8, control: 10, button: 10, md: 14, lg: 18, xl: 24, pill: 999 } as const;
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
  standard: "cubic-bezier(0.16, 1, 0.3, 1)",
  /** @deprecated Igual a `standard`: saídas também usam ease-out. */
  in: "cubic-bezier(0.22, 1, 0.36, 1)",
  spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
} as const;

/** Valores crus do tema escuro (padrão), úteis para docs e canvas. */
export const palette = {
  dark: {
    bg: "#0f1013",
    surface: "#181a1f",
    accent: "#c5f94e",
    accent2: "#c4b0ff",
    aqua: "#46f0c1",
    gold: "#ffc15e",
    text: "#f3f4f6",
  },
  light: {
    bg: "#f3f4f7",
    surface: "#ffffff",
    accent: "#111318",
    accent2: "#6532d6",
    aqua: "#09685f",
    gold: "#8f5c12",
    text: "#111318",
  },
} as const;

export type ColorToken = keyof typeof color;

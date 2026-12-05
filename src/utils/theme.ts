/**
 * Gerador de tema: uma cor de marca vira um tema completo do Sonido,
 * com contraste AA verificado (texto 4,5:1, texto sobre a cor de ação 4,5:1).
 */
type Rgb = [number, number, number];

export function hexToRgb(hex: string): Rgb {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? [...h].map((c) => c + c).join("") : h.slice(0, 6);
  const n = Number.parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function rgbToHex([r, g, b]: Rgb): string {
  return `#${[r, g, b]
    .map((v) =>
      Math.round(Math.min(255, Math.max(0, v)))
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;
}

function luminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Razão de contraste WCAG entre duas cores hex (1 a 21). */
export function contrastRatio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

function toHsl(hex: string): [number, number, number] {
  const [r, g, b] = hexToRgb(hex).map((v) => v / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  const h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, s, l];
}

function fromHsl(h: number, s: number, l: number): string {
  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1));
  return rgbToHex([f(0) * 255, f(8) * 255, f(4) * 255]);
}

/** Clareia (dir 1) ou escurece (dir -1) até atingir o contraste mínimo contra `bg`. */
export function ensureContrast(fg: string, bg: string, min = 4.5): string {
  const [h, s, l0] = toHsl(fg);
  // Vai para o lado (preto ou branco) que contrasta mais com o fundo, não para um limiar fixo de luminância.
  const dir = contrastRatio(bg, "#000000") >= contrastRatio(bg, "#ffffff") ? -1 : 1;
  let l = l0;
  let out = fg;
  while (contrastRatio(out, bg) < min && l >= 0 && l <= 1) {
    l += dir * 0.01;
    out = fromHsl(h, s, Math.min(1, Math.max(0, l)));
  }
  return out;
}

export interface ThemeOptions {
  /** Cor de marca (ação), em hex. */
  accent: string;
  /** Base clara ou escura. Padrão: escura. */
  mode?: "dark" | "light";
}

/** Gera as variáveis `--sn-*` completas de um tema a partir de uma cor. */
export function createTheme({ accent, mode = "dark" }: ThemeOptions): Record<string, string> {
  const [h, sat, lit] = toHsl(accent);
  const dark = mode === "dark";
  const bg = dark ? fromHsl(h, 0.14, 0.05) : fromHsl(h, 0.28, 0.97);
  const surface = dark ? fromHsl(h, 0.12, 0.09) : "#ffffff";
  const surface2 = dark ? fromHsl(h, 0.1, 0.13) : fromHsl(h, 0.22, 0.94);
  const surfaceHover = dark ? fromHsl(h, 0.1, 0.17) : fromHsl(h, 0.22, 0.9);
  const border = dark ? fromHsl(h, 0.09, 0.22) : fromHsl(h, 0.16, 0.84);
  const borderSoft = dark ? fromHsl(h, 0.08, 0.14) : fromHsl(h, 0.16, 0.91);
  const text = dark ? fromHsl(h, 0.2, 0.95) : fromHsl(h, 0.25, 0.1);
  const act = ensureContrast(accent, surface, 3);
  const onAccent = contrastRatio("#ffffff", act) >= 4.5 ? "#ffffff" : fromHsl(h, 0.4, 0.08);
  const actSolid = ensureContrast(act, onAccent, 4.5);
  const btnTop = actSolid;
  const btnBottom = ensureContrast(fromHsl(h, Math.min(1, sat + 0.05), Math.max(0.18, lit - 0.08)), onAccent, 4.5);
  const btnPress = fromHsl(h, Math.min(1, sat + 0.1), 0.18);
  const focus = ensureContrast(fromHsl((h + 40) % 360, 0.75, dark ? 0.68 : 0.46), surface, 4.5);
  const onDanger = dark ? "#1a0508" : "#ffffff";
  const danger = dark ? "#f87171" : "#b91c1c";
  const dangerPress = dark ? "#991b1b" : "#7f1d1d";
  const shadowRgb = dark ? "0 0 0" : `${hexToRgb(text).join(" ")}`;
  const [ar, ag, ab] = hexToRgb(actSolid);
  const [tr, tg, tb] = hexToRgb(text);
  const [sr, sg, sb] = hexToRgb(surface);

  return {
    "color-scheme": mode,
    "--sn-color-bg": bg,
    "--sn-color-surface": surface,
    "--sn-color-surface-2": surface2,
    "--sn-color-surface-hover": surfaceHover,
    "--sn-color-border": border,
    "--sn-color-border-soft": borderSoft,
    "--sn-color-text": text,
    "--sn-color-text-dim": ensureContrast(fromHsl(h, 0.08, dark ? 0.66 : 0.38), surface2),
    "--sn-color-text-faint": ensureContrast(fromHsl(h, 0.06, dark ? 0.6 : 0.44), surface2),
    "--sn-color-accent": act,
    "--sn-color-on-accent": onAccent,
    "--sn-color-on-danger": onDanger,
    "--sn-color-on-tint": dark ? "#14110a" : "#ffffff",
    "--sn-color-accent-solid": actSolid,
    "--sn-color-accent-2": focus,
    "--sn-color-accent-2-solid": ensureContrast(focus, onAccent, 4.5),
    "--sn-color-btn-primary-bg": `linear-gradient(180deg, ${btnTop}, ${btnBottom})`,
    "--sn-color-btn-primary-fg": onAccent,
    "--sn-color-btn-primary-border": fromHsl(h, Math.min(1, sat + 0.05), dark ? 0.62 : 0.32),
    "--sn-color-btn-primary-press": btnPress,
    "--sn-color-btn-secondary-bg": dark ? surface2 : surface,
    "--sn-color-btn-secondary-fg": text,
    "--sn-color-btn-secondary-border": border,
    "--sn-color-btn-secondary-hover": surfaceHover,
    "--sn-color-btn-ghost-fg": ensureContrast(fromHsl(h, 0.08, dark ? 0.68 : 0.38), bg),
    "--sn-color-btn-ghost-hover": surfaceHover,
    "--sn-color-btn-danger-bg": danger,
    "--sn-color-btn-danger-fg": onDanger,
    "--sn-color-btn-danger-press": dangerPress,
    "--sn-color-btn-shine": "rgb(255 255 255 / 0.28)",
    "--sn-gradient": `linear-gradient(135deg, ${actSolid}, ${focus})`,
    "--sn-gradient-soft": `linear-gradient(135deg, rgb(${ar} ${ag} ${ab} / 0.16), rgb(${ar} ${ag} ${ab} / 0.04))`,
    "--sn-amb-2": act,
    "--sn-glass": `rgb(${sr} ${sg} ${sb} / ${dark ? "0.62" : "0.72"})`,
    "--sn-glass-strong": `rgb(${sr} ${sg} ${sb} / 0.94)`,
    "--sn-glass-fill": dark
      ? "linear-gradient(160deg, rgb(255 255 255 / 0.07), rgb(255 255 255 / 0.02))"
      : "linear-gradient(160deg, rgb(255 255 255 / 0.92), rgb(255 255 255 / 0.75))",
    "--sn-glass-edge": `rgb(${tr} ${tg} ${tb} / 0.1)`,
    "--sn-specular": dark ? "rgb(255 255 255 / 0.1)" : "rgb(255 255 255 / 0.75)",
    "--sn-specular-strong": dark ? "rgb(255 255 255 / 0.18)" : "rgb(255 255 255 / 0.5)",
    "--sn-scroll-shadow": `rgb(${shadowRgb} / ${dark ? "0.35" : "0.14"})`,
    "--sn-scrim-soft": `rgb(${shadowRgb} / ${dark ? "0.14" : "0.06"})`,
    "--sn-scrim": `rgb(${shadowRgb} / ${dark ? "0.58" : "0.35"})`,
    "--sn-card-bg": surface,
    "--sn-card-border": border,
    "--sn-card-blur": "none",
    "--sn-card-inset": dark ? "inset 0 1px 0 rgb(255 255 255 / 0.08)" : "inset 0 1px 0 rgb(255 255 255 / 0.9)",
    "--sn-shadow-card": dark
      ? "0 8px 24px -8px rgb(0 0 0 / 0.55)"
      : `0 1px 2px rgb(${shadowRgb} / 0.05), 0 6px 20px -8px rgb(${shadowRgb} / 0.1)`,
    "--sn-shadow-pop": `0 20px 50px -12px rgb(${shadowRgb} / ${dark ? "0.65" : "0.25"})`,
    "--sn-shadow-lift": `0 10px 24px -10px rgb(${shadowRgb} / ${dark ? "0.45" : "0.18"})`,
    "--sn-shadow-glow": `0 10px 28px -10px rgb(${ar} ${ag} ${ab} / 0.3)`,
    "--sn-shadow-thumb": `0 1px 3px rgb(${shadowRgb} / ${dark ? "0.35" : "0.22"})`,
    "--sn-ring": `0 0 0 2px ${focus}, 0 0 0 5px ${focus}47`,
  };
}

/** Converte o resultado de `createTheme` em CSS pronto para colar. */
export function themeToCss(vars: Record<string, string>, selector = ':root[data-theme="minha-marca"]'): string {
  const body = Object.entries(vars)
    .map(([k, v]) => `  ${k}: ${v};`)
    .join("\n");
  return `${selector} {\n${body}\n}`;
}

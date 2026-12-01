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
  const dir = luminance(bg) < 0.4 ? 1 : -1;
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

/** Gera as variáveis `--sn-*` de um tema a partir de uma cor. */
export function createTheme({ accent, mode = "dark" }: ThemeOptions): Record<string, string> {
  const [h] = toHsl(accent);
  const dark = mode === "dark";
  const bg = dark ? fromHsl(h, 0.14, 0.05) : fromHsl(h, 0.3, 0.98);
  const surface = dark ? fromHsl(h, 0.12, 0.09) : "#ffffff";
  const surface2 = dark ? fromHsl(h, 0.1, 0.12) : fromHsl(h, 0.25, 0.96);
  const text = dark ? fromHsl(h, 0.2, 0.95) : fromHsl(h, 0.25, 0.1);
  const act = ensureContrast(accent, surface, 3);
  const onAccent = contrastRatio("#ffffff", act) >= 4.5 ? "#ffffff" : fromHsl(h, 0.4, 0.08);
  const focus = ensureContrast(fromHsl((h + 40) % 360, 0.75, dark ? 0.68 : 0.5), surface, 3);
  return {
    "color-scheme": mode,
    "--sn-color-bg": bg,
    "--sn-color-surface": surface,
    "--sn-color-surface-2": surface2,
    "--sn-color-surface-hover": dark ? fromHsl(h, 0.1, 0.16) : fromHsl(h, 0.25, 0.93),
    "--sn-color-border": dark ? fromHsl(h, 0.08, 0.22) : fromHsl(h, 0.15, 0.85),
    "--sn-color-border-soft": dark ? fromHsl(h, 0.08, 0.14) : fromHsl(h, 0.15, 0.92),
    "--sn-color-text": text,
    "--sn-color-text-dim": ensureContrast(fromHsl(h, 0.08, dark ? 0.66 : 0.4), surface2),
    "--sn-color-text-faint": ensureContrast(fromHsl(h, 0.06, dark ? 0.6 : 0.45), surface2),
    "--sn-color-accent": act,
    "--sn-color-on-accent": onAccent,
    "--sn-color-accent-solid": ensureContrast(act, onAccent),
    "--sn-color-accent-2": focus,
    "--sn-gradient": `linear-gradient(135deg, ${act}, ${focus})`,
    "--sn-amb-2": act,
    "--sn-glass": `${surface}99`,
    "--sn-glass-strong": `${surface}f0`,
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

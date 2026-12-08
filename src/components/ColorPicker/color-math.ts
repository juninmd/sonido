import { hexToRgb, rgbToHex } from "../../utils/theme";

export interface ColorPreset {
  value: string;
  label: string;
}

export type PresetInput = string | ColorPreset;

export interface Hsv {
  /** 0 a 359. */
  h: number;
  /** 0 a 100. */
  s: number;
  /** 0 a 100. */
  v: number;
  /** 0 a 100. */
  a: number;
}

export const FALLBACK: Hsv = { h: 217, s: 90, v: 100, a: 100 };
export const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

export function rgbToHsv(r255: number, g255: number, b255: number, a255 = 255): Hsv {
  const r = r255 / 255;
  const g = g255 / 255;
  const b = b255 / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  let h = 0;
  if (d > 0) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  // Sem arredondar: hex → HSV → hex precisa voltar ao valor exato.
  return {
    h: h % 360,
    s: max === 0 ? 0 : (d / max) * 100,
    v: max * 100,
    a: (a255 / 255) * 100,
  };
}

export function hsvToRgb({ h, s, v }: Hsv): [number, number, number] {
  const sn = s / 100;
  const vn = v / 100;
  const c = vn * sn;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = vn - c;
  const [r, g, b] =
    h < 60
      ? [c, x, 0]
      : h < 120
        ? [x, c, 0]
        : h < 180
          ? [0, c, x]
          : h < 240
            ? [0, x, c]
            : h < 300
              ? [x, 0, c]
              : [c, 0, x];
  return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)];
}

export function parseColor(raw: string): Hsv | null {
  const text = raw.trim().toLowerCase();
  const rgbFn = text.match(/^rgba?\(\s*(\d{1,3})[\s,]+(\d{1,3})[\s,]+(\d{1,3})(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/);
  if (rgbFn) {
    const alphaRaw = rgbFn[4];
    const a =
      alphaRaw === undefined
        ? 255
        : Math.round((alphaRaw.endsWith("%") ? Number.parseFloat(alphaRaw) / 100 : Number.parseFloat(alphaRaw)) * 255);
    return rgbToHsv(Number(rgbFn[1]), Number(rgbFn[2]), Number(rgbFn[3]), clamp(a, 0, 255));
  }
  if (/^#(?:[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/.test(text)) {
    const hex = text.slice(1);
    const short = hex.length <= 4;
    const [r, g, b] = hexToRgb(short ? `#${[...hex.slice(0, 3)].map((c) => c + c).join("")}` : text);
    let a = 255;
    if (hex.length === 4) a = Number.parseInt(hex[3] + hex[3], 16);
    if (hex.length === 8) a = Number.parseInt(hex.slice(6), 16);
    return rgbToHsv(r, g, b, a);
  }
  return null;
}

export function formatColor(hsv: Hsv, useAlpha: boolean): string {
  const base = rgbToHex(hsvToRgb(hsv));
  if (!useAlpha || hsv.a >= 100) return base;
  return `${base}${Math.round((hsv.a / 100) * 255)
    .toString(16)
    .padStart(2, "0")}`;
}

export function normalizePresets(presets: PresetInput[] | undefined): ColorPreset[] {
  return (presets ?? []).map((p) => (typeof p === "string" ? { value: p, label: p } : p));
}

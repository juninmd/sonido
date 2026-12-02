import { describe, expect, it } from "vitest";
import badgeCss from "../components/Badge/Badge.css?raw";
import buttonCss from "../components/Button/Button.css?raw";
import tokens from "../tokens/tokens.css?raw";

// Each theme block: `:root { … }` and `:root[data-theme="x"],\n.sn-theme-x { … }`.
function themes(): Map<string, Record<string, string>> {
  const out = new Map<string, Record<string, string>>();
  for (const [, selector, body] of tokens.matchAll(/^(:root(?:\[data-theme="[\w-]+"\])?)[^{]*\{([^}]*)\}/gm)) {
    const vars = out.get(selector) ?? {};
    for (const [, k, v] of body.matchAll(/--sn-color-([\w-]+):\s*(#[0-9a-f]{6}|var\(--sn-color-[\w-]+\))/gi))
      vars[k] = v;
    out.set(selector, vars);
  }
  return out;
}

function resolve(vars: Record<string, string>, root: Record<string, string>, key: string): string {
  const raw = vars[key] ?? root[key];
  const ref = raw?.match(/^var\(--sn-color-([\w-]+)\)$/)?.[1];
  return ref ? resolve(vars, root, ref) : raw;
}

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = Number.parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

describe("Badge solid violet", () => {
  it("paints the background with the solid token", () => {
    expect(badgeCss).toMatch(/\.sn-badge--solid\.sn-badge--violet\s*\{[^}]*var\(--sn-color-accent-2-solid\)/);
  });

  // WCAG 1.4.3: the badge text is small, so it needs 4.5:1 in every theme.
  const all = themes();
  const root = all.get(":root") ?? {};
  it.each([...all.keys()])("keeps 4.5:1 in %s", (theme) => {
    const vars = all.get(theme) ?? {};
    const bg = resolve(vars, root, "accent-2-solid");
    const fg = resolve(vars, root, "on-accent");
    expect(contrast(fg, bg), `${fg} on ${bg}`).toBeGreaterThanOrEqual(4.5);
  });
});

describe("Badge solid danger", () => {
  it("inks the text with on-danger", () => {
    expect(badgeCss).toMatch(/\.sn-badge--solid\.sn-badge--danger\s*\{[^}]*color:\s*var\(--sn-color-on-danger\)/);
  });

  // White on the light red of dark themes was 2.76:1 (nerd-watch agenda "Filme" badge).
  const all = themes();
  const root = all.get(":root") ?? {};
  it.each([...all.keys()])("keeps 4.5:1 in %s", (theme) => {
    const vars = all.get(theme) ?? {};
    const bg = resolve(vars, root, "danger");
    const fg = resolve(vars, root, "on-danger");
    expect(contrast(fg, bg), `${fg} on ${bg}`).toBeGreaterThanOrEqual(4.5);
  });
});

describe("Badge solid neutral", () => {
  it("inks the text with the theme background", () => {
    expect(badgeCss).toMatch(/\.sn-badge--solid\.sn-badge--neutral\s*\{[^}]*color:\s*var\(--sn-color-bg\)/);
  });

  // White on the light text-dim of dark themes was 2.36:1 (nerd-watch "abandonado" poster stamp).
  const all = themes();
  const root = all.get(":root") ?? {};
  it.each([...all.keys()])("keeps 4.5:1 in %s", (theme) => {
    const vars = all.get(theme) ?? {};
    const bg = resolve(vars, root, "text-dim");
    const fg = resolve(vars, root, "bg");
    expect(contrast(fg, bg), `${fg} on ${bg}`).toBeGreaterThanOrEqual(4.5);
  });
});

// color-mix(in oklab, a p%, b), as browsers compute it, back to sRGB hex.
const toLin = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toSrgb = (c: number) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);
function oklab(hex: string): number[] {
  const [r, g, b] = [1, 3, 5].map((i) => toLin(Number.parseInt(hex.slice(i, i + 2), 16) / 255));
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}
function mix(a: string, b: string, p: number): string {
  const [L, A, B] = oklab(a).map((v, i) => v * p + (oklab(b)[i] as number) * (1 - p)) as [number, number, number];
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3;
  const m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3;
  const s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
  const rgb = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
  return `#${rgb
    .map((c) =>
      Math.round(Math.min(1, Math.max(0, toSrgb(c))) * 255)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;
}

describe("Button link", () => {
  it("pulls the violet towards the text", () => {
    expect(buttonCss).toMatch(
      /\.sn-button--link\s*\{[^}]*color-mix\(in oklab, var\(--sn-color-accent-2\) 70%, var\(--sn-color-text\)\)/,
    );
  });

  // Pure accent-2 was 4.38:1 on the dark surface (nerd-watch agenda titles).
  const all = themes();
  const root = all.get(":root") ?? {};
  it.each([...all.keys()])("keeps 4.5:1 on bg and surface in %s", (theme) => {
    const vars = all.get(theme) ?? {};
    const fg = mix(resolve(vars, root, "accent-2"), resolve(vars, root, "text"), 0.7);
    for (const key of ["bg", "surface"]) {
      const bg = resolve(vars, root, key);
      expect(contrast(fg, bg), `${fg} on ${bg}`).toBeGreaterThanOrEqual(4.5);
    }
  });
});

describe("Badge solid info", () => {
  it("uses --sn-color-on-tint on solid info", () => {
    expect(badgeCss).toMatch(/\.sn-badge--solid:is\([^)]*\.sn-badge--info[^)]*\)\s*\{[^}]*var\(--sn-color-on-tint\)/);
  });

  const all = themes();
  const root = all.get(":root") ?? {};
  it.each([...all.keys()])("keeps 4.5:1 in %s", (theme) => {
    const vars = all.get(theme) ?? {};
    const bg = resolve(vars, root, "info");
    const fg = resolve(vars, root, "on-tint");
    expect(contrast(fg, bg), `${fg} on ${bg}`).toBeGreaterThanOrEqual(4.5);
  });
});

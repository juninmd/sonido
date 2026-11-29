import { describe, expect, it } from "vitest";
import badgeCss from "../components/Badge/Badge.css?raw";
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

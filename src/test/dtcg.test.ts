// biome-ignore-all lint/suspicious/noExplicitAny: valida JSON solto, sem tipo.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { buildDtcgStrict, dtcgColor, parseThemes } from "../../scripts/build-tokens.mjs";
import { oklchToHexCss } from "../../scripts/lib/oklch.mjs";

// Valida dist/tokens.dtcg.json contra as regras de valor do W3C DTCG Format Module 2025.10.
const css = oklchToHexCss(readFileSync(join(import.meta.dirname, "../tokens/tokens.css"), "utf8"));
const out = buildDtcgStrict(parseThemes(css)) as Record<string, Record<string, Record<string, Tok>>>;
type Tok = { $type: string; $value: unknown };

const isNum = (x: unknown) => typeof x === "number" && Number.isFinite(x);
const isColor = (c: any) =>
  c?.colorSpace === "srgb" && c.components.length === 3 && c.components.every((x: number) => x >= 0 && x <= 1);
const isDim = (d: any) => isNum(d?.value) && ["px", "rem"].includes(d.unit);
const isShadow = (s: any) =>
  isColor(s.color) && isDim(s.offsetX) && isDim(s.offsetY) && isDim(s.blur) && isDim(s.spread);
const VALID: Record<string, (v: any) => boolean> = {
  color: isColor,
  dimension: isDim,
  duration: (v) => isNum(v?.value) && ["ms", "s"].includes(v.unit),
  cubicBezier: (v) =>
    Array.isArray(v) && v.length === 4 && v.every(isNum) && v[0] >= 0 && v[0] <= 1 && v[2] >= 0 && v[2] <= 1,
  fontFamily: (v) => Array.isArray(v) && v.every((f) => typeof f === "string" && !f.includes("var(")),
  shadow: (v) => (Array.isArray(v) ? v.every(isShadow) : isShadow(v)),
  gradient: (v) => Array.isArray(v) && v.every((s) => isColor(s.color) && s.position >= 0 && s.position <= 1),
};

describe("tokens.dtcg.json (W3C DTCG 2025.10)", () => {
  it("converte cores hex e rgb com alfa", () => {
    expect(dtcgColor("#ff0000")).toEqual({ colorSpace: "srgb", components: [1, 0, 0], hex: "#ff0000" });
    expect(dtcgColor("rgb(0 0 0 / 0.5)")).toMatchObject({ components: [0, 0, 0], alpha: 0.5 });
  });

  for (const [theme, set] of Object.entries(out)) {
    it(`${theme}: todo token tem $type e $value válido, e todo alias aponta para um token`, () => {
      for (const [group, tokens] of Object.entries(set)) {
        if (group.startsWith("$")) continue;
        for (const [key, tok] of Object.entries(tokens)) {
          const where = `${theme}.${group}.${key}`;
          expect(VALID[tok.$type], where).toBeDefined();
          if (typeof tok.$value === "string") {
            const [g, k] = tok.$value.slice(1, -1).split(".");
            expect(set[g as string]?.[k as string], `${where} → ${tok.$value}`).toBeDefined();
          } else expect(VALID[tok.$type]?.(tok.$value), where).toBe(true);
        }
      }
    });
  }
});

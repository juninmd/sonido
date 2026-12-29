import { describe, expect, it } from "vitest";
import {
  THEME_BASES,
  type ThemeBase,
  type ThemeEditorState,
  themeEditorCss,
  themeEditorVars,
} from "../components/ThemeEditor/theme-editor-data";
import { contrastRatio, hexToRgb } from "../utils/theme";

const LIGHT_BASES: ThemeBase[] = ["light", "canto-claro", "papel"];
const DARK_BASES = (Object.keys(THEME_BASES) as ThemeBase[]).filter((b) => !LIGHT_BASES.includes(b));

function state(base: ThemeBase, patch: Partial<ThemeEditorState["colors"]> = {}): ThemeEditorState {
  return {
    base,
    colors: { ...THEME_BASES[base].colors, ...patch },
    radius: 14,
    font: "bricolage",
  };
}

const COMPLETE_KEYS = [
  "--sn-color-bg",
  "--sn-color-surface",
  "--sn-color-surface-2",
  "--sn-color-surface-hover",
  "--sn-color-border",
  "--sn-color-border-soft",
  "--sn-color-border-control",
  "--sn-color-text",
  "--sn-color-text-dim",
  "--sn-color-text-faint",
  "--sn-color-on-accent",
  "--sn-color-on-danger",
  "--sn-color-on-tint",
  "--sn-color-accent",
  "--sn-color-accent-2",
  "--sn-color-accent-2-solid",
  "--sn-color-accent-solid",
  "--sn-color-success",
  "--sn-color-warning",
  "--sn-color-danger",
  "--sn-color-info",
  "--sn-color-btn-primary-bg",
  "--sn-color-btn-primary-fg",
  "--sn-color-btn-primary-border",
  "--sn-color-btn-primary-press",
  "--sn-color-btn-secondary-bg",
  "--sn-color-btn-secondary-fg",
  "--sn-color-btn-secondary-border",
  "--sn-color-btn-secondary-hover",
  "--sn-color-btn-ghost-fg",
  "--sn-color-btn-ghost-hover",
  "--sn-color-btn-danger-bg",
  "--sn-color-btn-danger-fg",
  "--sn-color-btn-danger-press",
  "--sn-glass",
  "--sn-glass-strong",
  "--sn-glass-fill",
  "--sn-glass-edge",
  "--sn-specular",
  "--sn-specular-strong",
  "--sn-scroll-shadow",
  "--sn-scrim",
  "--sn-scrim-soft",
  "--sn-card-bg",
  "--sn-card-border",
  "--sn-card-blur",
  "--sn-card-inset",
  "--sn-shadow-card",
  "--sn-shadow-pop",
  "--sn-shadow-lift",
  "--sn-shadow-thumb",
  "--sn-ring",
  "--sn-amb-1",
  "--sn-amb-2",
  "--sn-sig-1",
  "--sn-sig-2",
  "--sn-sig-3",
];

describe("themeEditorVars: tema completo, sem herdar o base escuro", () => {
  it.each(Object.keys(THEME_BASES) as ThemeBase[])("emite todos os tokens do tema (%s)", (base) => {
    const vars = themeEditorVars(state(base));
    for (const key of COMPLETE_KEYS) {
      expect(vars[key], `${base} ${key}`).toBeTruthy();
    }
  });

  it.each(LIGHT_BASES)("base clara %s emite color-scheme light e superfícies claras", (base) => {
    const vars = themeEditorVars(state(base));
    expect(vars["color-scheme"]).toBe("light");
    expect(vars["--sn-shadow-card"]).not.toBe("0 8px 24px -8px rgb(0 0 0 / 0.55)");
    expect(vars["--sn-glass-fill"]).toContain("rgb(255 255 255 / 0.92)");
    expect(vars["--sn-card-bg"]).toBe(THEME_BASES[base].colors.surface);
    expect(vars["--sn-scrim-soft"]).toMatch(/rgb\(\d+ \d+ \d+ \/ 0\.06\)/);
    expect(themeEditorCss(state(base))).toContain("color-scheme: light;");
  });

  it.each(DARK_BASES)("base escura %s emite color-scheme dark", (base) => {
    const vars = themeEditorVars(state(base));
    expect(vars["color-scheme"]).toBe("dark");
    expect(vars["--sn-glass-fill"]).toContain("rgb(255 255 255 / 0.07)");
    expect(vars["--sn-shadow-card"]).toBe("0 8px 24px -8px rgb(0 0 0 / 0.55)");
    expect(themeEditorCss(state(base))).toContain("color-scheme: dark;");
  });

  it.each(Object.keys(THEME_BASES) as ThemeBase[])(
    "status e perigo passam AA sobre fundo e superfície (%s)",
    (base) => {
      const s = state(base);
      const vars = themeEditorVars(s);
      for (const key of ["success", "warning", "danger", "info"]) {
        const color = vars[`--sn-color-${key}`];
        expect(contrastRatio(color, s.colors.bg), `${base} ${key}/bg`).toBeGreaterThanOrEqual(4.5);
        expect(contrastRatio(color, s.colors.surface), `${base} ${key}/surface`).toBeGreaterThanOrEqual(4.5);
      }
      expect(contrastRatio(vars["--sn-color-btn-danger-fg"], vars["--sn-color-btn-danger-bg"])).toBeGreaterThanOrEqual(
        4.5,
      );
      expect(contrastRatio(vars["--sn-color-on-danger"], vars["--sn-color-danger"])).toBeGreaterThanOrEqual(4.5);
    },
  );

  it("infere o modo pelo fundo, não pela base escolhida", () => {
    const vars = themeEditorVars(state("light", { bg: "#0f1013", surface: "#181a1f", text: "#f3f4f6" }));
    expect(vars["color-scheme"]).toBe("dark");
    expect(vars["--sn-shadow-card"]).toBe("0 8px 24px -8px rgb(0 0 0 / 0.55)");
    const back = themeEditorVars(state("dark", { bg: "#f3f4f7", surface: "#ffffff", text: "#111318" }));
    expect(back["color-scheme"]).toBe("light");
  });

  it("vidro, cartões e sombras acompanham a superfície e o texto editados", () => {
    const vars = themeEditorVars(state("light", { surface: "#e2e8f0", text: "#0f172a", bg: "#f8fafc" }));
    const [sr, sg, sb] = hexToRgb("#e2e8f0");
    const [tr, tg, tb] = hexToRgb("#0f172a");
    expect(vars["--sn-glass"]).toBe(`rgb(${sr} ${sg} ${sb} / 0.72)`);
    expect(vars["--sn-card-bg"]).toBe("#e2e8f0");
    expect(vars["--sn-glass-edge"]).toBe(`rgb(${tr} ${tg} ${tb} / 0.1)`);
    expect(vars["--sn-shadow-pop"]).toContain(`rgb(${tr} ${tg} ${tb} / 0.25)`);
    expect(vars["--sn-shadow-card"]).not.toContain("0 0 0");
  });

  it("o CSS gerado não deixa tokens críticos sem valor", () => {
    const css = themeEditorCss(state("papel"));
    for (const key of COMPLETE_KEYS) expect(css, key).toContain(`${key}: `);
    expect(css).toMatch(/--sn-color-success: #[0-9a-f]{6};/i);
    expect(css).toContain("color-scheme: light;");
  });
});

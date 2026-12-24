import { describe, expect, it } from "vitest";
import baseCss from "../base.css?raw";
import accordionCss from "../components/Accordion/Accordion.css?raw";
import agendaRailCss from "../components/AgendaRail/AgendaRail.css?raw";
import batteryCss from "../components/BatteryMeter/BatteryMeter.css?raw";
import checkboxCss from "../components/Checkbox/Checkbox.css?raw";
import commandPaletteCss from "../components/CommandPalette/CommandPalette.css?raw";
import confirmCss from "../components/ConfirmButton/ConfirmButton.css?raw";
import fileUploadCss from "../components/FileUpload/FileUpload.css?raw";
import formCss from "../components/Form/Form.css?raw";
import inputGroupCss from "../components/InputGroup/InputGroup.css?raw";
import inputOtpCss from "../components/InputOTP/InputOTP.css?raw";
import omniSearchCss from "../components/OmniSearch/OmniSearch.css?raw";
import presenceOrbCss from "../components/PresenceOrb/PresenceOrb.css?raw";
import resizableCss from "../components/Resizable/Resizable.css?raw";
import sliderCss from "../components/Slider/Slider.css?raw";
import switchCss from "../components/Switch/Switch.css?raw";
import tableCss from "../components/Table/Table.css?raw";
import { SONIDO_THEMES } from "../components/ThemeSwitcher";
import toggleCss from "../components/Toggle/Toggle.css?raw";
import toggleCardCss from "../components/ToggleCard/ToggleCard.css?raw";
import tooltipCss from "../components/Tooltip/Tooltip.css?raw";
import { contrastRatio, createTheme } from "../utils/theme";
import css from "./helpers/tokens-hex";

const ALL_COMPONENT_CSS = import.meta.glob("../components/*/*.css", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

function themeBlock(id: string) {
  const start = css.indexOf(id === "dark" ? ":root,\n.sn-theme-dark {" : `:root[data-theme="${id}"]`);
  return css.slice(start, css.indexOf("}", start));
}
function token(id: string, name: string): string {
  const m = themeBlock(id).match(new RegExp(`--sn-color-${name}:\\s*(#[0-9a-fA-F]+)`));
  return m ? m[1].toLowerCase() : token("dark", name);
}
function rawVar(id: string, name: string): string {
  const m = themeBlock(id).match(new RegExp(`--sn-${name}:\\s*([^;]+);`));
  return m ? m[1].trim() : rawVar("dark", name);
}

describe("identidade visual", () => {
  it.each(SONIDO_THEMES.map((t) => [t.id, t] as const))("amostra do ThemeSwitcher segue os tokens: %s", (id, t) => {
    expect(t.swatch[0].toLowerCase()).toBe(token(id, "bg"));
    expect(t.swatch[2].toLowerCase()).toBe(token(id, "accent"));
  });

  it("todo tema define as sombras de elevação e os tokens completos de botão", () => {
    const btnKeys = [
      "color-btn-primary-bg",
      "color-btn-primary-fg",
      "color-btn-primary-border",
      "color-btn-primary-press",
      "color-btn-secondary-bg",
      "color-btn-secondary-fg",
      "color-btn-secondary-border",
      "color-btn-secondary-hover",
      "color-btn-ghost-fg",
      "color-btn-ghost-hover",
      "color-btn-danger-bg",
      "color-btn-danger-fg",
      "color-btn-danger-press",
    ];
    for (const t of SONIDO_THEMES) {
      const block = themeBlock(t.id);
      for (const k of btnKeys) {
        expect(block, `${t.id} --sn-${k}`).toContain(`--sn-${k}:`);
        expect(rawVar(t.id, k), `${t.id} --sn-${k} sem black fixo`).not.toMatch(/\bblack\b/i);
      }
      if (t.id === "dark") continue;
      for (const s of ["card", "pop", "lift", "thumb"])
        expect(block, `${t.id} --sn-shadow-${s}`).toContain(`--sn-shadow-${s}:`);
    }
  });

  it("os 10 temas dividem a mesma geometria e mudam só cor e superfície", () => {
    for (const t of SONIDO_THEMES) expect(rawVar(t.id, "radius-lg"), t.id).toBe("18px");
    expect(rawVar("glass", "radius-lg")).toBe("18px");
    expect(rawVar("glass", "card-blur")).toContain("blur(");
    expect(rawVar("canto-claro", "shadow-card")).not.toContain("20 18 43");
  });

  it.each(["dark", "light"] as const)("createTheme gera tema completo %s com contraste AA", (mode) => {
    const vars = createTheme({ accent: "#0ea5e9", mode });
    expect(vars["--sn-color-btn-primary-bg"]).toBe(vars["--sn-color-accent-solid"]);
    expect(vars["--sn-color-btn-primary-press"]).toMatch(/^#[0-9a-f]{6}$/i);
    expect(vars["--sn-shadow-card"]).toBeDefined();
    expect(contrastRatio(vars["--sn-color-text"], vars["--sn-color-bg"])).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(vars["--sn-color-btn-primary-fg"], vars["--sn-color-accent-solid"])).toBeGreaterThanOrEqual(
      4.5,
    );
  });

  it("tokens definem modos de densidade mantendo 44px em pointer coarse", () => {
    expect(css).toContain('[data-density="compact"]');
    expect(css).toContain('[data-density="spacious"]');
    expect(css).toMatch(
      /@media \(pointer: coarse\)\s*\{[^}]*\[data-density="compact"\][^}]*--sn-control-h:\s*var\(--sn-hit\)/,
    );
  });

  it("controles de formulário e paleta usam botões por tema e forced-colors", () => {
    for (const stylesheet of [switchCss, checkboxCss, sliderCss, commandPaletteCss]) {
      expect(stylesheet).toContain("var(--sn-color-btn-primary-bg)");
    }
    for (const stylesheet of [switchCss, checkboxCss, sliderCss, toggleCss, inputOtpCss, inputGroupCss, resizableCss]) {
      expect(stylesheet).toContain("@media (forced-colors: active)");
    }
    expect(tableCss).toContain("--sn-cell-py");
    expect(tableCss).toContain("--sn-cell-px");
  });

  it("componentes CSS evitam blur fixo, anel inset inválido e border-right físico", () => {
    for (const [file, sheet] of Object.entries(ALL_COMPONENT_CSS)) {
      expect(sheet, `${file} blur fixo`).not.toMatch(/backdrop-filter:\s*blur\(\d+px\)/);
      expect(sheet, `${file} var(--sn-ring) em inset`).not.toMatch(/inset\s+0\s+0\s+0\s+2px\s+var\(--sn-ring\)/);
      expect(sheet, `${file} var(--sn-ring) composto inválido`).not.toMatch(/0\s+0\s+0\s+2px\s+var\(--sn-ring\)/);
      expect(sheet, `${file} border-left/right-color`).not.toMatch(/\bborder-(?:left|right)-color\s*:/);
      expect(sheet, `${file} borda ad-hoc 50%`).not.toContain(
        "color-mix(in srgb, var(--sn-color-text) 50%, var(--sn-color-surface-2))",
      );
    }
    expect(sliderCss).toContain("inset-inline-start: var(--sn-pct-start)");
    expect(sliderCss).toContain("inset-inline-end: calc(100% - var(--sn-pct-end))");
    expect(sliderCss).toContain('[dir="rtl"] .sn-slider__input');
    expect(batteryCss).toContain("inset-inline-end: -4px");
    expect(tooltipCss).toContain('[dir="rtl"] .sn-tooltip__bubble');
    expect(tooltipCss).toContain("border: 1px solid transparent");
    expect(confirmCss).toMatch(/@media \(prefers-reduced-motion: no-preference\)[\s\S]*sn-confirm-in/);
    expect(agendaRailCss).toMatch(/@media \(prefers-reduced-motion: no-preference\)[\s\S]*stroke-dashoffset 1s/);
    expect(checkboxCss).toMatch(/@media \(prefers-reduced-motion: no-preference\)[\s\S]*60ms/);
    expect(toggleCardCss).toMatch(/@media \(prefers-reduced-motion: no-preference\)[\s\S]*0\.05s/);
    expect(presenceOrbCss).not.toMatch(/\b(70|90)ms\b/);
    expect(omniSearchCss).toContain("--sn-color-border-control");
    expect(formCss).toContain("--sn-color-border-control");
    expect(fileUploadCss).toContain("--sn-color-border-control");
    expect(accordionCss).toContain("outline-offset: -2px");
    expect(baseCss).toContain("::selection");
    expect(baseCss).toContain("caret-color: var(--sn-color-accent)");
    expect(baseCss).toContain("scroll-padding-top:");
  });
});

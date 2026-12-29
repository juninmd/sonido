import { GLOBALS_UPDATED, SET_GLOBALS } from "storybook/internal/core-events";
import { addons } from "storybook/manager-api";
import { create } from "storybook/theming";

const brand = {
  brandTitle: "Sonido",
  // A marca leva de volta ao site da documentação (o Storybook é publicado em /sonido/storybook/).
  brandUrl: "https://juninmd.github.io/sonido/",
  brandTarget: "_self",
  colorPrimary: "#4f46e5",
  colorSecondary: "#4f46e5",
  appBorderRadius: 12,
  inputBorderRadius: 10,
  fontBase: '"Inter", ui-sans-serif, system-ui, sans-serif',
  fontCode: '"JetBrains Mono", ui-monospace, monospace',
};

const dark = create({
  ...brand,
  base: "dark",
  colorPrimary: "#8aa8f7",
  colorSecondary: "#8aa8f7",
  appBg: "#0c0d10",
  appContentBg: "#15161a",
  appPreviewBg: "#0c0d10",
  appBorderColor: "#2c2d34",
  barBg: "#15161a",
  barTextColor: "#a6a8b2",
  barHoverColor: "#f1f2f8",
  barSelectedColor: "#8aa8f7",
  inputBg: "#1b1c21",
  inputBorder: "#2c2d34",
  inputTextColor: "#f1f2f8",
  textColor: "#f1f2f8",
  textMutedColor: "#a6a8b2",
});

const light = create({
  ...brand,
  base: "light",
  appBg: "#f3f4f7",
  appContentBg: "#ffffff",
  appPreviewBg: "#f3f4f7",
  appBorderColor: "#d9dce6",
  barBg: "#ffffff",
  barTextColor: "#535767",
  barHoverColor: "#111318",
  barSelectedColor: "#4f46e5",
  inputBg: "#ffffff",
  inputBorder: "#d9dce6",
  inputTextColor: "#111318",
  textColor: "#111318",
  textMutedColor: "#535767",
});

const LIGHT_THEMES = new Set(["light", "canto-claro", "papel"]);
const systemLight = () => window.matchMedia?.("(prefers-color-scheme: light)").matches ?? false;
const isLight = (theme: string) => (theme === "auto" ? systemLight() : LIGHT_THEMES.has(theme));

let activeTheme = "dark";
let activeLight = false;

function applyChrome(theme?: unknown) {
  const next = typeof theme === "string" && theme ? theme : "dark";
  const wantLight = isLight(next);
  if (next === activeTheme && wantLight === activeLight) return;
  activeTheme = next;
  activeLight = wantLight;
  addons.setConfig({ theme: wantLight ? light : dark });
}

addons.setConfig({
  theme: dark,
  sidebar: { showRoots: true },
});

// O chrome do Storybook acompanha o tema escolhido na toolbar, inclusive "auto".
if (typeof window !== "undefined") {
  window.matchMedia?.("(prefers-color-scheme: light)").addEventListener?.("change", () => {
    if (activeTheme === "auto") applyChrome("auto");
  });
  void addons.ready().then((channel) => {
    const onGlobals = (event: { globals?: Record<string, unknown> }) => applyChrome(event?.globals?.theme);
    channel.on(SET_GLOBALS, onGlobals);
    channel.on(GLOBALS_UPDATED, onGlobals);
  });
}

import { addons } from "storybook/manager-api";
import { create } from "storybook/theming";

addons.setConfig({
  theme: create({
    base: "dark",
    brandTitle: "Sonido",
    // A marca leva de volta ao site da documentação (o Storybook é publicado em /sonido/storybook/).
    brandUrl: "https://juninmd.github.io/sonido/",
    brandTarget: "_self",
    colorPrimary: "#8aa8f7",
    colorSecondary: "#8aa8f7",
    appBg: "#0c0d10",
    appContentBg: "#15161a",
    appPreviewBg: "#0c0d10",
    appBorderColor: "#2c2d34",
    appBorderRadius: 12,
    barBg: "#15161a",
    barTextColor: "#a6a8b2",
    barHoverColor: "#f1f2f8",
    barSelectedColor: "#8aa8f7",
    inputBg: "#1b1c21",
    inputBorder: "#2c2d34",
    inputTextColor: "#f1f2f8",
    inputBorderRadius: 10,
    textColor: "#f1f2f8",
    textMutedColor: "#a6a8b2",
    fontBase: '"Inter", ui-sans-serif, system-ui, sans-serif',
    fontCode: '"JetBrains Mono", ui-monospace, monospace',
  }),
  sidebar: { showRoots: true },
});

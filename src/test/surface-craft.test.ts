import { describe, expect, it } from "vitest";
import blocksCss from "../../blocks/blocks.css?raw";
import comboboxCss from "../components/Combobox/Combobox.css?raw";
import contextMenuCss from "../components/ContextMenu/ContextMenu.css?raw";
import drawerCss from "../components/Drawer/Drawer.css?raw";
import dropdownMenuCss from "../components/DropdownMenu/DropdownMenu.css?raw";
import hoverCardCss from "../components/HoverCard/HoverCard.css?raw";
import menuCss from "../components/Menu/Menu.css?raw";
import menubarCss from "../components/Menubar/Menubar.css?raw";
import navigationMenuCss from "../components/NavigationMenu/NavigationMenu.css?raw";
import popoverCss from "../components/Popover/Popover.css?raw";
import radialMenuCss from "../components/RadialMenu/RadialMenu.css?raw";
import speechBubbleCss from "../components/SpeechBubble/SpeechBubble.css?raw";
import thinkingCss from "../components/Thinking/Thinking.css?raw";
import toastCss from "../components/Toast/Toast.css?raw";
import weatherSkyCss from "../components/WeatherSky/WeatherSky.css?raw";

const FLOATING_SURFACES: [string, string][] = [
  ["Combobox", comboboxCss],
  ["ContextMenu", contextMenuCss],
  ["Drawer", drawerCss],
  ["DropdownMenu", dropdownMenuCss],
  ["HoverCard", hoverCardCss],
  ["Menu", menuCss],
  ["Menubar", menubarCss],
  ["NavigationMenu", navigationMenuCss],
  ["Popover", popoverCss],
  ["RadialMenu", radialMenuCss],
  ["SpeechBubble", speechBubbleCss],
  ["Thinking", thinkingCss],
  ["Toast", toastCss],
];

describe("acabamento de superfícies flutuantes e blocos", () => {
  it.each(FLOATING_SURFACES)("%s combina fio especular --sn-card-inset com --sn-shadow-pop", (_name, css) => {
    expect(css).toContain("var(--sn-card-inset), var(--sn-shadow-pop)");
  });

  it("Combobox anima entrada sob reduced-motion e marca opção ativa em forced-colors", () => {
    expect(comboboxCss).toMatch(/@media \(prefers-reduced-motion: no-preference\)[\s\S]*sn-combobox-in/);
    expect(comboboxCss).toContain("@media (forced-colors: active)");
  });

  it("gatilhos de DropdownMenu e Menu usam --sn-color-border-control", () => {
    expect(dropdownMenuCss).toContain("var(--sn-color-border-control)");
    expect(menuCss).toContain("var(--sn-color-border-control)");
  });

  it("NavigationMenu contém rolagem e WeatherSky usa --sn-specular-strong", () => {
    expect(navigationMenuCss).toContain("overscroll-behavior: contain");
    expect(weatherSkyCss).toContain("var(--sn-specular-strong)");
    expect(weatherSkyCss).not.toContain("inset 0 1px 0 rgb(255 255 255 / 0.18)");
  });

  it("blocos usam --sn-card-inset e overscroll-behavior-x: contain", () => {
    expect(blocksCss).toContain("box-shadow: var(--sn-card-inset);");
    expect(blocksCss).toContain("overscroll-behavior-x: contain;");
  });
});

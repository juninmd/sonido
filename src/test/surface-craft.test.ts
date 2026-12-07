import { describe, expect, it } from "vitest";
import blocksCss from "../../blocks/blocks.css?raw";
import activityCalendarCss from "../components/ActivityCalendar/ActivityCalendar.css?raw";
import carouselCss from "../components/Carousel/Carousel.css?raw";
import comboboxCss from "../components/Combobox/Combobox.css?raw";
import contextMenuCss from "../components/ContextMenu/ContextMenu.css?raw";
import drawerCss from "../components/Drawer/Drawer.css?raw";
import dropdownMenuCss from "../components/DropdownMenu/DropdownMenu.css?raw";
import hoverCardCss from "../components/HoverCard/HoverCard.css?raw";
import lightboxCss from "../components/Lightbox/Lightbox.css?raw";
import lyricsCss from "../components/Lyrics/Lyrics.css?raw";
import menuCss from "../components/Menu/Menu.css?raw";
import menubarCss from "../components/Menubar/Menubar.css?raw";
import navigationMenuCss from "../components/NavigationMenu/NavigationMenu.css?raw";
import popoverCss from "../components/Popover/Popover.css?raw";
import radialMenuCss from "../components/RadialMenu/RadialMenu.css?raw";
import sidebarCss from "../components/Sidebar/Sidebar.css?raw";
import speechBubbleCss from "../components/SpeechBubble/SpeechBubble.css?raw";
import subTabsCss from "../components/SubTabs/SubTabs.css?raw";
import tabsCss from "../components/Tabs/Tabs.css?raw";
import thinkingCss from "../components/Thinking/Thinking.css?raw";
import toastCss from "../components/Toast/Toast.css?raw";
import trayCss from "../components/Tray/Tray.css?raw";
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

  it("NavigationMenu contém rolagem e WeatherSky não tem realce interno nem glow", () => {
    expect(navigationMenuCss).toContain("overscroll-behavior: contain");
    expect(weatherSkyCss).not.toContain("--sn-specular");
    expect(weatherSkyCss).not.toContain("--sn-shadow-glow");
    expect(weatherSkyCss).not.toContain("inset 0 1px 0 rgb(255 255 255 / 0.18)");
  });

  it("blocos usam --sn-card-inset e overscroll-behavior-x: contain", () => {
    expect(blocksCss).toContain("box-shadow: var(--sn-card-inset);");
    expect(blocksCss).toContain("overscroll-behavior-x: contain;");
  });

  it("contêineres de rolagem contêm overscroll, foco inset sem recorte e Lyrics sem salto de peso", () => {
    for (const css of [sidebarCss, lyricsCss, trayCss]) {
      expect(css).toContain("overscroll-behavior: contain;");
    }
    for (const css of [lightboxCss, carouselCss, tabsCss, subTabsCss, activityCalendarCss]) {
      expect(css).toContain("overscroll-behavior-x: contain;");
    }
    expect(sidebarCss).toContain("outline-offset: -2px;");
    expect(lyricsCss).toContain("outline-offset: -2px;");
    expect(lyricsCss).not.toMatch(/\[aria-current="true"\][^}]*font-weight/);
  });
});

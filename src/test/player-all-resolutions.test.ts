import { readFileSync } from "node:fs";
import { join } from "node:path";
import { render } from "@testing-library/react";
import { createElement } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Lyrics } from "..";
import activityCardCss from "../components/ActivityCard/ActivityCard.css?raw";
import aspectRatioCss from "../components/AspectRatio/AspectRatio.css?raw";
import carouselCss from "../components/Carousel/Carousel.css?raw";
import coverFlowCss from "../components/CoverFlow/CoverFlow.css?raw";
import deviceFrameCss from "../components/DeviceFrame/DeviceFrame.css?raw";
import expandGalleryCss from "../components/ExpandGallery/ExpandGallery.css?raw";
import lightboxCss from "../components/Lightbox/Lightbox.css?raw";
import lyricsCss from "../components/Lyrics/Lyrics.css?raw";
import mediaControlsCss from "../components/MediaControls/MediaControls.css?raw";
import menuCss from "../components/Menu/Menu.css?raw";
import ringCarouselCss from "../components/RingCarousel/RingCarousel.css?raw";
import videoControlsCss from "../components/VideoControls/VideoControls.css?raw";
import videoPlayerCss from "../components/VideoPlayer/VideoPlayer.css?raw";

const noComments = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, "");

/** Corpo da primeira regra cujo seletor casa com `selectorRe` (inclui `{` no fim do padrão). */
function rule(css: string, selectorRe: RegExp): string {
  const clean = noComments(css);
  const match = selectorRe.exec(clean);
  if (!match) return "";
  const open = clean.indexOf("{", match.index);
  if (open < 0) return "";
  let depth = 0;
  for (let i = open; i < clean.length; i++) {
    if (clean[i] === "{") depth++;
    else if (clean[i] === "}") {
      depth--;
      if (depth === 0) return clean.slice(open + 1, i);
    }
  }
  return "";
}

const expectRule = (css: string, selectorRe: RegExp, pattern: RegExp, label: string) => {
  const body = rule(css, selectorRe);
  expect(body, `${label}: regra não encontrada`).not.toBe("");
  expect(body, label).toMatch(pattern);
};

describe("regras responsivas dos componentes de mídia", () => {
  it("VideoPlayer limita a caixa e ocupa a tela cheia sem cortar o vídeo", () => {
    const player = rule(videoPlayerCss, /\.sn-player\s*\{/);
    expect(player).toMatch(/min-height:\s*0\s*;/);
    expect(player).toMatch(/--sn-player-max-height/);
    expect(player).toMatch(/85dvh/);
    expect(player).toMatch(/720px/);
    expect(player).toMatch(/max-width:[^;]*1280px/);
    expect(player).toMatch(/max-height:[^;]*min\(/);

    expectRule(videoPlayerCss, /\.sn-player:fullscreen\s*\{/, /width:\s*100vw\s*;/, "fullscreen largura");
    expectRule(videoPlayerCss, /\.sn-player:fullscreen\s*\{/, /height:\s*100dvh\s*;/, "fullscreen altura");
    expectRule(videoPlayerCss, /\.sn-player:fullscreen\s*\{/, /max-width:\s*none\s*;/, "fullscreen max-width");
    expectRule(videoPlayerCss, /\.sn-player:fullscreen\s*\{/, /max-height:\s*none\s*;/, "fullscreen max-height");
    expectRule(videoPlayerCss, /\.sn-player:fullscreen\s*\{/, /display:\s*grid\s*;/, "fullscreen grid");
    expectRule(videoPlayerCss, /\.sn-player:fullscreen\s*\{/, /place-items:\s*center\s*;/, "fullscreen center");

    const fullscreenVideo = rule(videoPlayerCss, /\.sn-player:fullscreen\s+\.sn-player__video\s*\{/);
    expect(fullscreenVideo).not.toBe("");
    expect(fullscreenVideo).toMatch(/max-height:\s*100dvh/);
    expect(fullscreenVideo).toMatch(/aspect-ratio:\s*auto/);
    expect(fullscreenVideo).toMatch(/object-fit:\s*contain/);

    const video = rule(videoPlayerCss, /^\s*\.sn-player__video\s*\{/m);
    expect(video).toMatch(/width:\s*100%/);
    expect(video).toMatch(/height:\s*100%/);
    expect(video).toMatch(/object-fit:\s*contain/);
  });

  it("VideoControls usa container queries, scrim sem captura de ponteiro e menu rolável", () => {
    expect(videoControlsCss).toMatch(/container-type:\s*size\s*;/);
    const scrim = rule(videoControlsCss, /\.sn-video__bar::before[^{]*\{/);
    expect(scrim).not.toBe("");
    expect(scrim).toMatch(/pointer-events:\s*none\s*;/);
    expect(videoControlsCss).toMatch(/@container\s*\(\s*max-width:\s*420px\s*\)/);

    const menuList = rule(videoControlsCss, /\.sn-video__menu\s+\.sn-menu__list\s*\{/);
    expect(menuList).not.toBe("");
    expect(menuList).toMatch(/max-height:[^;]*100cqh\s*-\s*72px/);
    expect(menuList).toMatch(/overflow-y:\s*auto/);
    expect(menuList).toMatch(/overscroll-behavior:\s*contain/);
  });

  it("Menu limita a lista à altura da viewport e rola por dentro", () => {
    const list = rule(menuCss, /\.sn-menu__list\s*\{/);
    expect(list).toMatch(/max-height:\s*min\(\s*280px\s*,\s*calc\(\s*100dvh\s*-\s*24px\s*\)\s*\)/);
    expect(list).toMatch(/overflow-y:\s*auto/);
  });

  it("MediaControls mantém a fileira em uma linha no container estreito", () => {
    expect(mediaControlsCss).toMatch(/@container\s*\(\s*max-width:\s*420px\s*\)/);
    expect(mediaControlsCss).toMatch(/flex-wrap:\s*nowrap/);
    expect(mediaControlsCss).toMatch(/container-type:\s*inline-size/);
  });

  it("ActivityCard centraliza os controles em grid sem posicionar o cast em absoluto", () => {
    const controls = rule(activityCardCss, /\.sn-activity__controls\s*\{/);
    expect(controls).toMatch(/display:\s*grid\s*;/);
    expect(controls).toMatch(/place-items:\s*center|justify-items:\s*center|justify-content:\s*center/);
    const cast = rule(activityCardCss, /\.sn-activity__cast\s*\{/);
    expect(cast).toMatch(/position:\s*static/);
    expect(cast).not.toMatch(/position:\s*absolute/);
  });

  it("AspectRatio respeita a altura da viewport", () => {
    const ratio = rule(aspectRatioCss, /\.sn-aspect-ratio\s*\{/);
    expect(ratio).toMatch(/min-height:\s*0\s*;/);
    expect(ratio).toMatch(/max-height:[^;]*--sn-aspect-max-height/);
    expect(ratio).toMatch(/85dvh/);
  });

  it("Lightbox ocupa 100dvh, esconde legenda vazia e reserva espaço para as setas", () => {
    const box = rule(lightboxCss, /\.sn-lightbox\s*\{/);
    expect(box).toMatch(/height:\s*100dvh/);
    expect(box).toMatch(/max-height:\s*100dvh/);
    const empty = rule(lightboxCss, /\.sn-lightbox__caption:empty\s*\{/);
    expect(empty).toMatch(/display:\s*none\s*;/);
    const stage = rule(lightboxCss, /\.sn-lightbox__stage\s*\{/);
    expect(stage).toMatch(/padding-inline:[^;]*44px/);
  });

  it("Lyrics limita a lista na tela e no modo cinema", () => {
    expectRule(
      lyricsCss,
      /^\s*\.sn-lyrics__list\s*\{/m,
      /max-height:\s*min\(\s*320px\s*,\s*55dvh\s*\)/,
      "lista padrão",
    );
    expectRule(
      lyricsCss,
      /\.sn-lyrics--cinema\s+\.sn-lyrics__list\s*\{/,
      /max-height:\s*min\(\s*60dvh\s*,\s*100%\s*\)/,
      "lista cinema",
    );
  });

  it("galerias e carrosséis usam dvh/cqi, reticências e setas sem encolher", () => {
    expect(noComments(coverFlowCss)).toMatch(/dvh/);
    expect(noComments(deviceFrameCss)).toMatch(/dvh/);
    expect(noComments(expandGalleryCss)).toMatch(/dvh/);
    expectRule(ringCarouselCss, /\.sn-ring3d__stage\s*\{/, /container-type:\s*inline-size\s*;/, "ring stage container");
    expectRule(ringCarouselCss, /\.sn-ring3d__stage\s*\{/, /dvh/, "ring stage altura");
    expectRule(ringCarouselCss, /\.sn-ring3d__ring\s*\{/, /70cqi/, "ring largura");
    expectRule(carouselCss, /\.sn-carousel__title\s*\{/, /text-overflow:\s*ellipsis/, "carousel título");
    expectRule(carouselCss, /\.sn-carousel__nav\s*\{/, /flex:\s*none/, "carousel setas");
  });
});

describe("Lyrics centraliza a linha ativa com scrollTo", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("chama scrollTo com behavior auto e top positivo sem usar scrollIntoView", () => {
    const scrollTo = vi.fn();
    const scrollIntoView = vi.fn();
    const proto = HTMLElement.prototype as HTMLElement & { scrollTo?: typeof scrollTo };
    const originalScrollTo = proto.scrollTo;
    const originalScrollIntoView = proto.scrollIntoView;
    const scrollHeight = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "scrollHeight");
    const clientHeight = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "clientHeight");

    const rect = (top: number, height: number) =>
      ({
        top,
        bottom: top + height,
        left: 0,
        right: 300,
        width: 300,
        height,
        x: 0,
        y: top,
        toJSON: () => ({}),
      }) as DOMRect;

    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
      if (this.classList.contains("sn-lyrics__list")) return rect(0, 100);
      if (this.matches('[aria-current="true"]')) return rect(150, 20);
      return rect(0, 0);
    });
    Object.defineProperty(HTMLElement.prototype, "scrollHeight", {
      configurable: true,
      get() {
        return (this as HTMLElement).classList.contains("sn-lyrics__list") ? 400 : 0;
      },
    });
    Object.defineProperty(HTMLElement.prototype, "clientHeight", {
      configurable: true,
      get() {
        return (this as HTMLElement).classList.contains("sn-lyrics__list") ? 100 : 0;
      },
    });
    proto.scrollTo = scrollTo as unknown as typeof proto.scrollTo;
    proto.scrollIntoView = scrollIntoView as unknown as typeof proto.scrollIntoView;

    try {
      render(
        createElement(Lyrics, {
          activeIndex: 1,
          lines: [
            { time: 0, text: "(intro)" },
            { time: 12, text: "I'm giving you a night call" },
            { time: 16, text: "to tell you how I feel" },
          ],
        }),
      );
      expect(scrollTo).toHaveBeenCalledTimes(1);
      const options = scrollTo.mock.calls[0]?.[0] as { top?: number; behavior?: string } | undefined;
      expect(options).toMatchObject({ behavior: "auto" });
      expect(options?.top).toBeGreaterThan(0);
      expect(options?.top).toBeGreaterThanOrEqual(0);
      expect(scrollIntoView).not.toHaveBeenCalled();
    } finally {
      proto.scrollTo = originalScrollTo;
      proto.scrollIntoView = originalScrollIntoView;
      if (scrollHeight) Object.defineProperty(HTMLElement.prototype, "scrollHeight", scrollHeight);
      if (clientHeight) Object.defineProperty(HTMLElement.prototype, "clientHeight", clientHeight);
    }

    const source = readFileSync(join(import.meta.dirname, "../components/Lyrics/Lyrics.tsx"), "utf8");
    expect(source).not.toContain("scrollIntoView");
  });
});

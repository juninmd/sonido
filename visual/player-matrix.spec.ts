import { readFileSync } from "node:fs";
import { expect, type Page, test } from "@playwright/test";

// Matriz de resoluções x componentes de mídia: geometria real (sem screenshot) em 20 telas, de celular a 4K.
// Cobre também um contêiner flex-column com header fixo e palco constrangido (o caso do nerd-watch).
type Resolution = { width: number; height: number; name: string };
const RESOLUTIONS: Resolution[] = (
  [
    [320, 568],
    [360, 640],
    [390, 844],
    [667, 375],
    [844, 390],
    [640, 720],
    [720, 900],
    [960, 540],
    [800, 600],
    [768, 1024],
    [1024, 768],
    [1024, 600],
    [1280, 720],
    [1366, 768],
    [1440, 900],
    [1920, 1080],
    [2560, 1440],
    [2560, 1080],
    [3440, 1440],
    [3840, 2160],
  ] as const
).map(([width, height]) => ({ width, height, name: `${width}x${height}` }));

const STORIES = {
  videoPlayer: "mídia-videoplayer--exemplo",
  videoControls: "mídia-videocontrols--exemplo",
  mediaControls: "mídia-mediacontrols--exemplo",
  playerCard: "widgets-playercard--exemplo",
  aspectRatio: "layout-aspectratio--exemplo",
  lightbox: "superfícies-lightbox--exemplo",
  lyrics: "mídia-lyrics--exemplo",
} as const;

type Rect = { left: number; top: number; right: number; bottom: number; width: number; height: number };

const storyUrl = (id: string) => `/iframe.html?id=${encodeURIComponent(id)}&viewMode=story`;

// CSS real do src para o teste de contêiner flex-column (palco constrangido).
const RAW_CSS = [
  "../src/tokens/tokens.css",
  "../src/base.css",
  "../src/components/Button/Button.css",
  "../src/components/Menu/Menu.css",
  "../src/components/VideoPlayer/VideoPlayer.css",
  "../src/components/VideoControls/VideoControls.css",
  "../src/components/MediaControls/MediaControls.css",
]
  .map((path) => readFileSync(new URL(path, import.meta.url), "utf8"))
  .join("\n");
const LIGHTBOX_CSS = readFileSync(new URL("../src/components/Lightbox/Lightbox.css", import.meta.url), "utf8");

const STANDALONE_HTML = `
<div id="app" style="height:100dvh;display:flex;flex-direction:column;overflow:hidden">
  <header style="height:64px;flex:none;display:flex;align-items:center;padding:0 16px">App</header>
  <main id="stage" style="flex:1;min-height:0;overflow:hidden;position:relative;padding:0 16px;display:flex;align-items:center;justify-content:center">
    <div class="sn-player" style="width:100%;margin:0">
      <video class="sn-player__video"></video>
      <section class="sn-video" aria-label="Controles do vídeo">
        <div class="sn-video__bar">
          <div class="sn-video__track">
            <span class="sn-video__rail" aria-hidden="true"></span>
            <span class="sn-video__played" style="--sn-video-pct:25%" aria-hidden="true"></span>
            <input class="sn-video__seekbar" type="range" min="0" max="100" value="25" aria-label="Buscar">
          </div>
          <div class="sn-video__row">
            <button type="button" class="sn-video__btn" aria-label="Tocar">▶</button>
            <button type="button" class="sn-video__btn" aria-label="Voltar 10 segundos">↺</button>
            <button type="button" class="sn-video__btn" aria-label="Avançar 10 segundos">↻</button>
            <div class="sn-video__tools">
              <div class="sn-menu sn-menu--end sn-video__menu">
                <button type="button" class="sn-menu__trigger" aria-label="Velocidade: 1x" aria-haspopup="menu" aria-expanded="false">1x</button>
                <div class="sn-menu__list" role="menu" hidden>
                  <div role="none"><button type="button" role="menuitem" class="sn-menu__item"><span class="sn-menu__label">0.5x</span></button></div>
                  <div role="none"><button type="button" role="menuitem" class="sn-menu__item"><span class="sn-menu__label">0.75x</span></button></div>
                  <div role="none"><button type="button" role="menuitem" class="sn-menu__item"><span class="sn-menu__label">1x</span></button></div>
                  <div role="none"><button type="button" role="menuitem" class="sn-menu__item"><span class="sn-menu__label">1.25x</span></button></div>
                  <div role="none"><button type="button" role="menuitem" class="sn-menu__item"><span class="sn-menu__label">1.5x</span></button></div>
                  <div role="none"><button type="button" role="menuitem" class="sn-menu__item"><span class="sn-menu__label">2x</span></button></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </main>
</div>
<script>
  var trigger = document.querySelector(".sn-video__menu .sn-menu__trigger");
  var list = document.querySelector(".sn-video__menu .sn-menu__list");
  trigger.addEventListener("click", function () {
    var open = list.hasAttribute("hidden");
    list.toggleAttribute("hidden", !open);
    trigger.setAttribute("aria-expanded", String(open));
  });
</script>
`;

async function openStory(page: Page, id: string, selector: string, res: Resolution) {
  await page.setViewportSize({ width: res.width, height: res.height });
  await page.goto(storyUrl(id));
  await page.locator("#storybook-root > *").first().waitFor();
  await page.locator(selector).first().waitFor();
}

async function expectNoPageOverflow(page: Page, label: string) {
  const { scrollWidth, innerWidth } = await page.evaluate(() => ({
    scrollWidth: (document.scrollingElement ?? document.documentElement).scrollWidth,
    innerWidth: window.innerWidth,
  }));
  expect(scrollWidth, `${label}: rolagem horizontal`).toBeLessThanOrEqual(innerWidth + 1);
}

test.describe.configure({ mode: "parallel" });

test.beforeEach(async ({ page }) => {
  await page.route(/^https?:\/\/(?!localhost)/, (r) => r.abort());
});

for (const res of RESOLUTIONS) {
  test(`VideoPlayer · ${res.name}`, async ({ page }) => {
    await openStory(page, STORIES.videoPlayer, ".sn-player", res);
    await expectNoPageOverflow(page, `VideoPlayer ${res.name}`);
    const issues = await page.evaluate(() => {
      const out: string[] = [];
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const player = document.querySelector<HTMLElement>(".sn-player");
      if (!player) return ["sem .sn-player"];
      const p = player.getBoundingClientRect();
      if (p.left < -1 || p.right > vw + 1) out.push(`player fora da largura: ${p.left}..${p.right} em ${vw}`);
      if (p.height > Math.min(vh * 0.85, 720) + 1) out.push(`player alto demais: ${p.height} (vh ${vh})`);
      const video = player.querySelector<HTMLElement>(".sn-player__video");
      if (!video) out.push("sem .sn-player__video");
      else {
        const v = video.getBoundingClientRect();
        if (v.width < 1 || v.height < 1) out.push(`vídeo sem caixa: ${v.width}x${v.height}`);
        if (v.left < p.left - 1 || v.right > p.right + 1 || v.top < p.top - 1 || v.bottom > p.bottom + 1)
          out.push("vídeo vaza do player");
      }
      const bar = player.querySelector<HTMLElement>(".sn-video__bar");
      if (!bar) out.push("sem barra de controles");
      else {
        const b = bar.getBoundingClientRect();
        if (b.width < 1 || b.height < 1) out.push("barra invisível");
        if (b.left < p.left - 1 || b.right > p.right + 1 || b.top < p.top - 1 || b.bottom > p.bottom + 1)
          out.push("barra vaza do player");
      }
      for (const btn of player.querySelectorAll<HTMLElement>(".sn-video__bar button")) {
        const r = btn.getBoundingClientRect();
        const cs = getComputedStyle(btn);
        if (cs.display === "none" || cs.visibility === "hidden" || r.width === 0 || r.height === 0) continue;
        if (r.left < p.left - 1 || r.right > p.right + 1) out.push(`botão "${btn.getAttribute("aria-label")}" vaza`);
        if (r.top < p.top - 1 || r.bottom > p.bottom + 1)
          out.push(`botão "${btn.getAttribute("aria-label")}" vaza na vertical`);
      }
      return out;
    });
    expect(issues).toEqual([]);
  });

  test(`VideoControls · ${res.name}`, async ({ page }) => {
    await openStory(page, STORIES.videoControls, ".sn-video", res);
    await expectNoPageOverflow(page, `VideoControls ${res.name}`);
    const info = await page.evaluate(() => {
      const out: string[] = [];
      const stageEl = document.querySelector<HTMLElement>(".sn-video");
      if (!stageEl) return { out: ["sem .sn-video"], stage: null, barRatio: 0 };
      const s = stageEl.getBoundingClientRect();
      const stage = { left: s.left, top: s.top, right: s.right, bottom: s.bottom, width: s.width, height: s.height };
      if (s.left < -1 || s.right > window.innerWidth + 1) out.push(`palco fora da largura: ${s.left}..${s.right}`);
      const bar = stageEl.querySelector<HTMLElement>(".sn-video__bar");
      const barHeight = bar ? bar.getBoundingClientRect().height : 0;
      if (!bar || barHeight < 1) out.push("barra invisível");
      if (bar) {
        const b = bar.getBoundingClientRect();
        if (b.top < s.top - 1 || b.bottom > s.bottom + 1 || b.left < s.left - 1 || b.right > s.right + 1)
          out.push("barra vaza do palco");
      }
      for (const btn of stageEl.querySelectorAll<HTMLElement>(".sn-video__row button")) {
        const r = btn.getBoundingClientRect();
        const cs = getComputedStyle(btn);
        if (cs.display === "none" || cs.visibility === "hidden" || r.width === 0 || r.height === 0) continue;
        if (r.left < s.left - 1 || r.right > s.right + 1)
          out.push(`botão "${btn.getAttribute("aria-label")}" fora do palco: ${r.left}..${r.right}`);
      }
      return { out, stage, barRatio: s.height > 0 ? barHeight / s.height : 0 };
    });
    expect(info.out).toEqual([]);
    const stage = info.stage as Rect | null;
    expect(stage).not.toBeNull();
    if (!stage) return;
    if (res.width <= 390 || stage.height <= 260) {
      expect(info.barRatio, `barra ocupa ${(info.barRatio * 100).toFixed(0)}% do palco`).toBeLessThan(0.45);
    }

    const checkMenu = async (trigger: RegExp, label: string) => {
      await page.getByRole("button", { name: trigger }).click();
      const list = page.locator(".sn-video__menu .sn-menu__list").first();
      await expect(list, label).toBeVisible();
      const box = await list.boundingBox();
      expect(box, `${label}: sem caixa`).not.toBeNull();
      if (!box) return;
      expect(box.y, `${label}: topo cortado acima do palco`).toBeGreaterThanOrEqual(stage.top - 1);
      expect(box.y + box.height, `${label}: base abaixo do palco`).toBeLessThanOrEqual(stage.bottom + 1);
      const overflowY = await list.evaluate((el) => getComputedStyle(el).overflowY);
      expect(overflowY, `${label}: overflowY`).toBe("auto");
      await page.keyboard.press("Escape");
      await expect(page.locator(".sn-video__menu .sn-menu__list")).toHaveCount(0);
    };

    await checkMenu(/Velocidade/, `Velocidade ${res.name}`);
    await checkMenu(/Legendas/, `Legendas ${res.name}`);
  });

  test(`MediaControls · ${res.name}`, async ({ page }) => {
    await openStory(page, STORIES.mediaControls, ".sn-media", res);
    await expectNoPageOverflow(page, `MediaControls ${res.name}`);
    const info = await page.evaluate(() => {
      const out: string[] = [];
      const card = document.querySelector<HTMLElement>(".sn-media");
      if (!card) return { out: ["sem .sn-media"], rowHeight: 0 };
      const c = card.getBoundingClientRect();
      if (c.left < -1 || c.right > window.innerWidth + 1) out.push("card fora da largura");
      if (card.scrollWidth > card.clientWidth + 1)
        out.push(`card rola lateralmente: ${card.scrollWidth} > ${card.clientWidth}`);
      const row = card.querySelector<HTMLElement>(".sn-media__row");
      if (!row) return { out: [...out, "sem .sn-media__row"], rowHeight: 0 };
      const rowRect = row.getBoundingClientRect();
      for (const btn of row.querySelectorAll<HTMLElement>("button")) {
        const r = btn.getBoundingClientRect();
        const cs = getComputedStyle(btn);
        if (cs.display === "none" || cs.visibility === "hidden" || r.width === 0 || r.height === 0) continue;
        if (r.left < c.left - 1 || r.right > c.right + 1 || r.top < c.top - 1 || r.bottom > c.bottom + 1)
          out.push(`botão "${btn.getAttribute("aria-label")}" fora do card`);
      }
      return { out, rowHeight: rowRect.height };
    });
    expect(info.out).toEqual([]);
    expect(info.rowHeight).toBeLessThanOrEqual(56.5);
  });

  test(`PlayerCard · ${res.name}`, async ({ page }) => {
    await openStory(page, STORIES.playerCard, ".sn-activity", res);
    await expectNoPageOverflow(page, `PlayerCard ${res.name}`);
    const issues = await page.evaluate(() => {
      const out: string[] = [];
      const activity = document.querySelector<HTMLElement>(".sn-activity");
      if (!activity) return ["sem .sn-activity"];
      const a = activity.getBoundingClientRect();
      const controls = activity.querySelector<HTMLElement>(".sn-activity__controls");
      if (!controls) return ["sem .sn-activity__controls"];
      const buttons = [...controls.querySelectorAll<HTMLElement>("button")].filter((btn) => {
        const r = btn.getBoundingClientRect();
        const cs = getComputedStyle(btn);
        return cs.display !== "none" && cs.visibility !== "hidden" && r.width > 0 && r.height > 0;
      });
      const rects = buttons.map((btn) => ({
        label: btn.getAttribute("aria-label") ?? "?",
        r: btn.getBoundingClientRect(),
      }));
      for (const { label, r } of rects) {
        if (r.left < a.left - 1 || r.right > a.right + 1)
          out.push(`botão "${label}" fora da largura do card: ${r.left}..${r.right}`);
      }
      for (let i = 0; i < rects.length; i++) {
        for (let j = i + 1; j < rects.length; j++) {
          const a1 = rects[i];
          const a2 = rects[j];
          const overlapW = Math.min(a1.r.right, a2.r.right) - Math.max(a1.r.left, a2.r.left);
          const overlapH = Math.min(a1.r.bottom, a2.r.bottom) - Math.max(a1.r.top, a2.r.top);
          if (overlapW > 1 && overlapH > 1)
            out.push(`"${a1.label}" e "${a2.label}" se sobrepõem (${overlapW.toFixed(1)}x${overlapH.toFixed(1)})`);
        }
      }
      return out;
    });
    expect(issues).toEqual([]);
  });

  test(`AspectRatio · ${res.name}`, async ({ page }) => {
    await openStory(page, STORIES.aspectRatio, ".sn-aspect-ratio", res);
    await expectNoPageOverflow(page, `AspectRatio ${res.name}`);
    const issues = await page.evaluate(() => {
      const out: string[] = [];
      const maxH = window.innerHeight * 0.85 + 1;
      const boxes = document.querySelectorAll<HTMLElement>(".sn-aspect-ratio");
      if (boxes.length === 0) out.push("sem .sn-aspect-ratio");
      for (const box of boxes) {
        const r = box.getBoundingClientRect();
        if (r.height > maxH) out.push(`caixa alta demais: ${r.height} > ${maxH.toFixed(1)}`);
        if (r.left < -1 || r.right > window.innerWidth + 1) out.push(`caixa fora da largura: ${r.left}..${r.right}`);
      }
      return out;
    });
    expect(issues).toEqual([]);
  });

  test(`Lightbox · ${res.name}`, async ({ page }) => {
    await openStory(page, STORIES.lightbox, ".sn-gallery__thumb", res);
    await page.locator(".sn-gallery__thumb").first().click();
    const dialog = page.locator(".sn-lightbox");
    await expect(dialog).toBeVisible();
    const img = page.locator(".sn-lightbox__stage img").first();
    await expect(img).toBeVisible();
    await expect
      .poll(async () =>
        img.evaluate((el) => (el as HTMLImageElement).complete && (el as HTMLImageElement).naturalWidth > 0),
      )
      .toBe(true);
    const issues = await page.evaluate(() => {
      const out: string[] = [];
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const dialogEl = document.querySelector<HTMLElement>(".sn-lightbox");
      if (!dialogEl) return ["sem .sn-lightbox"];
      const d = dialogEl.getBoundingClientRect();
      if (d.left < -1 || d.top < -1 || d.right > vw + 1 || d.bottom > vh + 1)
        out.push(`lightbox fora da viewport: ${d.left},${d.top}..${d.right},${d.bottom}`);
      const stageEl = dialogEl.querySelector<HTMLElement>(".sn-lightbox__stage");
      const imgEl = dialogEl.querySelector<HTMLImageElement>(".sn-lightbox__stage img");
      if (!stageEl || !imgEl) return [...out, "sem palco ou imagem"];
      const st = stageEl.getBoundingClientRect();
      const im = imgEl.getBoundingClientRect();
      if (im.width < 1 || im.height < 1) out.push("imagem sem caixa");
      if (im.left < st.left - 1 || im.right > st.right + 1 || im.top < st.top - 1 || im.bottom > st.bottom + 1)
        out.push("imagem vaza do palco");
      const visible = (el: Element | null) => {
        if (!el) return null;
        const r = el.getBoundingClientRect();
        const cs = getComputedStyle(el);
        return cs.display === "none" || cs.visibility === "hidden" || r.width === 0 ? null : r;
      };
      const prev = visible(dialogEl.querySelector(".sn-lightbox__nav--prev"));
      const next = visible(dialogEl.querySelector(".sn-lightbox__nav--next"));
      if (prev && im.left < prev.right - 1) out.push(`imagem sob o botão anterior: ${im.left} < ${prev.right}`);
      if (next && im.right > next.left + 1) out.push(`imagem sob o botão próximo: ${im.right} > ${next.left}`);
      return out;
    });
    expect(issues).toEqual([]);
  });

  test(`Lyrics · ${res.name}`, async ({ page }) => {
    await openStory(page, STORIES.lyrics, ".sn-lyrics", res);
    await expectNoPageOverflow(page, `Lyrics ${res.name}`);
    const issues = await page.evaluate(() => {
      const out: string[] = [];
      const root = document.querySelector<HTMLElement>(".sn-lyrics");
      if (!root) return ["sem .sn-lyrics"];
      const r = root.getBoundingClientRect();
      if (r.left < -1 || r.right > window.innerWidth + 1) out.push(`lyrics fora da largura: ${r.left}..${r.right}`);
      const list = root.querySelector<HTMLElement>(".sn-lyrics__list");
      if (!list) return [...out, "sem .sn-lyrics__list"];
      const l = list.getBoundingClientRect();
      const maxH = Math.min(320, window.innerHeight * 0.55) + 1;
      if (l.height > maxH) out.push(`lista alta demais: ${l.height} > ${maxH.toFixed(1)}`);
      if (list.scrollTop < 0) out.push(`scrollTop inválido: ${list.scrollTop}`);
      const active = root.querySelector<HTMLElement>('[aria-current="true"]');
      if (!active) out.push("sem linha ativa [aria-current=true]");
      else {
        const a = active.getBoundingClientRect();
        const intersects =
          a.bottom >= l.top - 1 && a.top <= l.bottom + 1 && a.right >= l.left - 1 && a.left <= l.right + 1;
        if (!intersects) out.push("linha ativa fora da área visível da lista");
      }
      return out;
    });
    expect(issues).toEqual([]);
  });

  test(`container flex-column · ${res.name}`, async ({ page }) => {
    await page.setViewportSize({ width: res.width, height: res.height });
    await page.setContent(`<!doctype html><html><head><style>${RAW_CSS}</style><style>
      html, body { margin: 0; height: 100%; }
      *, *::before, *::after { box-sizing: border-box; }
    </style></head><body>${STANDALONE_HTML}</body></html>`);
    await page.locator(".sn-player").waitFor();
    const info = await page.evaluate(() => {
      const out: string[] = [];
      const doc = document.scrollingElement ?? document.documentElement;
      if (doc.scrollWidth > window.innerWidth + 1) out.push(`rolagem horizontal: ${doc.scrollWidth}`);
      const stageEl = document.querySelector<HTMLElement>("#stage");
      const player = document.querySelector<HTMLElement>(".sn-player");
      if (!stageEl || !player) return { out: ["sem palco ou player"], stage: null, barRatio: 0, playerHeight: 0 };
      const s = stageEl.getBoundingClientRect();
      const p = player.getBoundingClientRect();
      const stage = { left: s.left, top: s.top, right: s.right, bottom: s.bottom, width: s.width, height: s.height };
      if (p.top < s.top - 1 || p.bottom > s.bottom + 1)
        out.push(`player vaza na vertical: ${p.top}..${p.bottom} em ${s.top}..${s.bottom}`);
      if (p.height > s.height + 1) out.push(`player mais alto que o palco: ${p.height} > ${s.height}`);
      if (p.left < s.left - 1 || p.right > s.right + 1) out.push(`player vaza na horizontal`);
      const video = player.querySelector<HTMLElement>(".sn-player__video");
      if (video) {
        const v = video.getBoundingClientRect();
        if (v.left < p.left - 1 || v.right > p.right + 1 || v.top < p.top - 1 || v.bottom > p.bottom + 1)
          out.push("vídeo vaza do player");
      }
      const bar = player.querySelector<HTMLElement>(".sn-video__bar");
      const barHeight = bar ? bar.getBoundingClientRect().height : 0;
      if (!bar || barHeight < 1) out.push("barra invisível");
      else {
        const b = bar.getBoundingClientRect();
        if (b.top < p.top - 1 || b.bottom > p.bottom + 1 || b.left < p.left - 1 || b.right > p.right + 1)
          out.push("barra vaza do player");
      }
      for (const btn of player.querySelectorAll<HTMLElement>(".sn-video__row button")) {
        const btnRect = btn.getBoundingClientRect();
        const cs = getComputedStyle(btn);
        if (cs.display === "none" || cs.visibility === "hidden" || btnRect.width === 0 || btnRect.height === 0)
          continue;
        if (btnRect.left < s.left - 1 || btnRect.right > s.right + 1)
          out.push(`botão "${btn.getAttribute("aria-label")}" fora do palco: ${btnRect.left}..${btnRect.right}`);
      }
      return {
        out,
        stage,
        barRatio: p.height > 0 ? barHeight / p.height : 0,
        playerHeight: p.height,
      };
    });
    expect(info.out).toEqual([]);
    const stage = info.stage as Rect | null;
    expect(stage).not.toBeNull();
    if (!stage) return;
    if (res.width <= 390 || info.playerHeight <= 260) {
      expect(info.barRatio, `barra ocupa ${(info.barRatio * 100).toFixed(0)}% do player`).toBeLessThan(0.45);
    }
    await page.getByRole("button", { name: /Velocidade/ }).click();
    const list = page.locator(".sn-menu__list").first();
    await expect(list).toBeVisible();
    const box = await list.boundingBox();
    expect(box, "menu sem caixa").not.toBeNull();
    if (!box) return;
    expect(box.y, "menu cortado acima do palco").toBeGreaterThanOrEqual(stage.top - 1);
    expect(box.y + box.height, "menu abaixo do palco").toBeLessThanOrEqual(stage.bottom + 1);
    expect(await list.evaluate((el) => getComputedStyle(el).overflowY)).toBe("auto");
  });
}

// Teste único: legenda vazia fica oculta (não reserva 3em).
test("Lightbox · caption vazia fica oculta", async ({ page }) => {
  await page.setContent(`<!doctype html><html><head><style>${LIGHTBOX_CSS}</style></head><body>
    <dialog class="sn-lightbox" open>
      <p class="sn-lightbox__caption" id="empty"></p>
      <p class="sn-lightbox__caption" id="filled">Legenda</p>
    </dialog>
  </body></html>`);
  const display = await page.evaluate(() => ({
    empty: getComputedStyle(document.getElementById("empty") as HTMLElement).display,
    filled: getComputedStyle(document.getElementById("filled") as HTMLElement).display,
  }));
  expect(display.empty).toBe("none");
  expect(display.filled).not.toBe("none");
});

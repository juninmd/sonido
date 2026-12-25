#!/usr/bin/env node
// Gera as capturas oficiais do README em .github/assets/ a partir do storybook-static e dist/sonido.css.
// Pré-requisito: npm run build && npm run build:docs
import { createReadStream, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const DOCS_DIR = join(ROOT, "storybook-static");
const CSS_FILE = join(ROOT, "dist/sonido.css");
const OUT_DIR = join(ROOT, ".github/assets");
const MAX_BYTES = 1_000_000;

if (!existsSync(join(DOCS_DIR, "index.json")) || !existsSync(CSS_FILE)) {
  console.error("Execute `npm run build && npm run build:docs` antes de gerar as capturas.");
  process.exit(1);
}

const MIME = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".woff2": "font/woff2",
};

const srv = createServer((req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname)).replace(/^(\.\.[/\\])+/, "");
  let file = join(DOCS_DIR, path);
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  if (!existsSync(file)) {
    res.writeHead(404).end("not found");
    return;
  }
  res.writeHead(200, { "content-type": MIME[extname(file)] ?? "application/octet-stream" });
  createReadStream(file).pipe(res);
});

await new Promise((resolve) => srv.listen(0, "127.0.0.1", resolve));
const { port } = srv.address();
const BASE = `http://127.0.0.1:${port}`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
await page.emulateMedia({ reducedMotion: "reduce" });
// Sem isto, uma máquina com os efeitos de transparência desligados gera capturas sem vidro.
await (await page.context().newCDPSession(page)).send("Emulation.setEmulatedMedia", {
  features: [
    { name: "prefers-reduced-motion", value: "reduce" },
    { name: "prefers-reduced-transparency", value: "no-preference" },
  ],
});
const index = JSON.parse(readFileSync(join(DOCS_DIR, "index.json"), "utf8"));
const storyId = (name) =>
  Object.values(index.entries).find((e) => e.title.endsWith(`/${name}`) && e.name === "Exemplo").id;

async function captureStory(
  id,
  { theme = "dark", width = 1040, height = 640, rootOnly = false, fullPage = false } = {},
) {
  await page.setViewportSize({ width, height });
  await page.goto(`${BASE}/iframe.html?id=${encodeURIComponent(id)}&viewMode=story&globals=theme:${theme}`, {
    waitUntil: "networkidle",
  });
  await page.locator("#storybook-root").locator("> *").first().waitFor({ state: "visible", timeout: 25000 });
  await page.waitForTimeout(250);
  const target = rootOnly ? page.locator("#storybook-root").first() : page;
  const buf = await target.screenshot(rootOnly ? {} : { fullPage });
  return `data:image/png;base64,${buf.toString("base64")}`;
}

async function renderHtml(html, width, height, outName) {
  await page.setViewportSize({ width, height });
  await page.setContent(html, { waitUntil: "networkidle" });
  await page.waitForTimeout(150);
  const outPath = join(OUT_DIR, outName);
  await page.screenshot({ path: outPath });
  const bytes = statSync(outPath).size;
  if (bytes > MAX_BYTES) {
    throw new Error(`${outName} ultrapassou 1 MB (${bytes} bytes)`);
  }
  console.log(`✓ ${outName} (${Math.round(bytes / 1024)} kB)`);
}

mkdirSync(OUT_DIR, { recursive: true });
const sonidoCss = readFileSync(CSS_FILE, "utf8");

// Capturas reais de histórias no Storybook
const shotPainelDark = await captureStory("blocos-telas-prontas--painel", { theme: "dark", width: 1200, height: 760 });
const shotPainelLight = await captureStory("blocos-telas-prontas--painel", {
  theme: "light",
  width: 1200,
  height: 760,
});
const [shotGlassDark, shotGlassLight] = [
  await captureStory(storyId("LiquidGlass"), { theme: "glass", width: 520, height: 300, rootOnly: true }),
  await captureStory(storyId("LiquidGlass"), { theme: "light", width: 520, height: 300, rootOnly: true }),
];
const [shotSankeyDark, shotSankeyLight] = [
  await captureStory(storyId("SankeyChart"), { theme: "dark", width: 620, height: 340, rootOnly: true }),
  await captureStory(storyId("SankeyChart"), { theme: "light", width: 620, height: 340, rootOnly: true }),
];
const shotRouteDark = await captureStory("widgets-routemap--exemplo", {
  theme: "dark",
  width: 780,
  height: 330,
  rootOnly: true,
});
const shotPix = await captureStory("widgets-pixcard--exemplo", {
  theme: "dark",
  width: 520,
  height: 340,
  rootOnly: true,
});
const shotSunburst = await captureStory("dados-sunburst--exemplo", {
  theme: "dark",
  width: 560,
  height: 340,
  rootOnly: true,
});
const shotTimer = await captureStory("widgets-timercard--exemplo", {
  theme: "dark",
  width: 520,
  height: 420,
  rootOnly: true,
});
const shotTreemap = await captureStory("dados-treemap--exemplo", {
  theme: "dark",
  width: 560,
  height: 340,
  rootOnly: true,
});
const shotBadge = await captureStory("exibição-badge--exemplo", {
  theme: "dark",
  width: 560,
  height: 200,
  rootOnly: true,
});

const shotBlockPrecos = await captureStory("blocos-telas-prontas--precos", {
  theme: "light",
  width: 1280,
  height: 820,
  fullPage: true,
});
const shotBlockEntrar = await captureStory("blocos-telas-prontas--entrar", {
  theme: "aurora",
  width: 1280,
  height: 820,
  fullPage: true,
});
const shotBlockPix = await captureStory("blocos-telas-prontas--checkout-com-pix", {
  theme: "dark",
  width: 1080,
  height: 640,
});

// 1 e 2. Banners dark e light (1280x500, quadros encaixados sem recorte lateral ou vertical)
for (const [mode, outName, shots] of [
  ["dark", "banner-dark.png", { painel: shotPainelDark, top: shotGlassDark, bottom: shotSankeyDark }],
  ["light", "banner-light.png", { painel: shotPainelLight, top: shotGlassLight, bottom: shotSankeyLight }],
]) {
  const isLight = mode === "light";
  const pageBg = isLight
    ? "radial-gradient(900px 420px at 8% 0%, #ffe4ec 0%, transparent 55%), radial-gradient(800px 420px at 95% 15%, #e8e6ff 0%, transparent 55%), #f7f7fb"
    : "radial-gradient(900px 420px at 8% 0%, #311022 0%, transparent 58%), radial-gradient(800px 420px at 95% 15%, #16143a 0%, transparent 58%), #0c0d14";
  const textFg = isLight ? "#10121a" : "#f4f5f8";
  const dimFg = isLight ? "#4b5563" : "#a1a6b8";
  const pillBg = isLight ? "rgba(255,255,255,0.82)" : "rgba(255,255,255,0.06)";
  const pillBorder = isLight ? "rgba(16,18,26,0.12)" : "rgba(255,255,255,0.14)";
  const frameBorder = isLight ? "rgba(16,18,26,0.12)" : "rgba(255,255,255,0.12)";
  await renderHtml(
    `<!doctype html><html data-theme="${mode}"><head><style>${sonidoCss}
      *{box-sizing:border-box}
      body{margin:0;width:1280px;height:500px;background:${pageBg};color:${textFg};font-family:Inter,system-ui,sans-serif;padding:30px 40px;display:grid;grid-template-columns:430px minmax(0,1fr);gap:24px;align-items:center}
      .hero{display:grid;gap:16px;align-content:center}
      .title{margin:0;font-size:62px;line-height:0.95;font-weight:800;letter-spacing:-0.04em;background:linear-gradient(125deg,var(--sn-color-accent) 0%,var(--sn-color-accent-2) 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
      .sub{margin:0;font-size:17px;line-height:1.45;color:${dimFg}}
      .cmd{display:inline-flex;align-items:center;gap:10px;padding:10px 14px;border-radius:10px;background:${pillBg};border:1px solid ${pillBorder};font:600 13px/1 ui-monospace,SFMono-Regular,monospace;color:${textFg};width:fit-content}
      .chips{display:flex;gap:8px;flex-wrap:wrap}
      .chip{padding:6px 12px;border-radius:999px;background:${pillBg};border:1px solid ${pillBorder};font-size:13px;font-weight:600;color:${textFg}}
      .collage{display:grid;grid-template-columns:1.35fr 0.85fr;grid-template-rows:205px 205px;gap:12px}
      .shot{border-radius:14px;overflow:hidden;border:1px solid ${frameBorder};box-shadow:0 18px 40px -20px rgba(0,0,0,0.45);background:var(--sn-color-bg);padding:6px;display:grid;place-items:center}
      .shot--tall{grid-row:1 / span 2;padding:0;display:block}
      .shot--tall img{width:100%;height:100%;object-fit:contain;display:block}
      .shot:not(.shot--tall) img{width:100%;height:100%;object-fit:contain;display:block}
    </style></head><body>
      <div class="hero">
        <h1 class="title">Sonido</h1>
        <p class="sub">Design system React em pt-BR: vidro, gráficos, mídia e peças de assistente, em 10 temas e sem dependências.</p>
        <div class="cmd">$ npx @juninmd/sonido create meu-app</div>
        <div class="chips">
          <span class="chip">240+ componentes</span>
          <span class="chip">10 temas</span>
          <span class="chip">WCAG 2.2 AA · 0 violações</span>
        </div>
      </div>
      <div class="collage">
        <div class="shot shot--tall"><img src="${shots.painel}" /></div>
        <div class="shot"><img src="${shots.top}" /></div>
        <div class="shot"><img src="${shots.bottom}" /></div>
      </div>
    </body></html>`,
    1280,
    500,
    outName,
  );
}

// 3. themes.png: classe .sn-theme-<id> aplicada por quadro para ativar todos os tokens de cada tema
const THEMES = [
  { id: "dark", cls: "", label: "Grafite (dark)", hint: "padrão" },
  { id: "light", cls: "sn-theme-light", label: "Alvorada (light)", hint: 'data-theme="light"' },
  { id: "hueco-mundo", cls: "sn-theme-hueco-mundo", label: "Hueco Mundo", hint: 'data-theme="hueco-mundo"' },
  { id: "canto", cls: "sn-theme-canto", label: "Canto", hint: 'data-theme="canto"' },
  { id: "canto-claro", cls: "sn-theme-canto-claro", label: "Canto claro", hint: 'data-theme="canto-claro"' },
  { id: "dracula", cls: "sn-theme-dracula", label: "Drácula", hint: 'data-theme="dracula"' },
  { id: "glass", cls: "sn-theme-glass", label: "Glass", hint: 'data-theme="glass"' },
  { id: "aurora", cls: "sn-theme-aurora", label: "Aurora", hint: 'data-theme="aurora"' },
  { id: "papel", cls: "sn-theme-papel", label: "Papel", hint: 'data-theme="papel"' },
  { id: "papel-escuro", cls: "sn-theme-papel-escuro", label: "Papel Escuro", hint: 'data-theme="papel-escuro"' },
];

await renderHtml(
  `<!doctype html><html><head><style>${sonidoCss}
    *{box-sizing:border-box}
    body{margin:0;width:1280px;height:720px;background:#090a10;color:#f3f4f8;font-family:Inter,system-ui,sans-serif;padding:26px 30px;display:grid;gap:18px;align-content:center}
    .grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:16px}
    .tile{display:grid;gap:8px}
    .canvas{padding:14px;border-radius:14px;border:1px solid var(--sn-color-border-soft);background:var(--sn-color-bg);min-height:262px;display:grid;align-content:center}
    .meta{display:flex;justify-content:space-between;align-items:baseline;font-size:13px;padding-inline:4px}
    .meta strong{color:#f3f4f8;font-weight:700}
    .meta code{color:#9ca3af;font-size:12px}
    .mini{display:grid;gap:10px}
    .mini-head{display:flex;justify-content:space-between;align-items:center}
    .mini-title{font-weight:700;font-size:15px;color:var(--sn-color-text)}
    .mini-sub{font-size:13px;color:var(--sn-color-text-dim);margin-top:2px}
    .bar{height:6px;border-radius:var(--sn-radius-pill);background:var(--sn-color-surface-hover);overflow:hidden}
    .bar i{display:block;width:68%;height:100%;border-radius:inherit;background:var(--sn-color-btn-primary-bg)}
    .btns{display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap}
    .btns-left{display:flex;gap:6px;align-items:center}
  </style></head><body>
    <div class="grid">
      ${THEMES.map(
        (t) => `<div class="tile">
          <div class="canvas ${t.cls}">
            <div class="sn-card sn-card--md">
              <div class="mini">
                <div class="mini-head">
                  <div>
                    <div class="mini-title">Lição 12</div>
                    <div class="mini-sub">15 exercícios</div>
                  </div>
                  <span class="sn-badge sn-badge--gold sn-badge--soft">+20 XP</span>
                </div>
                <div class="bar"><i aria-hidden="true"></i></div>
                <div class="btns">
                  <div class="btns-left">
                    <span class="sn-badge sn-badge--info sn-badge--solid">Info</span>
                    <button type="button" class="sn-button sn-button--danger sn-button--sm">Sair</button>
                  </div>
                  <div class="btns-left">
                    <button type="button" class="sn-button sn-button--secondary sn-button--sm">Ver</button>
                    <button type="button" class="sn-button sn-button--primary sn-button--sm">Abrir</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="meta"><strong>${t.label}</strong><code>${t.hint}</code></div>
        </div>`,
      ).join("")}
    </div>
  </body></html>`,
  1280,
  720,
  "themes.png",
);

// novos.png: componentes da versão 4, no tema Grafite
const NEWEST = [
  ["DiffViewer", 620, 420],
  ["InlineEdit", 480, 200],
  ["ErrorSummary", 480, 380],
  ["ArtifactCard", 480, 260],
  ["Shortcut", 480, 260],
  ["RelativeTime", 480, 200],
];
const newest = [];
for (const [name, width, height] of NEWEST)
  newest.push([name, await captureStory(storyId(name), { theme: "dark", width, height, rootOnly: true })]);
await renderHtml(
  `<!doctype html><html><head><style>
    *{box-sizing:border-box}
    body{margin:0;width:1280px;height:720px;background:#0c0d14;color:#f3f4f8;font-family:Inter,system-ui,sans-serif;padding:24px 28px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr));gap:16px}
    .item{display:grid;grid-template-rows:minmax(0,1fr) auto;gap:8px;padding:12px;border-radius:14px;background:#131520;border:1px solid rgba(255,255,255,0.09)}
    .frame{border-radius:10px;overflow:hidden;background:#0e0f13;padding:10px;display:grid;place-items:center}
    .frame img{max-width:100%;max-height:100%;object-fit:contain;display:block}
    .cap{font:600 13px/1 ui-monospace,SFMono-Regular,monospace;color:#cbd5e1}
  </style></head><body>
    ${newest.map(([name, src]) => `<div class="item"><div class="frame"><img src="${src}" /></div><div class="cap">&lt;${name} /&gt;</div></div>`).join("")}
  </body></html>`,
  1280,
  720,
  "novos.png",
);

// 4. gallery.png: 6 capturas reais sem corte
await renderHtml(
  `<!doctype html><html><head><style>
    *{box-sizing:border-box}
    body{margin:0;width:1280px;height:720px;background:radial-gradient(900px 500px at 15% 0%, #241022 0%, transparent 55%), #0c0d14;color:#f3f4f8;font-family:Inter,system-ui,sans-serif;padding:24px 28px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr));gap:16px}
    .item{display:grid;grid-template-rows:minmax(0,1fr) auto;gap:8px;padding:12px;border-radius:14px;background:#131520;border:1px solid rgba(255,255,255,0.09)}
    .frame{border-radius:10px;overflow:hidden;background:#0e0f15;padding:10px;display:grid;place-items:center}
    .frame img{width:100%;height:100%;object-fit:contain;display:block}
    .cap{font:600 13px/1 ui-monospace,SFMono-Regular,monospace;color:#cbd5e1}
  </style></head><body>
    <div class="item"><div class="frame"><img src="${shotRouteDark}" /></div><div class="cap">&lt;RouteMap /&gt; · WCAG 1.4.1</div></div>
    <div class="item"><div class="frame"><img src="${shotSunburst}" /></div><div class="cap">&lt;Sunburst /&gt;</div></div>
    <div class="item"><div class="frame"><img src="${shotPix}" /></div><div class="cap">&lt;PixCard /&gt;</div></div>
    <div class="item"><div class="frame"><img src="${shotTimer}" /></div><div class="cap">&lt;TimerCard /&gt;</div></div>
    <div class="item"><div class="frame"><img src="${shotTreemap}" /></div><div class="cap">&lt;Treemap /&gt;</div></div>
    <div class="item"><div class="frame"><img src="${shotBadge}" /></div><div class="cap">&lt;Badge /&gt; · 9 tons</div></div>
  </body></html>`,
  1280,
  720,
  "gallery.png",
);

// 5. blocks.png: 4 blocos prontos com object-fit: contain para não cortar ações ou rodapé
await renderHtml(
  `<!doctype html><html><head><style>
    *{box-sizing:border-box}
    body{margin:0;width:1280px;height:720px;background:radial-gradient(900px 500px at 85% 0%, #1c1438 0%, transparent 55%), #0c0d14;color:#f3f4f8;font-family:Inter,system-ui,sans-serif;padding:24px 28px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr));gap:16px}
    .item{min-width:0;min-height:0;overflow:hidden;display:grid;grid-template-rows:auto minmax(0,1fr);gap:8px;padding:12px;border-radius:14px;background:#131520;border:1px solid rgba(255,255,255,0.1)}
    .head{display:flex;justify-content:space-between;align-items:center;font-size:13px}
    .head strong{color:#f3f4f8}
    .head code{color:#9ca3af;font-size:12px}
    .frame{min-width:0;min-height:0;width:100%;height:100%;border-radius:10px;overflow:hidden;display:grid;place-items:center}
    .frame--dark{background:#0e0f15}
    .frame--light{background:#f8f7fa}
    .frame--aurora{background:#0d091d;padding:6px}
    .frame img{width:auto;height:auto;max-width:100%;max-height:100%;object-fit:contain;display:block}
  </style></head><body>
    <div class="item"><div class="head"><strong>Painel (Dashboard)</strong><code>theme: dark</code></div><div class="frame frame--dark"><img src="${shotPainelDark}" /></div></div>
    <div class="item"><div class="head"><strong>Preços (Pricing)</strong><code>theme: light</code></div><div class="frame frame--light"><img src="${shotBlockPrecos}" /></div></div>
    <div class="item"><div class="head"><strong>Entrar (Login)</strong><code>theme: aurora</code></div><div class="frame frame--aurora"><img src="${shotBlockEntrar}" /></div></div>
    <div class="item"><div class="head"><strong>Checkout com Pix</strong><code>theme: dark</code></div><div class="frame frame--dark"><img src="${shotBlockPix}" /></div></div>
  </body></html>`,
  1280,
  720,
  "blocks.png",
);

// 6. novidades.png: mosaico das peças novas no tema glass
const NEWS = [
  ["LiquidGlass"],
  ["CandlestickChart"],
  ["SankeyChart"],
  ["Kanban", 820],
  ["FunnelChart"],
  ["TaskPlan"],
  ["GanttChart"],
  ["ApprovalCard"],
  ["UptimeBar"],
];
const tiles = [];
for (const [name, width = 640] of NEWS) {
  const shot = await captureStory(storyId(name), { theme: "glass", width, height: 400, rootOnly: true });
  tiles.push(`<figure><div><img src="${shot}" /></div><figcaption>&lt;${name} /&gt;</figcaption></figure>`);
}
await renderHtml(
  `<!doctype html><html><head><style>
    *{box-sizing:border-box}
    body{margin:0;width:1280px;height:900px;background:radial-gradient(900px 520px at 12% 0%, #14264a 0%, transparent 60%), radial-gradient(800px 520px at 92% 100%, #2a1230 0%, transparent 60%), #0a0d15;color:#cbd5e1;font-family:Inter,system-ui,sans-serif;padding:24px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(3,minmax(0,1fr));gap:16px}
    figure{margin:0;min-height:0;display:grid;grid-template-rows:minmax(0,1fr) auto;gap:8px;padding:12px;border-radius:16px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.12);box-shadow:inset 0 1px 0 rgba(255,255,255,0.1),0 18px 40px -22px rgba(0,0,0,0.8)}
    figure div{min-height:0;border-radius:10px;overflow:hidden;display:grid;place-items:center}
    img{width:100%;height:100%;object-fit:contain;display:block}
    figcaption{font:600 13px/1 ui-monospace,SFMono-Regular,monospace}
  </style></head><body>${tiles.join("")}</body></html>`,
  1280,
  900,
  "novidades.png",
);

await browser.close();
srv.close();

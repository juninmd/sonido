#!/usr/bin/env node
// Orçamento de tamanho do pacote (gzip). Falha se algum arquivo passar do limite.
// Mede também o que sobra no app de quem importa só um componente (tree-shaking).
// Pré-requisito: npm run build
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import { build } from "vite";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const KB = 1024;
// Limites com folga de ~15% sobre o tamanho atual. Subir um limite pede motivo no PR.
const BUDGET = {
  // 80 kB: +MediaControls, Lyrics, Captions e AudioClipPlayer (onda 1), com os ícones do transporte.
  // 82 kB: +ActivityCalendar, SortableList, KeyValueList e AnnotatedText (#41), somados à onda de mídia (#39).
  // 83 kB: +i18n de PresenceOrb, SaveIndicator e ScanProgress (#52): 433 testes e ~0,2 kB de mensagens.
  // 92 kB: +rodada vidro, 10 componentes (~5 kB).
  // 96 kB: +ErrorBoundary, StatusBanner, TitleBar, DropOverlay, FacetList e Case3D do games-gallery (~3 kB).
  // 98 kB: +VideoControls e AppHeader, e as props novas de PosterCard, Hero, Card e Text (~0,6 kB).
  // 99 kB: data-slot na raiz de todos os componentes e repasse de ...rest (contrato shadcn, ~0,3 kB gzip).
  // 116 kB: +19 componentes shadcn (Separator, Toggle, AlertDialog, DropdownMenu, ContextMenu, Menubar, HoverCard, NavigationMenu, Resizable, InputOTP...) e aliases.
  // 128 kB: +CodeBlock, TextArea, TagInput, ColorPicker, ToolCallCard e MessageActions e os textos deles em pt/en/es.
  // 143 kB: +ChangeSummary, CommentThread, DecisionInbox, EmailDraft, FilterMenu, GridBackground, LogoMarquee,
  // ProfileMenu, ProgressTracker, ReactionBar, SmartRecommendation, TestimonialWall, ThinkingLoader, TimePicker e TipsPanel.
  // 144 kB: +Tabs composável, anchor positioning no Popover, View Transitions no ThemeSwitcher e pointer events no SortableList (~0,3 kB).
  // 144,5 kB: a divisão de oito componentes grandes em módulos custa ~0,3 kB gzip em nomes e imports extras.
  // 145,5 kB: +useCanvasLoop com IntersectionObserver, reduced-motion ao vivo e DPR relido no resize.
  // 154,5 kB: +18 componentes interativos e de formulário (texto animado, HoldButton, ProgressButton, PromptInput,
  // SignaturePad, PasswordField, DateInput, Compare, Marquee e outros) e os textos deles em pt/en/es (~7,8 kB).
  // 163,5 kB: +13 componentes gráficos e de fluxo (ShaderBackground, AsciiField, Globe, RingCarousel, ScrollStack,
  // ExpandGallery, TiltCard, MarkdownEditor, Countdown, Gauge, Tour, Kanban, ImageCropper) e os textos (~9 kB).
  // 175 kB: +18 componentes (QrCode com codificador próprio, SankeyChart, CandlestickChart, GanttChart,
  // VideoPlayer, CursorTrail, UptimeBar, PinPad, TableOfContents, CoverFlow, Loader, FlipCard, FunnelChart,
  // JsonViewer, ApprovalCard, ContextMeter, Citation, MessageQueue) e os textos em pt/en/es (~10 kB).
  // 176 kB: correções da homologação (foco, dados vazios, teclado) deixaram o pacote em 175,0 kB.
  // 177 kB: +SplitButton, ActionMenu, ShimmerText, SplitFlap e StreakCard (~0,9 kB).
  // 179 kB: +Terminal, SlideButton, EmojiPicker, EventCalendar e BottomNav (~1,8 kB).
  // 182 kB: +DateRangePicker (intervalo no Calendar) e SonidoIcon com 46 traços (~3,5 kB).
  // 182,5 kB: tamanhos, hideTitle e flush no Dialog, fullWidth no Tabs e slot no StatTile (~0,1 kB).
  // 184 kB: correções do QA de uso real (camadas dentro do Dialog, cursor da máscara, CNPJ alfanumérico, ~0,9 kB).
  // 184,5 kB: toast dentro do Dialog, negativos nas barras, agenda por hora e DatePicker com limpar (~0,7 kB).
  // 186 kB: textos que estavam fixos em português agora em pt, en e es, incluindo os 30 emojis, e setas em RTL (~1,2 kB).
  // 188 kB: +ArtifactCard e ArtifactViewer e os textos deles em pt/en/es (~1,7 kB).
  // 192,5 kB: +RelativeTime/formatRelative e +DiffViewer com parser de diff e textos em pt/en/es.
  // 194,5 kB: +InlineEdit com validação, salvamento assíncrono e textos em pt/en/es (~1,1 kB).
  // 195 kB: +Form.Summary ligado ao useForm e registro de campos do Form.Field (~0,3 kB).
  // 196 kB: +useKeepInView (menus dentro da tela) e nuvens pré-pintadas no WeatherSky (~0,6 kB).
  // 197 kB: temas claros completos no ThemeEditor (#270, ~0,5 kB) e curvas do Sparkline (#272, ~0,1 kB).
  "dist/index.js": 197 * KB,
  // 35 kB: +WordWheel, ForceGraph, Lightbox, ScrollProgress e SourceStack (~1,5 kB de CSS).
  // 40 kB: +rodada vidro (Surface, ScrollArea, SegmentedControl, FloatingHeader, Lens, DeviceFrame, BrandReveal,
  // SwipeRow, CardStack, WheelPicker), ~2,5 kB. Quem quer menos usa o CSS por componente.
  // 42 kB: +camadas @layer, escala --sn-z-*, identidade distinta nos temas e tokens completos de botões.
  // 44 kB: +CSS dos 6 componentes do games-gallery (~1,2 kB).
  // 46 kB: +CSS de VideoControls, AppHeader, Stepper, Hero e PosterCard (~0,6 kB).
  // 48 kB: +CSS dos 19 componentes shadcn novos (~1,3 kB gzip).
  // 49 kB: identidade da games-gallery nos temas Grafite e Alvorada e detalhes de Card, SegmentedControl e StatTile (~0,1 kB).
  // 52 kB: +CSS de CodeBlock, TextArea, TagInput, ColorPicker, ToolCallCard e MessageActions (~1,4 kB).
  // 56 kB: +CSS dos outros 15 componentes gratuitos (~2,2 kB).
  // 56,5 kB: paleta em oklch (cada cor tem ~3 caracteres a mais que o hex; +0,2 kB gzip).
  // 57,5 kB: +folha de impressão (@media print na base e em DataTable/CodeBlock/Card).
  // 60,5 kB: +CSS dos mesmos 18 componentes (~2,5 kB).
  // 62,5 kB: +CSS dos mesmos 13 componentes (~1,9 kB).
  // 65,5 kB: +CSS dos mesmos 18 componentes (~2,5 kB).
  // 66 kB: +LiquidGlass, ProgressiveBlur, ActionBar, Conversation e TaskPlan (~0,8 kB).
  // 67 kB: +CSS dos mesmos cinco componentes (~0,9 kB).
  // 68 kB: +CSS dos mesmos cinco componentes (~0,8 kB).
  // 69 kB: vidro líquido (aro especular, pílula deslizante) e portalTransition (~0,4 kB).
  // 71 kB: +temas papel e papel-escuro (dois blocos completos de tokens em oklch, ~1,2 kB).
  // 72 kB: +CSS do RelativeTime e do DiffViewer sobre a base de 71,0 kB.
  // 72,5 kB: botão de fechar da CommandPalette, alvos de toque do Breadcrumb e regras de 48rem/pointer coarse (~0,2 kB).
  // 76,5 kB: microanimações em ~95 componentes (+3,0 kB). A main já estava em 73,3 kB, acima do limite de 72,5.
  // 78,5 kB: movimento nos outros ~55 componentes (+1,5 kB).
  // 79 kB: ajustes de tela estreita e nomes próprios nas classes que colidiam entre componentes (~0,2 kB).
  "dist/sonido.css": 79 * KB,
  // 6,5 kB: idem, os temas em oklch (+0,2 kB).
  // 7,5 kB: +temas papel e papel-escuro (~0,5 kB).
  "dist/tokens.css": 7.5 * KB,
  // 4,7 kB: +3 textos (resizePanels, rangeStart, rangeEnd) em 3 idiomas.
  // 4,5 kB: o Button leva as mensagens pt-BR do SonidoProvider; a rodada vidro somou 13 textos (~0,1 kB).
  // 4,6 kB: +7 textos dos componentes do games-gallery nas mensagens (~0,1 kB).
  // 5,6 kB: +~45 textos dos seis componentes novos em pt/en/es nas mensagens.
  // 6,3 kB: +~28 textos dos 15 componentes da segunda rodada.
  // 6,6 kB: +textos desses componentes nas mensagens pt-BR que o Button carrega (~0,2 kB).
  // 7,1 kB: +textos desses componentes nas mensagens pt-BR que o Button carrega (~0,3 kB).
  // 7,2 kB: +textos do DiffViewer nas mensagens pt-BR que o Button carrega (~0,1 kB).
  // 7,4 kB: +textos do InlineEdit nas mensagens pt-BR que o Button carrega (~0,1 kB).
  "só o Button (JS no app)": 7.4 * KB,
  // CSS por componente: base (tokens dos 10 temas + base + motion em @layer) + Button.
  // 8,2 kB: tokens dos 10 temas em oklch (+0,7 kB sobre 7,3).
  // 8,6 kB: +folha de impressão e scroll-padding/touch-action na base (PRs da série de pesquisas).
  // 9,5 kB: +temas papel e papel-escuro (~0,7 kB).
  // 9,7 kB: +keyframes compartilhados das microanimações em motion.css (~0,2 kB).
  "só o Button (CSS no app)": 9.7 * KB,
};

const gz = (buf) => gzipSync(buf, { level: 9 }).length;
const sizes = {};
for (const f of ["dist/index.js", "dist/sonido.css", "dist/tokens.css"]) sizes[f] = gz(readFileSync(join(ROOT, f)));

// App mínimo que importa só o Button: o resto da biblioteca precisa sumir do bundle.
sizes["só o Button (CSS no app)"] = gz(
  Buffer.concat(["dist/css/base.css", "dist/css/Button.css"].map((f) => readFileSync(join(ROOT, f)))),
);

const dir = mkdtempSync(join(tmpdir(), "sonido-size-"));
try {
  writeFileSync(
    join(dir, "entry.js"),
    `import { Button } from ${JSON.stringify(join(ROOT, "dist/index.js"))};\nexport default Button;\n`,
  );
  const out = await build({
    root: dir,
    logLevel: "silent",
    configFile: false,
    build: {
      write: false,
      minify: true,
      lib: { entry: join(dir, "entry.js"), formats: ["es"], fileName: "app" },
      rollupOptions: { external: [/^react/] },
    },
  });
  const chunk = (Array.isArray(out) ? out[0] : out).output.find((o) => o.type === "chunk");
  sizes["só o Button (JS no app)"] = gz(Buffer.from(chunk.code));
} finally {
  rmSync(dir, { recursive: true, force: true });
}

let failed = false;
const fmt = (n) => `${(n / KB).toFixed(1)} kB`;
for (const [name, size] of Object.entries(sizes)) {
  const limit = BUDGET[name];
  const ok = size <= limit;
  failed ||= !ok;
  console.log(`${ok ? "✓" : "✗"} ${name.padEnd(26)} ${fmt(size).padStart(9)} gzip (limite ${fmt(limit)})`);
}
if (failed) {
  console.error("\nPassou do orçamento de tamanho. Reduza o código ou justifique o novo limite em scripts/size.mjs.");
  process.exit(1);
}

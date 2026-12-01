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
  "dist/index.js": 83 * KB,
  // 35 kB: +WordWheel, ForceGraph, Lightbox, ScrollProgress e SourceStack (~1,5 kB de CSS).
  "dist/sonido.css": 35 * KB,
  "dist/tokens.css": 6 * KB,
  "só o Button (JS no app)": 4 * KB,
  // CSS por componente: base (tokens + base + motion) + Button, no lugar do styles.css inteiro.
  "só o Button (CSS no app)": 6 * KB,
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

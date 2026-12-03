#!/usr/bin/env node
// Servidor estático mínimo para storybook-static (a11y e regressão visual) e para o app de teste (e2e).
// Uso: node scripts/serve-static.mjs [dir] [porta] [--spa]. Com --spa, rota sem arquivo devolve o index.html.
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";

const dir = process.argv[2] ?? "storybook-static";
const port = Number(process.argv[3] ?? 6007);
const spa = process.argv.includes("--spa");
const TYPES = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
};

export const server = createServer((req, res) => {
  let decoded;
  try {
    decoded = decodeURIComponent(new URL(req.url, "http://x").pathname);
  } catch {
    res.writeHead(400).end("bad request");
    return;
  }
  const path = normalize(decoded).replace(/^(\.\.[/\\])+/, "");
  let file = join(dir, path);
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  if (!existsSync(file) && spa && !extname(path)) file = join(dir, "index.html");
  if (!existsSync(file)) {
    res.writeHead(404).end("not found");
    return;
  }
  res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" });
  createReadStream(file).pipe(res);
});
server.listen(port, () => console.log(`http://localhost:${port}`));

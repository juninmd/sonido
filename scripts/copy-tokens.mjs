#!/usr/bin/env node
// Copia o CSS dos tokens para o dist sem depender de `cp`, que não existe no Windows.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
mkdirSync(join(ROOT, "dist"), { recursive: true });
copyFileSync(join(ROOT, "src/tokens/tokens.css"), join(ROOT, "dist/tokens.css"));

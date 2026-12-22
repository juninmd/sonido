/// <reference types="node" />
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = join(import.meta.dirname, "../..");
const doc = readFileSync(join(ROOT, "AGENTS.md"), "utf8");
const scripts = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8")).scripts as Record<string, string>;
const all = (re: RegExp) => [...new Set([...doc.matchAll(re)].map((m) => m[1]))];

// Um mapa errado custa mais ao agente do que nenhum: o que o AGENTS.md cita precisa existir.
describe("AGENTS.md aponta para o que existe", () => {
  it("caminhos citados", () => {
    const paths = all(
      /((?:src|blocks|cli|mcp|scripts|templates|site|visual|e2e|docs|\.storybook|\.claude)\/[\w./-]*)(?![\w./*<-])/g,
    );
    expect(paths.length).toBeGreaterThan(20);
    expect(paths.filter((p) => !existsSync(join(ROOT, p)))).toEqual([]);
  });

  it("scripts npm citados", () => {
    const names = all(/npm run ([\w:-]+)/g);
    expect(names.length).toBeGreaterThan(5);
    expect(names.filter((n) => !scripts[n])).toEqual([]);
  });

  it("workflows citados", () => {
    const files = all(/\b([\w-]+\.yml)\b/g);
    expect(files.length).toBeGreaterThan(0);
    expect(files.filter((f) => !existsSync(join(ROOT, ".github/workflows", f)))).toEqual([]);
  });
});

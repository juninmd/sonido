/// <reference types="node" />
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { beforeEach, describe, expect, it } from "vitest";

const CLI = join(import.meta.dirname, "../../cli/sonido.mjs");

describe("sonido diff e update", () => {
  let dir: string;
  const run = (...args: string[]) => spawnSync(process.execPath, [CLI, ...args], { cwd: dir, encoding: "utf8" });
  const button = () => join(dir, "src/components/ui/Button/Button.tsx");

  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), "sonido-sync-"));
    expect(run("add", "button").status).toBe(0);
  });

  it("o add grava o lock com a versão e um hash por arquivo", () => {
    const lock = JSON.parse(readFileSync(join(dir, "sonido.lock.json"), "utf8"));
    expect(lock.components).toContain("Button");
    expect(Object.keys(lock.files).some((k) => k.endsWith("Button/Button.tsx"))).toBe(true);
  });

  it("sem mudança no pacote, o diff não aponta nada e o update não escreve", () => {
    expect(run("diff", "button").stdout).toContain("Nada para atualizar");
    expect(run("update", "button").stdout).toContain("0 arquivo(s) atualizado(s), 0 pulado(s)");
  });

  it("update restaura o que o pacote gera quando você não editou, mas respeita sua edição", () => {
    // Simula um release novo: o local ficou com o conteúdo antigo registrado no lock.
    const lockPath = join(dir, "sonido.lock.json");
    const original = readFileSync(button(), "utf8");
    const old = `${original}\n// versão antiga\n`;
    writeFileSync(button(), old);
    const lock = JSON.parse(readFileSync(lockPath, "utf8"));
    const key = Object.keys(lock.files).find((k) => k.endsWith("Button/Button.tsx")) as string;

    lock.files[key] = createHash("sha256").update(old).digest("hex").slice(0, 16);
    writeFileSync(lockPath, JSON.stringify(lock));

    expect(run("diff", "button").stdout).toContain("atualização disponível");
    expect(run("update", "button").status).toBe(0);
    expect(readFileSync(button(), "utf8")).toBe(original);

    writeFileSync(button(), `${original}\n// minha edição\n`);
    const skipped = run("update", "button");
    expect(skipped.stdout).toContain("você editou");
    expect(readFileSync(button(), "utf8")).toContain("minha edição");
    expect(run("update", "button", "--force").status).toBe(0);
    expect(readFileSync(button(), "utf8")).toBe(original);
  });

  it("arquivo apagado volta no update e nome inexistente sai com erro", () => {
    const original = readFileSync(button(), "utf8");
    rmSync(button());
    expect(run("update", "button").status).toBe(0);
    expect(readFileSync(button(), "utf8")).toBe(original);
    expect(run("diff", "nao-existe").status).toBe(1);
  });

  it("componente copiado com --dir é conferido naquela pasta, sem criar cópia na pasta padrão", () => {
    const add = run("add", "kbd", "--dir", "src/ds");
    expect(add.stdout).toContain('from "./src/ds/Kbd"');
    expect(run("diff").stdout).toContain("Nada para atualizar");
    expect(run("update").status).toBe(0);
    expect(existsSync(join(dir, "src/ds/Kbd/Kbd.tsx"))).toBe(true);
    expect(existsSync(join(dir, "src/components/ui/Kbd"))).toBe(false);
  });
});

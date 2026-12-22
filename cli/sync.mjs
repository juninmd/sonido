// Registro do que o `sonido add` copiou, para o `diff` e o `update` saberem o que você editou.
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

export const LOCK_FILE = "sonido.lock.json";

export const sha = (text) => createHash("sha256").update(text).digest("hex").slice(0, 16);

export function readLock(cwd) {
  const f = join(cwd, LOCK_FILE);
  const empty = { version: null, components: [], files: {}, dirs: {} };
  if (!existsSync(f)) return empty;
  try {
    const c = JSON.parse(readFileSync(f, "utf8"));
    return { ...empty, ...c, files: { ...c.files }, dirs: { ...c.dirs } };
  } catch {
    return empty;
  }
}

export function writeLock(cwd, lock) {
  const files = Object.fromEntries(Object.entries(lock.files).sort(([a], [b]) => a.localeCompare(b)));
  const components = [...new Set(lock.components)].sort();
  writeFileSync(join(cwd, LOCK_FILE), `${JSON.stringify({ ...lock, components, files }, null, 2)}\n`);
}

/**
 * Compara o arquivo local com o que o pacote geraria hoje (`next`) e com o hash gravado no `add` (`base`).
 * - igual: já é o que o pacote gera
 * - atualizar: você não mexeu, o pacote mudou
 * - editado: você mexeu; o update não sobrescreve sem --force
 * - sem-registro: copiado antes do lock; não dá para saber se foi editado
 * - ausente: o arquivo não existe mais
 */
export function classify({ local, next, base }) {
  if (local === null) return "ausente";
  if (local === next) return "igual";
  if (base === undefined) return "sem-registro";
  return sha(local) === base ? "atualizar" : "editado";
}

/** Diff unificado via `git diff --no-index`; `null` se o git não estiver disponível. */
export function unifiedDiff(local, next, name) {
  const dir = mkdtempSync(join(tmpdir(), "sonido-diff-"));
  try {
    const a = join(dir, "local");
    const b = join(dir, "pacote");
    writeFileSync(a, local ?? "");
    writeFileSync(b, next);
    const r = spawnSync("git", ["diff", "--no-index", "--no-color", "--", a, b], { encoding: "utf8" });
    if (r.error || !r.stdout) return null;
    const body = r.stdout.split("\n").slice(4).join("\n").trimEnd();
    return `--- ${name} (seu)\n+++ ${name} (pacote)\n${body}`;
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

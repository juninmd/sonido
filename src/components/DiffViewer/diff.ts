/** Linha de um diff unificado. `meta` cobre avisos como "No newline at end of file". */
export type DiffLineKind = "context" | "add" | "del" | "meta";

export interface DiffLine {
  kind: DiffLineKind;
  /** Conteúdo sem o prefixo de sinal (`+`, `-` ou espaço). */
  content: string;
  /** Número na versão antiga, quando a linha existe nela. */
  oldNumber?: number;
  /** Número na versão nova, quando a linha existe nela. */
  newNumber?: number;
}

export interface DiffHunk {
  /** Cabeçalho `@@ -a,b +c,d @@` como veio no diff. */
  header: string;
  lines: DiffLine[];
}

export interface DiffFile {
  /** Caminho exibido: o novo, ou o antigo quando o arquivo foi removido. */
  path: string;
  oldPath?: string;
  newPath?: string;
  hunks: DiffHunk[];
  additions: number;
  deletions: number;
  binary: boolean;
}

export interface DiffTotals {
  additions: number;
  deletions: number;
  files: number;
}

function pathFromHeader(raw: string, prefix: "a/" | "b/"): string | undefined {
  let value = raw.split("\t")[0]?.trim() ?? "";
  if (value.startsWith('"') && value.endsWith('"')) value = value.slice(1, -1);
  if (!value || value === "/dev/null") return undefined;
  return value.startsWith(prefix) ? value.slice(prefix.length) : value;
}

function pathFromGitHeader(raw: string): string | undefined {
  const quoted = raw.match(/ b\/(.+)$/);
  if (quoted) return quoted[1].replace(/^"|"$/g, "");
  const at = raw.indexOf(" b/");
  if (at >= 0) return raw.slice(at + 3);
  const parts = raw.trim().split(" ");
  return parts.length >= 2 ? parts[parts.length - 1].replace(/^b\//, "") : raw.trim() || undefined;
}

/**
 * Lê um diff no formato unificado (um ou vários arquivos) em estrutura pronta para exibir.
 * Ignora cabeçalhos de metadados do git e contabiliza adições/remoções por arquivo.
 */
export function parseUnifiedDiff(diff: string): DiffFile[] {
  const files: DiffFile[] = [];
  if (!diff) return files;
  const rawLines = diff.replace(/\r\n?/g, "\n").split("\n");
  if (rawLines.length > 0 && rawLines[rawLines.length - 1] === "") rawLines.pop();

  let current: DiffFile | null = null;
  let gitPath: string | undefined;
  let hunk: DiffHunk | null = null;
  let oldRemaining = 0;
  let newRemaining = 0;
  let oldNumber = 0;
  let newNumber = 0;
  let hasFileContent = false;

  const flush = () => {
    if (!current) return;
    const path = current.newPath ?? current.oldPath ?? gitPath ?? current.path;
    current.path = path || "diff";
    if (hasFileContent || current.hunks.length > 0 || current.binary) files.push(current);
    current = null;
    gitPath = undefined;
    hasFileContent = false;
  };

  const startFile = (path?: string) => {
    flush();
    current = {
      path: path ?? "diff",
      hunks: [],
      additions: 0,
      deletions: 0,
      binary: false,
    };
    hasFileContent = true;
  };

  const ensureFile = () => {
    if (!current) startFile();
    return current as DiffFile;
  };

  const hunkPattern = /^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/;

  for (const line of rawLines) {
    if (line.startsWith("diff --git ")) {
      hunk = null;
      gitPath = pathFromGitHeader(line.slice("diff --git ".length));
      startFile(gitPath);
      continue;
    }

    if (hunk && (oldRemaining > 0 || newRemaining > 0)) {
      if (line.startsWith("\\")) {
        hunk.lines.push({ kind: "meta", content: line.slice(1).trim() });
        continue;
      }
      const sign = line[0];
      if (sign === "+") {
        const file = ensureFile();
        hunk.lines.push({ kind: "add", content: line.slice(1), newNumber });
        newNumber += 1;
        newRemaining -= 1;
        file.additions += 1;
        continue;
      }
      if (sign === "-") {
        const file = ensureFile();
        hunk.lines.push({ kind: "del", content: line.slice(1), oldNumber });
        oldNumber += 1;
        oldRemaining -= 1;
        file.deletions += 1;
        continue;
      }
      if (sign === " " || line === "") {
        ensureFile();
        hunk.lines.push({
          kind: "context",
          content: line === "" ? "" : line.slice(1),
          oldNumber,
          newNumber,
        });
        oldNumber += 1;
        newNumber += 1;
        oldRemaining -= 1;
        newRemaining -= 1;
        continue;
      }
      // Contagem do cabeçalho não bateu: encerra o hunk e relê a linha como metadado.
      hunk = null;
    }

    if (hunk) {
      if (line.startsWith("\\")) {
        hunk.lines.push({ kind: "meta", content: line.slice(1).trim() });
        continue;
      }
      hunk = null;
    }

    if (line.startsWith("--- ")) {
      const file = ensureFile();
      if (file.hunks.length > 0 || file.binary) {
        startFile();
      }
      const next = ensureFile();
      const oldPath = pathFromHeader(line.slice(4), "a/");
      next.oldPath = oldPath;
      continue;
    }
    if (line.startsWith("+++ ")) {
      const file = ensureFile();
      const newPath = pathFromHeader(line.slice(4), "b/");
      file.newPath = newPath;
      continue;
    }

    const hunkMatch = line.match(hunkPattern);
    if (hunkMatch) {
      const file = ensureFile();
      oldNumber = Number(hunkMatch[1]);
      oldRemaining = hunkMatch[2] === undefined ? 1 : Number(hunkMatch[2]);
      newNumber = Number(hunkMatch[3]);
      newRemaining = hunkMatch[4] === undefined ? 1 : Number(hunkMatch[4]);
      hunk = { header: line, lines: [] };
      file.hunks.push(hunk);
      continue;
    }

    if (line.startsWith("Binary files ") || line === "GIT binary patch") {
      const file = ensureFile();
      file.binary = true;
    }
  }

  flush();
  return files;
}

/** Soma adições, remoções e arquivos de uma lista já interpretada. */
export function diffTotals(files: DiffFile[]): DiffTotals {
  return files.reduce<DiffTotals>(
    (acc, file) => ({
      additions: acc.additions + file.additions,
      deletions: acc.deletions + file.deletions,
      files: acc.files + 1,
    }),
    { additions: 0, deletions: 0, files: 0 },
  );
}

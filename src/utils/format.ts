/**
 * Formatadores pt-BR (faxina): bytes, contagens, idade e tempo decorrido.
 * Todos aceitam `locale` para usar fora do Brasil.
 */
const UNITS = ["B", "KB", "MB", "GB", "TB", "PB"];

const digitsFor = (v: number, i: number) => (v >= 100 || i === 0 ? 0 : v >= 10 ? 1 : 2);

/** 1536 → "1,5 KB". Base 1024; 1023,99 KB sobe para "1 MB" em vez de "1.024 KB". */
export function formatBytes(bytes: number, locale = "pt-BR"): string {
  if (bytes === Infinity) return "∞";
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
  let i = Math.min(Math.max(Math.floor(Math.log(bytes) / Math.log(1024)), 0), UNITS.length - 1);
  let v = bytes / 1024 ** i;
  if (i < UNITS.length - 1 && Math.round(v) >= 1024) {
    i += 1;
    v = bytes / 1024 ** i;
  }
  return `${v.toLocaleString(locale, { maximumFractionDigits: digitsFor(v, i) })} ${UNITS[i]}`;
}

/** Separa número e unidade ("12,4", "GB") para estilizar cada parte. */
export function splitBytes(bytes: number, locale = "pt-BR"): [string, string] {
  const [n, u = ""] = formatBytes(bytes, locale).split(" ");
  return [n, u];
}

/** 1240 → "1,2 mil"; 2_500_000 → "2,5 mi". */
export function formatCount(n: number, locale = "pt-BR"): string {
  // Uma taxa calculada (itens/s com 0 s decorridos) pode chegar aqui como NaN ou infinito.
  if (Number.isNaN(n)) return "0";
  if (!Number.isFinite(n)) return n > 0 ? "∞" : "-∞";
  // Fora do português, "mil" e "mi" dão lugar às abreviações do próprio idioma (1.2K, 1,2 M).
  if (!locale.startsWith("pt")) return n.toLocaleString(locale, { notation: "compact", maximumFractionDigits: 1 });
  const one = (x: number) => x.toLocaleString(locale, { maximumFractionDigits: 1 });
  const a = Math.abs(n);
  const sign = n < 0 && Math.round(a) > 0 ? "-" : "";
  if (a >= 1e6 || Math.round((a / 1e3) * 10) / 10 >= 1000) return `${sign}${one(a / 1e6)} mi`;
  // Arredonda antes de escolher a unidade: 999,6 vira "1 mil", não "1.000".
  if (Math.round(a) >= 1e3) return `${sign}${one(a / 1e3)} mil`;
  return `${sign}${Math.round(a).toLocaleString(locale)}`;
}

const AGE: [number, string, string][] = [
  [31536000, "ano", "anos"],
  [2592000, "mês", "meses"],
  [86400, "dia", "dias"],
  [3600, "hora", "horas"],
  [60, "minuto", "minutos"],
];

/** Data (Date ou epoch em ms) → "há 3 dias". Sem data → "—". */
export function formatAge(date: Date | number | null | undefined, now: number = Date.now()): string {
  if (date == null) return "—";
  const ms = typeof date === "number" ? date : date.getTime();
  if (!Number.isFinite(ms)) return "—";
  const secs = Math.max(0, (now - ms) / 1000);
  for (const [unit, one, many] of AGE) {
    const v = Math.floor(secs / unit);
    if (v >= 1) return `há ${v} ${v === 1 ? one : many}`;
  }
  return "agora";
}

/**
 * Data (Date, epoch em ms ou ISO) → tempo relativo no idioma: "agora", "há 3 dias", "em 2 horas".
 * Usa `Intl.RelativeTimeFormat` com `numeric: "auto"` (ontem, amanhã) e escolhe a maior unidade
 * que não chegue a estourar a próxima; data inválida → "—".
 */
export function formatRelative(
  date: Date | string | number | null | undefined,
  now: number = Date.now(),
  locale = "pt-BR",
): string {
  if (date == null) return "—";
  const ms = typeof date === "number" ? date : typeof date === "string" ? Date.parse(date) : date.getTime();
  if (!Number.isFinite(ms) || !Number.isFinite(now)) return "—";
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
  const diff = (ms - now) / 1000;
  const abs = Math.abs(diff);
  if (abs < 45) return rtf.format(0, "second");
  const minutes = Math.round(diff / 60);
  if (Math.abs(minutes) < 60) return rtf.format(minutes, "minute");
  const hours = Math.round(diff / 3600);
  if (Math.abs(hours) < 24) return rtf.format(hours, "hour");
  const days = Math.round(diff / 86400);
  if (Math.abs(days) < 7) return rtf.format(days, "day");
  const weeks = Math.round(diff / 604800);
  if (Math.abs(weeks) < 4) return rtf.format(weeks, "week");
  const months = Math.round(diff / 2592000);
  if (Math.abs(months) < 12) return rtf.format(months, "month");
  return rtf.format(Math.round(diff / 31536000), "year");
}

/** Segundos → "4:05" ou "1:02:05". */
export function formatElapsed(secs: number): string {
  const s = Number.isFinite(secs) ? Math.max(0, Math.floor(secs)) : 0;
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = String(s % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${r}` : `${m}:${r}`;
}

/** Último trecho de um caminho Windows ou Unix. */
export function baseName(path: string): string {
  const parts = path.split(/[\\/]/).filter(Boolean);
  return parts[parts.length - 1] ?? path;
}

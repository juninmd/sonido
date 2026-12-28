export const pad = (n: number) => String(n).padStart(2, "0");

export function toMinutes(raw: string | null | undefined): number | null {
  if (!raw) return null;
  const m = raw.trim().match(/^(\d{1,2}):(\d{2})$/);
  if (!m) return null;
  const h = Number(m[1]);
  const min = Number(m[2]);
  if (h > 23 || min > 59) return null;
  return h * 60 + min;
}

export function toHHMM(mins: number): string {
  return `${pad(Math.floor(mins / 60))}:${pad(mins % 60)}`;
}

export function formatTime(mins: number, locale: string, cycle: 12 | 24): string {
  return new Intl.DateTimeFormat(locale, {
    hour: "numeric",
    minute: "2-digit",
    // `hour12` segue o idioma: 12:30 PM em inglês, 午後0:30 em japonês. Fixar "h11" escrevia 0:30 PM.
    ...(cycle === 12 ? { hour12: true } : { hourCycle: "h23" }),
  }).format(new Date(2000, 0, 1, 0, mins));
}

/** O Intl troca o tipo de espaço em "a. m." conforme o formato; para comparar, todos viram espaço comum. */
const plainSpaces = (text: string) => text.replace(/\s/g, " ");

export function dayPeriodWords(locale: string): { am: string; pm: string } {
  const fmt = new Intl.DateTimeFormat(locale, { hour: "numeric", hourCycle: "h12" });
  const word = (hour: number) =>
    plainSpaces(
      fmt.formatToParts(new Date(2000, 0, 1, hour)).find((p) => p.type === "dayPeriod")?.value ?? "",
    ).toLowerCase();
  return { am: word(9), pm: word(21) };
}

/** Entende "9", "930", "9:30 pm", "21.30" e as palavras AM/PM do locale. */
export function parseTyped(raw: string, locale: string): number | null {
  let text = plainSpaces(raw).trim().toLowerCase();
  if (!text) return null;
  const words = dayPeriodWords(locale);
  let period: "am" | "pm" | null = null;
  const suffix = text.match(/(am|pm|a\.m\.|p\.m\.)\.?\s*$/);
  if (suffix) {
    const s = suffix[1].replace(/\./g, "");
    period = s === "pm" ? "pm" : "am";
    text = text.slice(0, suffix.index).trim();
  } else if (words.am && text.endsWith(words.am)) {
    period = "am";
    text = text.slice(0, -words.am.length).trim();
  } else if (words.pm && text.endsWith(words.pm)) {
    period = "pm";
    text = text.slice(0, -words.pm.length).trim();
  } else if (words.am && text.startsWith(words.am)) {
    period = "am";
    text = text.slice(words.am.length).trim();
  } else if (words.pm && text.startsWith(words.pm)) {
    period = "pm";
    text = text.slice(words.pm.length).trim();
  }
  text = text.replace(/^(\d{1,2})\.(\d{2})$/, "$1:$2");

  let hour: number;
  let minute = 0;
  const colon = text.match(/^(\d{1,2}):(\d{2})$/);
  if (colon) {
    hour = Number(colon[1]);
    minute = Number(colon[2]);
  } else if (/^\d{1,2}$/.test(text)) {
    hour = Number(text);
  } else if (/^\d{3}$/.test(text)) {
    hour = Number(text[0]);
    minute = Number(text.slice(1));
  } else if (/^\d{4}$/.test(text)) {
    hour = Number(text.slice(0, 2));
    minute = Number(text.slice(2));
  } else {
    return null;
  }
  if (minute > 59) return null;
  if (period) {
    // 12 e 0 são a mesma hora: o inglês escreve 12:30 PM, o japonês, 午後0:30.
    if (hour > 12) return null;
    hour = (hour % 12) + (period === "pm" ? 12 : 0);
  } else if (hour > 23) {
    return null;
  }
  return hour * 60 + minute;
}

export function resolveCycle(hourCycle: 12 | 24 | undefined, locale: string): 12 | 24 {
  if (hourCycle) return hourCycle;
  // Sem pedir a hora, `hourCycle` vem vazio e todo idioma viraria 24 horas.
  const resolved = new Intl.DateTimeFormat(locale, { hour: "numeric" }).resolvedOptions().hourCycle;
  return resolved === "h11" || resolved === "h12" ? 12 : 24;
}

/** Horários da lista; abre o passo quando o intervalo teria mais de 288 itens. */
export function buildOptions(start: number, end: number, step: number): number[] {
  const effStep = Math.max(step, Math.ceil((end - start + 1) / 288));
  const list: number[] = [];
  for (let t = start; t <= end; t += effStep) list.push(t);
  if (list[list.length - 1] !== end) list.push(end);
  return list;
}

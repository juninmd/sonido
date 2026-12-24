import { type TimeHTMLAttributes, useEffect, useState } from "react";
import { cx } from "../../utils/cx";
import { formatRelative } from "../../utils/format";
import { useSonido } from "../SonidoProvider";
import "./RelativeTime.css";

export interface RelativeTimeProps extends Omit<TimeHTMLAttributes<HTMLTimeElement>, "children" | "dateTime"> {
  /** Instante mostrado: `Date`, epoch em ms ou texto ISO. */
  date: Date | string | number;
  /** Relógio fixo em ms (testes e renderização no servidor). Sem ele, o componente atualiza sozinho. */
  now?: number;
  /** Intervalo de atualização em ms. `0` desliga o relógio. Padrão `30000`. */
  refresh?: number;
  /** Idioma BCP 47 do texto relativo. Sem ele, usa o locale do `SonidoProvider`. */
  locale?: string;
  /** Texto quando a data é inválida. Padrão `—`. */
  fallback?: string;
  /** Dica ao passar o mouse. Padrão é a data absoluta no idioma. */
  title?: string;
}

const toMs = (date: Date | string | number) =>
  typeof date === "number" ? date : typeof date === "string" ? Date.parse(date) : date.getTime();

const absoluteLabel = (date: Date, locale: string) => {
  try {
    return new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short" }).format(date);
  } catch {
    return date.toISOString();
  }
};

/** Data com tempo relativo vivo ("há 3 minutos", "em 2 horas") em `<time>`, com a data absoluta na dica. */
export function RelativeTime({
  date,
  now,
  refresh = 30_000,
  locale,
  fallback = "—",
  title,
  className,
  ...rest
}: RelativeTimeProps) {
  const config = useSonido();
  const lang = locale ?? config.locale;
  const ms = toMs(date);
  const valid = Number.isFinite(ms);
  const fixed = now !== undefined;
  const [clock, setClock] = useState(() => now ?? Date.now());

  useEffect(() => {
    if (fixed || refresh <= 0) return;
    const id = setInterval(() => setClock(Date.now()), refresh);
    return () => clearInterval(id);
  }, [fixed, refresh]);

  useEffect(() => {
    if (!fixed && Number.isFinite(ms)) setClock(Date.now());
  }, [ms, fixed]);

  const current = fixed ? now : clock;
  const label = valid ? formatRelative(ms, current, lang) : fallback;
  const hint = title ?? (valid ? absoluteLabel(new Date(ms), lang) : fallback);

  return (
    <time
      data-slot="relative-time"
      dateTime={valid ? new Date(ms).toISOString() : undefined}
      title={hint}
      // O servidor e o navegador calculam em instantes diferentes.
      suppressHydrationWarning
      className={cx("sn-relative-time", className)}
      {...rest}
    >
      {label}
    </time>
  );
}

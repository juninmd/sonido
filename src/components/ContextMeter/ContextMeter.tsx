import type { HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import { seriesTone, type Tone, toneVar } from "../../utils/tone";
import { useSonido } from "../SonidoProvider";
import "./ContextMeter.css";

export interface ContextPart {
  label: string;
  tokens: number;
  tone?: Tone;
}

export interface ContextMeterProps extends HTMLAttributes<HTMLDivElement> {
  /** O que está ocupando a janela de contexto. */
  parts: ContextPart[];
  /** Tamanho da janela, em tokens. */
  limit: number;
}

/** Quanto da janela de contexto do modelo está ocupado, e por quê. */
export function ContextMeter({ parts, limit, className, ...rest }: ContextMeterProps) {
  const { locale, messages } = useSonido();
  const used = parts.reduce((sum, p) => sum + p.tokens, 0);
  const compact = new Intl.NumberFormat(locale, { notation: "compact", maximumFractionDigits: 1 });
  const share = limit > 0 ? used / limit : 0;
  const percent = new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 0 }).format(share);
  const summary = messages.tokensUsed(compact.format(used), compact.format(limit), percent);
  return (
    <div
      data-slot="context-meter"
      className={cx("sn-context", share >= 0.9 && "sn-context--full", className)}
      {...rest}
    >
      <p className="sn-context__summary">{summary}</p>
      <div className="sn-context__bar" aria-hidden="true">
        {parts.map((p, i) => (
          <span
            key={p.label}
            style={{
              width: `${(p.tokens / Math.max(limit, used, 1)) * 100}%`,
              background: toneVar(seriesTone(i, p.tone)),
            }}
          />
        ))}
      </div>
      <ul className="sn-context__legend">
        {parts.map((p, i) => (
          <li key={p.label}>
            <span
              className="sn-context__dot"
              style={{ background: toneVar(seriesTone(i, p.tone)) }}
              aria-hidden="true"
            />
            {p.label} {compact.format(p.tokens)}
          </li>
        ))}
      </ul>
    </div>
  );
}

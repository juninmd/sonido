import type { HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import { type Tone, toneVar } from "../../utils/tone";
import { useSonido } from "../SonidoProvider";
import "./Loader.css";

export interface LoaderProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "dots" | "bars" | "morph" | "orbit";
  tone?: Tone;
  /** Texto para leitor de tela. Padrão: "Carregando…". */
  label?: string;
}

/** Indicador de espera com mais presença que o `Spinner`. Com movimento reduzido, fica parado. */
export function Loader({ variant = "dots", tone = "accent", label, className, style, ...rest }: LoaderProps) {
  const { messages } = useSonido();
  return (
    <span
      data-slot="loader"
      role="status"
      className={cx("sn-loader", `sn-loader--${variant}`, className)}
      style={{ color: toneVar(tone), ...style }}
      {...rest}
    >
      <span className="sn-loader__art" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span className="sn-visually-hidden">{label ?? messages.loading}</span>
    </span>
  );
}

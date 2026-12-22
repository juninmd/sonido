import type { CSSProperties, HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import "./LiveBadge.css";
import { useSonido } from "../SonidoProvider";

export interface LiveBadgeProps extends Omit<HTMLAttributes<HTMLElement>, "className"> {
  /** Ao vivo: ponto vermelho pulsando. */
  live?: boolean;
  label?: string;
  offLabel?: string;
  className?: string;
}

/** Selo "AO VIVO" com o ponto de tally (treta-aovivo / eleicoes-radar). */
export function LiveBadge({
  live = true,
  label: labelProp,
  offLabel: offLabelProp,
  className,
  ...rest
}: LiveBadgeProps) {
  const { messages: msg } = useSonido();
  const label = labelProp ?? msg.live;
  const offLabel = offLabelProp ?? msg.stopped;
  return (
    <span data-slot="live-badge" {...rest} className={cx("sn-live", className)} data-live={live || undefined}>
      <i aria-hidden />
      {live ? label : offLabel}
    </span>
  );
}

export interface EqualizerProps extends Omit<HTMLAttributes<HTMLElement>, "color" | "className"> {
  /** Cor das barras (ex.: cor de quem fala). */
  color?: string;
  /** Ativo = barras dançando; parado = barras baixas visíveis. */
  active?: boolean;
  label?: string;
  className?: string;
}

/** Indicador de fala (onda de 4 barras) do treta-aovivo; com reduced-motion as barras ficam paradas, não somem. */
export function Equalizer({ color, active = true, label, className, ...rest }: EqualizerProps) {
  return (
    // biome-ignore lint/a11y/useAriaPropsSupportedByRole: aria-label só é passado junto com role="img"
    <span
      data-slot="equalizer"
      {...rest}
      className={cx("sn-eq", className)}
      data-active={active || undefined}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      style={{ ...rest.style, ...(color && { "--sn-eq": color }) } as CSSProperties}
    >
      <span />
      <span />
      <span />
      <span />
    </span>
  );
}

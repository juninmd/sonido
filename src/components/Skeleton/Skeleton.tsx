import type { HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import "./Skeleton.css";
import { useSonido } from "../SonidoProvider";

export type SkeletonShape = "text" | "poster" | "wide" | "square";

export interface SkeletonProps extends Omit<HTMLAttributes<HTMLElement>, "className"> {
  /** Texto anunciado aos leitores de tela. */
  label?: string;
  rows?: number;
  /** Mostra um bloco de mídia (capa/avatar) à esquerda. */
  media?: boolean;
  /**
   * Desenha só um bloco de mídia no formato pedido, sem linhas de texto. `poster` (2:3) e `wide`
   * (16:9) reservam o lugar de capas em prateleiras e grades.
   */
  shape?: SkeletonShape;
  className?: string;
}

/** Placeholder com brilho enquanto o conteúdo carrega. */
export function Skeleton({
  label: labelProp,
  rows = 3,
  media = false,
  shape = "text",
  className,
  ...rest
}: SkeletonProps) {
  const { messages: msg } = useSonido();
  const label = labelProp ?? msg.loading;
  if (shape !== "text") {
    return (
      <div
        data-slot="skeleton"
        {...rest}
        role="status"
        aria-busy="true"
        className={cx("sn-skeleton", "sn-skeleton--shape", className)}
      >
        <span className="sn-visually-hidden">{label}</span>
        <div className={cx("sn-skeleton__media", "sn-shimmer", `sn-skeleton__media--${shape}`)} />
      </div>
    );
  }
  return (
    <div data-slot="skeleton" {...rest} role="status" aria-busy="true" className={cx("sn-skeleton", className)}>
      <span className="sn-visually-hidden">{label}</span>
      {media && <div className="sn-skeleton__media sn-shimmer" />}
      <div className="sn-skeleton__rows">
        {Array.from({ length: rows }, (_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: linhas estáticas
          <div key={i} className="sn-skeleton__row sn-shimmer" style={{ width: `${100 - ((i * 17) % 45)}%` }} />
        ))}
      </div>
    </div>
  );
}

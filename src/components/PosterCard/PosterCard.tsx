import type { HTMLAttributeReferrerPolicy, ReactNode } from "react";
import { cx } from "../../utils/cx";
import { Artwork } from "../Artwork/Artwork";
import "./PosterCard.css";

export interface PosterCardProps {
  /** Nome do título; vira o rótulo acessível do cartão. */
  title: string;
  /** Arte principal. Sem ela, fica o gradiente com as iniciais do título. */
  src?: string;
  /** Artes de reserva, tentadas em ordem quando a anterior falha. */
  fallbackSrc?: string | string[];
  /** Linha de fatos abaixo do nome (ano, temporada, duração). */
  meta?: ReactNode;
  /** Selo sobre a arte (ex.: "novo", "dublado"). */
  badge?: ReactNode;
  /** Nota 0–10, exibida como pílula no pé da arte. */
  score?: number | null;
  /** Progresso 0–1 de "continuar assistindo"; desenha a barra no pé da arte. */
  progress?: number;
  /** Já assistido: esmaece a arte. */
  watched?: boolean;
  /** Rótulo que explica o estado esmaecido a quem usa leitor de tela. */
  watchedLabel?: string;
  /** Destino do cartão. Sem `href`, o cartão é um botão que chama `onOpen`. */
  href?: string;
  /** Ação de abertura quando não há `href`. */
  onOpen?: () => void;
  /** Rótulo da barra de progresso; padrão é o título. */
  progressLabel?: string;
  /** Proporção da arte. `wide` serve para "continuar assistindo". */
  ratio?: "poster" | "wide";
  /** Repassado ao `<img>`, ex.: `"no-referrer"` para CDNs que bloqueiam hotlink. */
  referrerPolicy?: HTMLAttributeReferrerPolicy;
  className?: string;
}

const clamp01 = (value: number): number => Math.min(1, Math.max(0, value));

/**
 * Cartão de mídia: arte com selo, nota e progresso, mais nome e fatos. É o tijolo de prateleiras
 * (`MediaShelf`) e grades de catálogo; aceita `href` (link) ou `onOpen` (botão).
 */
export function PosterCard({
  title,
  src,
  fallbackSrc,
  meta,
  badge,
  score,
  progress,
  watched = false,
  watchedLabel,
  href,
  onOpen,
  progressLabel,
  ratio = "poster",
  referrerPolicy,
  className,
}: PosterCardProps) {
  const percent = progress === undefined ? undefined : Math.round(clamp01(progress) * 100);
  const content = (
    <>
      <span className="sn-poster-card__art">
        <Artwork
          title={title}
          src={src}
          fallbackSrc={fallbackSrc}
          ratio={ratio}
          decorative
          referrerPolicy={referrerPolicy}
        />
        {watched && <span className="sn-poster-card__veil" aria-hidden />}
        {badge && <span className="sn-poster-card__badge">{badge}</span>}
        {typeof score === "number" && (
          <span className="sn-poster-card__score" aria-hidden>
            ★ {score.toFixed(1)}
          </span>
        )}
        {percent !== undefined && (
          <span
            className="sn-poster-card__progress"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
            aria-label={progressLabel ?? title}
          >
            <span className="sn-poster-card__progress-fill" style={{ inlineSize: `${percent}%` }} />
          </span>
        )}
      </span>
      <span className="sn-poster-card__body">
        <span className="sn-poster-card__title">{title}</span>
        {meta && <span className="sn-poster-card__meta">{meta}</span>}
        {watched && watchedLabel && <span className="sn-visually-hidden"> · {watchedLabel}</span>}
      </span>
    </>
  );
  const rootClass = cx("sn-poster-card", `sn-poster-card--${ratio}`, watched && "sn-poster-card--watched", className);
  // Sem aria-label: o nome vem do texto visível (WCAG 2.5.3, rótulo no nome), e "assistido" entra oculto.

  if (href) {
    return (
      <a className={rootClass} href={href} data-watched={watched || undefined}>
        {content}
      </a>
    );
  }
  if (onOpen) {
    return (
      <button className={rootClass} type="button" onClick={onOpen} data-watched={watched || undefined}>
        {content}
      </button>
    );
  }
  return (
    <div className={rootClass} data-watched={watched || undefined}>
      {content}
    </div>
  );
}

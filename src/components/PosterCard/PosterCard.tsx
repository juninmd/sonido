import type { HTMLAttributeReferrerPolicy, HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import { Artwork } from "../Artwork/Artwork";
import "./PosterCard.css";

export interface PosterCardProps extends Omit<HTMLAttributes<HTMLElement>, "title" | "className"> {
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
  /** Posição no Top 10 (1 a 10): numeral grande sobreposto ao canto da arte. */
  rank?: number;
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
  /**
   * Modo seleção: a caixa de marcação nativa fica no canto da arte e o cartão inteiro alterna a marca.
   * Não abre o item; `href` e `onOpen` são ignorados enquanto ele está ativo.
   */
  selectable?: boolean;
  /** Estado marcado do modo seleção (controlado). */
  selected?: boolean;
  /** Chamado com o novo estado quando a pessoa marca ou desmarca o cartão. */
  onSelectedChange?: (selected: boolean) => void;
  /**
   * Botões de ação abaixo da capa (ex.: marcar como visto, remover). Ficam sempre visíveis, sem hover,
   * e nunca aninham dentro do link ou botão do cartão.
   */
  actions?: ReactNode;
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
 * Cartão de mídia: arte com selo, nota, progresso e número de ranking, mais nome, fatos e ações. É o tijolo
 * de prateleiras (`MediaShelf`) e grades; aceita `href` (link), `onOpen` (botão) ou `selectable` (marcação).
 */
export function PosterCard({
  title,
  src,
  fallbackSrc,
  meta,
  badge,
  score,
  rank,
  progress,
  watched = false,
  watchedLabel,
  href,
  onOpen,
  selectable = false,
  selected = false,
  onSelectedChange,
  actions,
  progressLabel,
  ratio = "poster",
  referrerPolicy,
  className,
  ...rest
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
        {rank !== undefined && <span className="sn-poster-card__rank">{rank}</span>}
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
  const base = cx(
    "sn-poster-card",
    `sn-poster-card--${ratio}`,
    watched && "sn-poster-card--watched",
    selected && "sn-poster-card--selected",
    selectable && "sn-poster-card--selectable",
    rank !== undefined && "sn-poster-card--ranked",
  );
  // Com ações, a classe do chamador vai para o invólucro, que contém o cartão e as ações lado a lado.
  const rootClass = actions ? base : cx(base, className);
  const watchedAttr = watched || undefined;
  // Sem ações, os atributos repassados (id, data-*, aria-*, style, handlers) vão para o elemento principal.
  // Com ações, vão para o invólucro (abaixo).
  const mainRest = actions ? {} : rest;
  // Sem aria-label: o nome vem do texto visível (WCAG 2.5.3, rótulo no nome), e "assistido" entra oculto.

  let main: ReactNode;
  if (selectable) {
    // A caixa fica dentro do rótulo: clicar em qualquer parte marca, sem botão aninhado.
    main = (
      <label {...mainRest} data-slot="poster-card" className={rootClass} data-watched={watchedAttr}>
        <span className="sn-poster-card__check">
          <input
            className="sn-poster-card__input"
            type="checkbox"
            aria-label={title}
            checked={selected}
            onChange={(e) => onSelectedChange?.(e.currentTarget.checked)}
          />
        </span>
        {content}
      </label>
    );
  } else if (href) {
    main = (
      <a {...mainRest} data-slot="poster-card" className={rootClass} href={href} data-watched={watchedAttr}>
        {content}
      </a>
    );
  } else if (onOpen) {
    main = (
      <button
        {...mainRest}
        data-slot="poster-card"
        className={rootClass}
        type="button"
        onClick={onOpen}
        data-watched={watchedAttr}
      >
        {content}
      </button>
    );
  } else {
    main = (
      <div {...mainRest} data-slot="poster-card" className={rootClass} data-watched={watchedAttr}>
        {content}
      </div>
    );
  }

  if (!actions) return main;
  return (
    <div data-slot="poster-card-frame" {...rest} className={cx("sn-poster-card__frame", className)}>
      {main}
      <div className="sn-poster-card__actions">{actions}</div>
    </div>
  );
}

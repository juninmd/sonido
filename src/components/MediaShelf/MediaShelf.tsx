import type { ReactNode } from "react";
import { cx } from "../../utils/cx";
import { Carousel } from "../Carousel/Carousel";
import { DataState } from "../DataState/DataState";
import { Skeleton } from "../Skeleton/Skeleton";
import { useSonido } from "../SonidoProvider";
import "./MediaShelf.css";

export interface MediaShelfProps {
  /** Título da prateleira; também rotula a região. */
  title: string;
  /** Ícone decorativo antes do título. */
  icon?: ReactNode;
  /** Ação no cabeçalho, ex.: link "Ver tudo". */
  action?: ReactNode;
  /** Cartões da prateleira (`PosterCard`, `Artwork`…). Ignorado nos estados de carga/erro/vazio. */
  children?: ReactNode;
  /** Mostra esqueletos de pôster no lugar dos cartões. */
  loading?: boolean;
  /** Falha ao buscar a prateleira. `true` usa o texto padrão; um texto vira a descrição. */
  error?: boolean | ReactNode;
  /** Mostra o botão "Tentar de novo" no estado de erro. */
  onRetry?: () => void;
  /** Sem itens para mostrar. */
  empty?: boolean;
  /** Título do estado vazio. */
  emptyTitle?: string;
  /** O que fazer para sair do vazio. */
  emptyDescription?: ReactNode;
  /** Ação do estado vazio. */
  emptyAction?: ReactNode;
  /** Ícone do estado vazio. */
  emptyIcon?: ReactNode;
  /** Quantos esqueletos reservar enquanto carrega. Padrão 6. */
  skeletonCount?: number;
  /** Largura de cada cartão, em pixels. Padrão 156. */
  itemWidth?: number;
  className?: string;
}

/**
 * Prateleira de mídia: o `Carousel` com os quatro estados de uma região de dados (carregando,
 * erro, vazio, pronto) e esqueletos no formato do pôster. Use em qualquer faixa que vem da rede.
 */
export function MediaShelf({
  title,
  icon,
  action,
  children,
  loading = false,
  error = false,
  onRetry,
  empty = false,
  emptyTitle,
  emptyDescription,
  emptyAction,
  emptyIcon,
  skeletonCount = 6,
  itemWidth = 156,
  className,
}: MediaShelfProps) {
  const { messages: msg } = useSonido();
  const state = loading ? "loading" : error ? "error" : empty ? "empty" : "ready";
  return (
    <>
      {state === "loading" && (
        <span role="status" className="sn-visually-hidden">
          {msg.loading}
        </span>
      )}
      <Carousel
        data-slot="media-shelf"
        className={cx("sn-media-shelf", className)}
        title={title}
        icon={icon}
        action={action}
        itemWidth={itemWidth}
        fill={state === "error" || state === "empty"}
      >
        {state === "loading" ? (
          // Os esqueletos são decorativos: um único anúncio de "carregando" já vem do DataState.
          Array.from({ length: skeletonCount }, (_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: esqueletos estáticos, sem estado próprio
            <div key={i} className="sn-media-shelf__ghost" aria-hidden>
              <Skeleton label="" shape="poster" />
              <Skeleton label="" rows={1} />
            </div>
          ))
        ) : state === "ready" ? (
          children
        ) : (
          <div>
            <DataState
              error={error}
              onRetry={onRetry}
              empty={empty}
              emptyTitle={emptyTitle}
              emptyDescription={emptyDescription}
              emptyAction={emptyAction}
              emptyIcon={emptyIcon}
            />
          </div>
        )}
      </Carousel>
    </>
  );
}

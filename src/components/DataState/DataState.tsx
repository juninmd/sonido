import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import { Button } from "../Button/Button";
import { EmptyState } from "../EmptyState/EmptyState";
import { Skeleton } from "../Skeleton/Skeleton";
import { useSonido } from "../SonidoProvider";
import "./DataState.css";

export interface DataStateProps extends HTMLAttributes<HTMLDivElement> {
  /** Mostra o esqueleto no lugar do conteúdo. Tem prioridade sobre `error` e `empty`. */
  loading?: boolean;
  /** Erro ao carregar. `true` usa o título padrão; um texto vira a descrição do erro. */
  error?: boolean | ReactNode;
  /** Sem dados: mostra o estado vazio no lugar do conteúdo. */
  empty?: boolean;
  /** Mostra o botão "Tentar de novo" no estado de erro. */
  onRetry?: () => void;
  /** Título do estado vazio (padrão: mensagem do `SonidoProvider`). */
  emptyTitle?: string;
  /** Explica o que fazer para sair do vazio. */
  emptyDescription?: ReactNode;
  /** Ação do estado vazio, ex.: `<Button>Adicionar</Button>`. */
  emptyAction?: ReactNode;
  /** Ação extra: aparece junto de "Tentar de novo" no erro e, sem `emptyAction`, no vazio. */
  action?: ReactNode;
  /** Ícone do estado vazio. */
  emptyIcon?: ReactNode;
  /** Linhas do esqueleto. Padrão 3. */
  skeletonRows?: number;
  /** Altura mínima reservada (evita o salto de layout quando os dados chegam), ex.: `"240px"`. */
  minHeight?: string;
  className?: string;
  children?: ReactNode;
}

const ErrorIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
    <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
    <path d="M12 7.5v5.5m0 3.2h.01" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/**
 * Os quatro estados de uma região de dados (carregando, erro, vazio e pronto) com o mesmo desenho
 * em todo o app. Envolva tabelas, listas e gráficos que dependem de rede.
 */
export function DataState({
  loading,
  error,
  empty,
  onRetry,
  emptyTitle,
  emptyDescription,
  emptyAction,
  action,
  emptyIcon,
  skeletonRows = 3,
  minHeight,
  className,
  children,
  ...rest
}: DataStateProps) {
  const { messages: msg } = useSonido();
  const state = loading ? "loading" : error ? "error" : empty ? "empty" : "ready";
  // Sem atributos repassados, o estado pronto segue sem elemento extra (mesmo DOM de antes).
  const wrap = className !== undefined || Object.keys(rest).length > 0;
  if (state === "ready") {
    if (!wrap) return <>{children}</>;
    return (
      <div data-slot="data-state" {...rest} className={cx("sn-datastate", className)} data-state="ready">
        {children}
      </div>
    );
  }
  return (
    <div
      data-slot="data-state"
      {...rest}
      className={cx("sn-datastate", className)}
      data-state={state}
      style={{ ...rest.style, ...(minHeight && { minHeight }) }}
    >
      {state === "loading" && <Skeleton rows={skeletonRows} />}
      {state === "error" && (
        <div role="alert" className="sn-datastate__error">
          <EmptyState
            icon={<ErrorIcon />}
            title={msg.errorTitle}
            description={typeof error === "boolean" ? undefined : error}
            action={
              onRetry || action ? (
                <>
                  {onRetry && (
                    <Button variant="secondary" size="sm" onClick={onRetry}>
                      {msg.retry}
                    </Button>
                  )}
                  {action}
                </>
              ) : undefined
            }
          />
        </div>
      )}
      {state === "empty" && (
        <EmptyState
          icon={emptyIcon}
          title={emptyTitle ?? msg.emptyTitle}
          description={emptyDescription}
          action={emptyAction ?? action}
        />
      )}
    </div>
  );
}

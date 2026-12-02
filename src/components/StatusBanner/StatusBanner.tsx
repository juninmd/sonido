import { type HTMLAttributes, type ReactNode, useSyncExternalStore } from "react";
import { cx } from "../../utils/cx";
import "./StatusBanner.css";

export interface StatusBannerProps extends Omit<HTMLAttributes<HTMLElement>, "children" | "className"> {
  /** Esconde o banner sem desmontar o pai. */
  show?: boolean;
  tone?: "info" | "success" | "warning" | "danger";
  /** Ícone decorativo à esquerda. */
  icon?: ReactNode;
  children: ReactNode;
  /** Ação curta à direita, ex.: "Tentar agora". */
  action?: ReactNode;
  /** Gruda no topo da área que rola. */
  sticky?: boolean;
  className?: string;
}

/**
 * Faixa de estado do app inteiro (sem conexão, modo leitura, manutenção) acima do conteúdo.
 * O que já está na tela fica como está; `danger` usa `role="alert"`, os demais `role="status"` (games-gallery).
 */
export function StatusBanner({
  show = true,
  tone = "warning",
  icon,
  children,
  action,
  sticky = true,
  className,
  ...rest
}: StatusBannerProps) {
  if (!show) return null;
  return (
    <div
      data-slot="status-banner"
      {...rest}
      role={tone === "danger" ? "alert" : "status"}
      className={cx("sn-status-banner", `sn-status-banner--${tone}`, sticky && "sn-status-banner--sticky", className)}
    >
      {icon && (
        <span className="sn-status-banner__icon" aria-hidden>
          {icon}
        </span>
      )}
      <span className="sn-status-banner__text">{children}</span>
      {action && <span className="sn-status-banner__action">{action}</span>}
    </div>
  );
}

const subscribe = (cb: () => void) => {
  window.addEventListener("online", cb);
  window.addEventListener("offline", cb);
  return () => {
    window.removeEventListener("online", cb);
    window.removeEventListener("offline", cb);
  };
};

/** `true` enquanto o navegador diz estar online. No servidor, sempre `true`. */
export function useOnline(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => navigator.onLine,
    () => true,
  );
}

// Roteador mínimo (History API), sem dependências. Troque por React Router ou TanStack Router quando precisar
// de rotas aninhadas ou carregamento de dados: as telas não dependem dele.
import { type AnchorHTMLAttributes, type MouseEvent, useSyncExternalStore } from "react";

const EVENT = "app:navigate";

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

/** Caminho atual (`/clientes`), atualizado em cada navegação e no voltar do navegador. */
export function usePath(): string {
  return useSyncExternalStore(
    subscribe,
    () => window.location.pathname,
    () => "/",
  );
}

/** Vai para outra rota sem recarregar a página e volta ao topo. */
export function navigate(to: string, { replace = false } = {}) {
  if (to === window.location.pathname) return;
  if (replace) window.history.replaceState(null, "", to);
  else window.history.pushState(null, "", to);
  window.scrollTo(0, 0);
  window.dispatchEvent(new Event(EVENT));
}

/** Link que navega no cliente; Ctrl, ⌘ e o botão do meio continuam abrindo em nova aba. */
export function Link({ href, onClick, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const click = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(href);
  };
  return <a href={href} onClick={click} {...rest} />;
}

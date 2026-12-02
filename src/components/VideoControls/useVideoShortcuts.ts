import { useEffect } from "react";

/** Teclas de atalho não disputam com campos, botões ou menus, que tratam o próprio teclado. */
const ownsKeys = (target: EventTarget | null): boolean => {
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.isContentEditable ||
    /^(INPUT|TEXTAREA|SELECT|BUTTON|A)$/.test(target.tagName) ||
    target.closest('[role="menu"], [role="dialog"]') !== null ||
    document.querySelector("dialog[open]") !== null
  );
};

/**
 * Liga o teclado global do vídeo. `act` recebe a tecla em minúsculas (ou o nome, como `ArrowLeft`)
 * e devolve `true` quando tratou; só então o padrão do navegador é cancelado (ex.: rolagem com Espaço).
 */
export function useVideoShortcuts(enabled: boolean, act: (key: string) => boolean): void {
  // Sem lista de dependências: `act` muda a cada render e o listener precisa ver os valores atuais.
  useEffect(() => {
    if (!enabled) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || ownsKeys(e.target)) return;
      if (act(e.key.length === 1 ? e.key.toLowerCase() : e.key)) e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
}

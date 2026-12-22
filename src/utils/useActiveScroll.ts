import { type RefObject, useEffect } from "react";

/** Mantém à vista a opção ativa (`.is-active`) de uma lista com `aria-activedescendant`: o foco fica no campo e o navegador não rola sozinho. */
export function useActiveScroll(list: RefObject<HTMLElement | null>, open: boolean, active: number) {
  // biome-ignore lint/correctness/useExhaustiveDependencies: `active` dispara a rolagem; a opção é lida do DOM
  useEffect(() => {
    if (open) list.current?.querySelector(".is-active")?.scrollIntoView?.({ block: "nearest" });
  }, [list, open, active]);
}

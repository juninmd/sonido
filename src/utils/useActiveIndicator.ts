import { type RefObject, useEffect } from "react";

/**
 * Posiciona uma pílula deslizante sob o link `aria-current="page"` de uma lista de navegação.
 * Escreve `--sn-ind-x/y/w/h` e `data-ind` na lista; o CSS desenha e anima o `::before`.
 * Sem medida possível (jsdom, item oculto) o atributo não é posto e vale o destaque estático do link.
 */
export function useActiveIndicator(ref: RefObject<HTMLElement | null>, links: unknown) {
  // biome-ignore lint/correctness/useExhaustiveDependencies: `links` só dispara a nova medida quando a página atual muda.
  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    const place = () => {
      const a = list.querySelector<HTMLElement>('a[aria-current="page"]');
      if (!a || a.offsetWidth === 0) {
        list.removeAttribute("data-ind");
        return;
      }
      list.style.setProperty("--sn-ind-x", `${a.offsetLeft}px`);
      list.style.setProperty("--sn-ind-y", `${a.offsetTop}px`);
      list.style.setProperty("--sn-ind-w", `${a.offsetWidth}px`);
      list.style.setProperty("--sn-ind-h", `${a.offsetHeight}px`);
      list.setAttribute("data-ind", "");
    };
    place();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(place);
    ro.observe(list);
    return () => ro.disconnect();
  }, [ref, links]);
}

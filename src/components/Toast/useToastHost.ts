import { type RefObject, useLayoutEffect, useRef, useState } from "react";
import { topModal } from "../../utils/anchor";

/**
 * Nó onde os toasts são montados: mora em `home` e, com um `<dialog>` modal aberto, muda para dentro dele.
 * Fora do diálogo tudo é inerte: o toast apareceria sem receber clique nem ser anunciado.
 * O nó é criado à mão (alvo de portal) para mudar de pai sem o React desmontar nem reiniciar os toasts.
 */
export function useToastHost(home: RefObject<HTMLElement | null>, layer: RefObject<HTMLElement | null>, busy: boolean) {
  const [host, setHost] = useState<HTMLElement | null>(null);
  const placed = useRef<Element | null>(null);

  useLayoutEffect(() => {
    const node = document.createElement("div");
    node.style.display = "contents";
    home.current?.append(node);
    placed.current = home.current;
    setHost(node);
    return () => node.remove();
  }, [home]);

  useLayoutEffect(() => {
    if (!host || !busy) return;
    const place = () => {
      const target = topModal() ?? home.current;
      if (!target || (placed.current === target && host.parentNode === target)) return;
      // `moveBefore` preserva o relógio (animação) do toast; sem ele, a contagem só recomeça.
      if ("moveBefore" in target && host.isConnected) (target as MovableParent).moveBefore(host, null);
      else target.append(host);
      placed.current = target;
      const el = layer.current;
      if (!el?.showPopover) return;
      // Na camada superior o canto é o da tela, não o do diálogo (que tem transform).
      el.popover = null;
      if (target === home.current) return;
      el.popover = "manual";
      el.showPopover();
    };
    place();
    const watch = new MutationObserver(place);
    watch.observe(document.documentElement, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["open"],
    });
    return () => watch.disconnect();
  }, [host, busy, home, layer]);

  return host;
}

type MovableParent = Element & { moveBefore: (node: Node, child: Node | null) => void };

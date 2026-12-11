import "./portalTransition.css";

export interface PortalTransitionOptions {
  /** Ponto de origem do portal, em px da viewport (ex.: o clique). Padrão: topo, no centro. */
  origin?: { x: number; y: number };
  /** `forward` abre o portal a partir da origem; `back` fecha-o e a tela anterior reaparece por baixo. */
  direction?: "forward" | "back";
}

type VTDocument = Document & {
  startViewTransition?: (cb: () => void) => { finished: Promise<void>; ready: Promise<void> };
};

/**
 * Troca o conteúdo com View Transitions: a nova tela abre como um portal circular que cresce a partir de `origin`,
 * e a antiga recua desfocando. Sem suporte ou com movimento reduzido, só chama `update`.
 */
export function portalTransition(
  update: () => void,
  { origin, direction = "forward" }: PortalTransitionOptions = {},
): Promise<void> {
  const doc = document as VTDocument;
  const calm = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (calm || typeof doc.startViewTransition !== "function") {
    update();
    return Promise.resolve();
  }
  const root = document.documentElement;
  root.dataset.snVt = direction;
  root.style.setProperty("--sn-vt-x", origin ? `${origin.x}px` : "50%");
  root.style.setProperty("--sn-vt-y", origin ? `${origin.y}px` : "0px");
  const t = doc.startViewTransition(update);
  t.ready.catch(() => undefined);
  return t.finished
    .catch(() => undefined)
    .finally(() => {
      delete root.dataset.snVt;
    });
}

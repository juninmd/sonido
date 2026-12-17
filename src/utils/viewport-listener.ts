/**
 * Chama `cb` quando a página rola (em qualquer contêiner) ou a janela muda de tamanho,
 * no máximo uma vez por quadro e com ouvintes passivos. Devolve a função que desliga.
 */
export function onViewportChange(cb: () => void): () => void {
  let frame = 0;
  const schedule = () => {
    if (!frame)
      frame = requestAnimationFrame(() => {
        frame = 0;
        cb();
      });
  };
  const opts = { capture: true, passive: true } as const;
  window.addEventListener("resize", schedule, opts);
  window.addEventListener("scroll", schedule, opts);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("resize", schedule, opts);
    window.removeEventListener("scroll", schedule, opts);
  };
}

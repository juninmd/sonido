/**
 * CSS anchor positioning + Popover API (Baseline 2026: Chrome, Safari 26, Firefox 147).
 * Onde faltar, os componentes caem no posicionamento por JS (`usePopoverPosition`).
 */
export function supportsAnchor(): boolean {
  return (
    typeof CSS !== "undefined" &&
    typeof CSS.supports === "function" &&
    CSS.supports("anchor-name: --sn-a") &&
    typeof HTMLElement !== "undefined" &&
    "showPopover" in HTMLElement.prototype
  );
}

/** Ident tracejado único e válido em CSS a partir de um `useId()`. */
export function anchorName(id: string): string {
  return `--sn-a-${id.replace(/[^a-zA-Z0-9]/g, "")}`;
}

/**
 * Onde montar uma camada flutuante. Dentro de um `<dialog>` modal tudo que fica fora dele é inerte
 * (não recebe clique nem foco), então a camada precisa morar no próprio diálogo.
 */
export function layerHost(anchor: Element | null): Element {
  return anchor?.closest("dialog") ?? document.body;
}

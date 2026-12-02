import type { ComponentProps } from "react";
import { Dialog } from "../Dialog";

/** `Sheet` do shadcn: painel lateral. É o `Dialog` com `variant="drawer"`. */
function SheetRoot(props: ComponentProps<typeof Dialog>) {
  return <Dialog variant="drawer" {...props} />;
}
/** Gatilho que abre o painel lateral `Sheet`. */
export function SheetTrigger(props: ComponentProps<typeof Dialog.Trigger>) {
  return <Dialog.Trigger {...props} />;
}
/** Conteúdo do painel lateral deslizante `Sheet`. */
export function SheetContent(props: ComponentProps<typeof Dialog.Content>) {
  return <Dialog.Content {...props} />;
}
/** Cabeçalho do `Sheet`; agrupa `SheetTitle` e `SheetDescription`. */
export function SheetHeader(props: ComponentProps<typeof Dialog.Header>) {
  return <Dialog.Header {...props} />;
}
/** Título acessível do painel lateral `Sheet`. */
export function SheetTitle(props: ComponentProps<typeof Dialog.Title>) {
  return <Dialog.Title {...props} />;
}
/** Descrição complementar no cabeçalho do `Sheet`. */
export function SheetDescription(props: ComponentProps<typeof Dialog.Description>) {
  return <Dialog.Description {...props} />;
}
/** Rodapé do `Sheet` para ações finais. */
export function SheetFooter(props: ComponentProps<typeof Dialog.Footer>) {
  return <Dialog.Footer {...props} />;
}
/** Botão ou wrapper que fecha o `Sheet`. */
export function SheetClose(props: ComponentProps<typeof Dialog.Close>) {
  return <Dialog.Close {...props} />;
}

/**
 * `Sheet` compatível com shadcn: painel lateral deslizante construído sobre `Dialog` (`variant="drawer"`).
 * Partes: `Sheet.Trigger`, `Content`, `Header`, `Title`, `Description`, `Footer`, `Close`.
 */
export const Sheet = /* @__PURE__ */ Object.assign(SheetRoot, {
  Trigger: SheetTrigger,
  Content: SheetContent,
  Header: SheetHeader,
  Title: SheetTitle,
  Description: SheetDescription,
  Footer: SheetFooter,
  Close: SheetClose,
});

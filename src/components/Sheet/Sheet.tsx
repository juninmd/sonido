import type { ComponentProps } from "react";
import { Dialog } from "../Dialog";

/** `Sheet` do shadcn: painel lateral. É o `Dialog` com `variant="drawer"`. */
function SheetRoot(props: ComponentProps<typeof Dialog>) {
  return <Dialog variant="drawer" {...props} />;
}
export function SheetTrigger(props: ComponentProps<typeof Dialog.Trigger>) {
  return <Dialog.Trigger {...props} />;
}
export function SheetContent(props: ComponentProps<typeof Dialog.Content>) {
  return <Dialog.Content {...props} />;
}
export function SheetHeader(props: ComponentProps<typeof Dialog.Header>) {
  return <Dialog.Header {...props} />;
}
export function SheetTitle(props: ComponentProps<typeof Dialog.Title>) {
  return <Dialog.Title {...props} />;
}
export function SheetDescription(props: ComponentProps<typeof Dialog.Description>) {
  return <Dialog.Description {...props} />;
}
export function SheetFooter(props: ComponentProps<typeof Dialog.Footer>) {
  return <Dialog.Footer {...props} />;
}
export function SheetClose(props: ComponentProps<typeof Dialog.Close>) {
  return <Dialog.Close {...props} />;
}

export const Sheet = /* @__PURE__ */ Object.assign(SheetRoot, {
  Trigger: SheetTrigger,
  Content: SheetContent,
  Header: SheetHeader,
  Title: SheetTitle,
  Description: SheetDescription,
  Footer: SheetFooter,
  Close: SheetClose,
});

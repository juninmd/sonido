import { createContext, type HTMLAttributes, type KeyboardEvent, type ReactNode, useContext, useRef } from "react";
import { cx } from "../../utils/cx";
import {
  type Anchor,
  MenuCheckboxItem,
  MenuItem,
  MenuLabel,
  MenuLayer,
  MenuProvider,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  useMenuRoot,
  useMenuScope,
} from "../DropdownMenu/menu-core";
import "./ContextMenu.css";

export interface ContextMenuProps {
  /** Aberto (controlado). */
  open?: boolean;
  /** Aberto ao montar (não controlado). */
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: ReactNode;
}

interface OpenAtValue {
  openAt: (x: number, y: number) => void;
}
const OpenAtCtx = createContext<OpenAtValue | null>(null);

/** Menu de contexto: abre no clique direito ou com a tecla Menu / Shift+F10 sobre o gatilho. */
function ContextMenuRoot({ open, defaultOpen, onOpenChange, children }: ContextMenuProps) {
  const point = useRef({ x: 0, y: 0 });
  const scope = useMenuRoot({
    block: "sn-context-menu",
    slot: "context-menu",
    open,
    defaultOpen,
    onOpenChange,
    source: (): Anchor => ({
      top: point.current.y,
      bottom: point.current.y,
      left: point.current.x,
      right: point.current.x,
    }),
  });
  const openAt = (x: number, y: number) => {
    point.current = { x, y };
    const active = document.activeElement;
    scope.returnRef.current = active instanceof HTMLElement && active !== document.body ? active : null;
    scope.setOpen(true, { focus: "first" });
  };
  return (
    <OpenAtCtx.Provider value={{ openAt }}>
      <MenuProvider value={scope}>{children}</MenuProvider>
    </OpenAtCtx.Provider>
  );
}

export type ContextMenuTriggerProps = HTMLAttributes<HTMLDivElement>;

/** Área que abre o menu de contexto. Clique direito, tecla Menu ou Shift+F10 com foco dentro dela. */
function ContextMenuTrigger({ className, onContextMenu, onKeyDown, ...rest }: ContextMenuTriggerProps) {
  const ctx = useContext(OpenAtCtx);
  if (!ctx) throw new Error("ContextMenu.Trigger usado fora do ContextMenu.");
  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: área de contexto; o teclado chega pelo foco dentro dela (Shift+F10)
    <div
      data-slot="context-menu-trigger"
      {...rest}
      className={cx("sn-context-menu__trigger", className)}
      onContextMenu={(e) => {
        onContextMenu?.(e);
        if (e.defaultPrevented) return;
        e.preventDefault();
        ctx.openAt(e.clientX, e.clientY);
      }}
      onKeyDown={(e: KeyboardEvent<HTMLDivElement>) => {
        onKeyDown?.(e);
        if (e.defaultPrevented) return;
        if (e.key === "ContextMenu" || (e.shiftKey && e.key === "F10")) {
          e.preventDefault();
          const active = document.activeElement;
          const el = active instanceof HTMLElement && e.currentTarget.contains(active) ? active : e.currentTarget;
          const r = el.getBoundingClientRect();
          ctx.openAt(r.left + 8, r.top + r.height / 2);
        }
      }}
    />
  );
}

export type ContextMenuContentProps = HTMLAttributes<HTMLDivElement>;

/** Painel do menu de contexto, em portal, no ponto de abertura. */
function ContextMenuContent({ className, ...rest }: ContextMenuContentProps) {
  const scope = useMenuScope();
  return (
    <MenuLayer
      scope={scope}
      mode="point"
      slotName="context-menu-content"
      {...rest}
      className={cx("sn-context-menu__content", className)}
    />
  );
}

/** Item clicável do menu de contexto (`onSelect` e `danger`). */
export const ContextMenuItem = MenuItem;
/** Item com caixa de seleção (`checked` / `onCheckedChange`) do menu de contexto. */
export const ContextMenuCheckboxItem = MenuCheckboxItem;
/** Grupo de escolha única (`value` / `onValueChange`) dentro do menu de contexto. */
export const ContextMenuRadioGroup = MenuRadioGroup;
/** Opção individual de rádio dentro de `ContextMenuRadioGroup`. */
export const ContextMenuRadioItem = MenuRadioItem;
/** Contêiner de submenu aninhado dentro do menu de contexto. */
export const ContextMenuSub = MenuSub;
/** Gatilho que abre o submenu aninhado (`ContextMenuSubContent`) via hover, clique ou seta direita. */
export const ContextMenuSubTrigger = MenuSubTrigger;
/** Painel flutuante de um submenu aninhado do menu de contexto. */
export const ContextMenuSubContent = MenuSubContent;
/** Rótulo não interativo para agrupar seções do menu de contexto. */
export const ContextMenuLabel = MenuLabel;
/** Linha separadora horizontal entre grupos do menu de contexto. */
export const ContextMenuSeparator = MenuSeparator;
/** Atalho de teclado alinhado à extremidade final do item do menu de contexto. */
export const ContextMenuShortcut = MenuShortcut;
export { ContextMenuContent, ContextMenuTrigger };

/** Menu de contexto acessível: mesmas peças do DropdownMenu, Esc e Tab fecham e devolvem o foco ao elemento anterior. */
export const ContextMenu = /* @__PURE__ */ Object.assign(ContextMenuRoot, {
  Trigger: ContextMenuTrigger,
  Content: ContextMenuContent,
  Item: MenuItem,
  CheckboxItem: MenuCheckboxItem,
  RadioGroup: MenuRadioGroup,
  RadioItem: MenuRadioItem,
  Sub: MenuSub,
  SubTrigger: MenuSubTrigger,
  SubContent: MenuSubContent,
  Label: MenuLabel,
  Separator: MenuSeparator,
  Shortcut: MenuShortcut,
});

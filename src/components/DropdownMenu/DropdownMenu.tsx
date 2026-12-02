import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import {
  MenuCheckboxItem,
  MenuItem,
  MenuLabel,
  MenuLayer,
  MenuProvider,
  MenuRadioGroup,
  MenuRadioItem,
  type MenuScope,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  type Mode,
  useMenuRoot,
  useMenuScope,
  useTriggerRef,
} from "./menu-core";
import "./DropdownMenu.css";

export interface DropdownMenuProps {
  /** Aberto (controlado). */
  open?: boolean;
  /** Aberto ao montar (não controlado). */
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: ReactNode;
}

/** Raiz do menu suspenso: guarda o estado e o foco. Use com `DropdownMenu.Trigger` e `DropdownMenu.Content`. */
function DropdownMenuRoot({ open, defaultOpen, onOpenChange, children }: DropdownMenuProps) {
  const scope = useMenuRoot({ block: "sn-dropdown-menu", slot: "dropdown-menu", open, defaultOpen, onOpenChange });
  return <MenuProvider value={scope}>{children}</MenuProvider>;
}

export type DropdownMenuTriggerProps = ButtonHTMLAttributes<HTMLButtonElement>;

/** Botão que abre o menu (Enter, Espaço, clique, ou setas para cima/baixo). Devolve o foco ao fechar. */
function DropdownMenuTrigger({ className, onClick, onKeyDown, ...rest }: DropdownMenuTriggerProps) {
  const scope = useMenuScope();
  const ref = useTriggerRef(scope);
  return (
    <button
      type="button"
      data-slot="dropdown-menu-trigger"
      id={scope.triggerId}
      aria-haspopup="menu"
      aria-expanded={scope.open}
      aria-controls={scope.open ? scope.contentId : undefined}
      {...rest}
      ref={ref}
      className={cx("sn-dropdown-menu__trigger", className)}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) scope.setOpen(!scope.open, { focus: "first" });
      }}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (e.defaultPrevented) return;
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          scope.setOpen(true, { focus: e.key === "ArrowDown" ? "first" : "last" });
        }
      }}
    />
  );
}

export interface DropdownMenuContentProps extends HTMLAttributes<HTMLDivElement> {
  /** Alinhamento em relação ao gatilho. */
  align?: "start" | "end";
}

/** Painel do menu, em portal, ancorado ao gatilho. */
function DropdownMenuContent({ align = "start", className, ...rest }: DropdownMenuContentProps) {
  const scope: MenuScope = useMenuScope();
  const mode: Mode = align === "end" ? "below-end" : "below-start";
  return (
    <MenuLayer
      scope={scope}
      mode={mode}
      slotName="dropdown-menu-content"
      labelledBy={scope.triggerId}
      {...rest}
      className={cx("sn-dropdown-menu__content", className)}
    />
  );
}

/** Item clicável do menu suspenso (`onSelect` e `danger`). */
export const DropdownMenuItem = MenuItem;
/** Item com caixa de seleção (`checked` / `onCheckedChange`) do menu suspenso. */
export const DropdownMenuCheckboxItem = MenuCheckboxItem;
/** Grupo de escolha única (`value` / `onValueChange`) dentro do menu suspenso. */
export const DropdownMenuRadioGroup = MenuRadioGroup;
/** Opção individual de rádio dentro de `DropdownMenuRadioGroup`. */
export const DropdownMenuRadioItem = MenuRadioItem;
/** Contêiner de submenu aninhado dentro do menu suspenso. */
export const DropdownMenuSub = MenuSub;
/** Gatilho que abre o submenu aninhado (`DropdownMenuSubContent`) via hover, clique ou seta direita. */
export const DropdownMenuSubTrigger = MenuSubTrigger;
/** Painel flutuante de um submenu aninhado do menu suspenso. */
export const DropdownMenuSubContent = MenuSubContent;
/** Rótulo não interativo para agrupar seções do menu suspenso. */
export const DropdownMenuLabel = MenuLabel;
/** Linha separadora horizontal entre grupos do menu suspenso. */
export const DropdownMenuSeparator = MenuSeparator;
/** Atalho de teclado alinhado à extremidade final do item do menu suspenso. */
export const DropdownMenuShortcut = MenuShortcut;
export { DropdownMenuContent, DropdownMenuTrigger };

/**
 * Menu suspenso (WAI-ARIA menu button): setas, Home/End, Esc devolve o foco ao gatilho,
 * Tab fecha, clique fora fecha. Itens de marcar e de rádio ficam abertos ao escolher.
 */
export const DropdownMenu = /* @__PURE__ */ Object.assign(DropdownMenuRoot, {
  Trigger: DropdownMenuTrigger,
  Content: DropdownMenuContent,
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

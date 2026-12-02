import type { HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import "./Item.css";

export interface ItemProps extends HTMLAttributes<HTMLDivElement> {
  /** `default` sem borda; `outline` com borda; `muted` com fundo suave. */
  variant?: "default" | "outline" | "muted";
  /** `sm` para listas densas. */
  size?: "default" | "sm";
}

/** Linha de lista com mídia, conteúdo e ações. Monte as partes `Item.Media`, `Item.Content`, `Item.Title`, `Item.Description` e `Item.Actions`. */
function ItemRoot({ variant = "default", size = "default", className, ...rest }: ItemProps) {
  return (
    <div
      data-slot="item"
      data-variant={variant}
      data-size={size}
      className={cx("sn-item", `sn-item--${variant}`, size === "sm" && "sn-item--sm", className)}
      {...rest}
    />
  );
}

export type ItemGroupProps = HTMLAttributes<HTMLDivElement>;

/** Agrupa `Item`s em uma coluna. */
export function ItemGroup({ className, ...rest }: ItemGroupProps) {
  return <div data-slot="item-group" className={cx("sn-item-group", className)} {...rest} />;
}

export interface ItemMediaProps extends HTMLAttributes<HTMLDivElement> {
  /** `icon` para um ícone em caixa; `image` para foto ou miniatura. */
  variant?: "default" | "icon" | "image";
}

/** Mídia à esquerda do item: ícone, imagem ou avatar. */
export function ItemMedia({ variant = "default", className, ...rest }: ItemMediaProps) {
  return (
    <div
      data-slot="item-media"
      data-variant={variant}
      className={cx("sn-item__media", `sn-item__media--${variant}`, className)}
      {...rest}
    />
  );
}

export type ItemContentProps = HTMLAttributes<HTMLDivElement>;

/** Bloco de texto do item (título e descrição), ocupa o espaço restante. */
export function ItemContent({ className, ...rest }: ItemContentProps) {
  return <div data-slot="item-content" className={cx("sn-item__content", className)} {...rest} />;
}

export type ItemTitleProps = HTMLAttributes<HTMLDivElement>;

/** Título do item. */
export function ItemTitle({ className, ...rest }: ItemTitleProps) {
  return <div data-slot="item-title" className={cx("sn-item__title", className)} {...rest} />;
}

export type ItemDescriptionProps = HTMLAttributes<HTMLParagraphElement>;

/** Descrição curta abaixo do título. */
export function ItemDescription({ className, ...rest }: ItemDescriptionProps) {
  return <p data-slot="item-description" className={cx("sn-item__description", className)} {...rest} />;
}

export type ItemActionsProps = HTMLAttributes<HTMLDivElement>;

/** Botões ou controles à direita do item. */
export function ItemActions({ className, ...rest }: ItemActionsProps) {
  return <div data-slot="item-actions" className={cx("sn-item__actions", className)} {...rest} />;
}

/** Linha de lista: `Item.Media`, `Item.Content`, `Item.Title`, `Item.Description`, `Item.Actions` e `Item.Group`. */
export const Item = /* @__PURE__ */ Object.assign(ItemRoot, {
  Group: ItemGroup,
  Media: ItemMedia,
  Content: ItemContent,
  Title: ItemTitle,
  Description: ItemDescription,
  Actions: ItemActions,
});

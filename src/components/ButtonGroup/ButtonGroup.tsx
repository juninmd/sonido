import type { HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import "./ButtonGroup.css";

export interface ButtonGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Direção da fileira de botões. Os cantos internos ficam retos e as bordas se encontram. */
  orientation?: "horizontal" | "vertical";
}

/** Junta botões (ou `ButtonGroup.Text`/`ButtonGroup.Separator`) numa só peça com cantos e bordas unidos. */
function ButtonGroupRoot({ orientation = "horizontal", className, ...rest }: ButtonGroupProps) {
  return (
    <div
      role="group"
      data-slot="button-group"
      data-orientation={orientation}
      className={cx("sn-button-group", orientation === "vertical" && "sn-button-group--vertical", className)}
      {...rest}
    />
  );
}

export interface ButtonGroupSeparatorProps extends HTMLAttributes<HTMLDivElement> {
  /** Linha que separa os botões. Na horizontal, o separador é vertical. */
  orientation?: "horizontal" | "vertical";
}

/** Divisor visual entre dois botões do grupo. */
export function ButtonGroupSeparator({ orientation = "vertical", className, ...rest }: ButtonGroupSeparatorProps) {
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      data-slot="button-group-separator"
      data-orientation={orientation}
      className={cx("sn-button-group__sep", className)}
      {...rest}
    />
  );
}

/** Texto ou rótulo estático dentro do grupo, com a mesma altura dos botões. */
export function ButtonGroupText({ className, ...rest }: HTMLAttributes<HTMLSpanElement>) {
  return <span data-slot="button-group-text" className={cx("sn-button-group__text", className)} {...rest} />;
}

/** Grupo de botões. Partes: `ButtonGroup.Separator` e `ButtonGroup.Text` (também exportadas como `ButtonGroupSeparator` e `ButtonGroupText`). */
export const ButtonGroup = /* @__PURE__ */ Object.assign(ButtonGroupRoot, {
  Separator: ButtonGroupSeparator,
  Text: ButtonGroupText,
});

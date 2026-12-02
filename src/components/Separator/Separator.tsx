import type { HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import "./Separator.css";

export interface SeparatorProps extends HTMLAttributes<HTMLDivElement> {
  /** `horizontal` (padrão) ocupa a largura; `vertical` ocupa a altura do pai. */
  orientation?: "horizontal" | "vertical";
  /** Decorativo: some da árvore de acessibilidade (`role="none"`). Use `false` quando separar seções de verdade. */
  decorative?: boolean;
}

/** Linha fina que separa conteúdo. Com `decorative={false}` vira `role="separator"`. */
export function Separator({ orientation = "horizontal", decorative = true, className, ...rest }: SeparatorProps) {
  const cls = cx("sn-separator", `sn-separator--${orientation}`, className);
  if (decorative) {
    return <div data-slot="separator" data-orientation={orientation} role="none" className={cls} {...rest} />;
  }
  return (
    <div
      data-slot="separator"
      data-orientation={orientation}
      role="separator"
      aria-orientation={orientation === "vertical" ? "vertical" : undefined}
      className={cls}
      {...rest}
    />
  );
}

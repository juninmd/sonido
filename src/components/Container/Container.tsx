import { type ElementType, forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../../utils/cx";
import "./Container.css";

export interface ContainerProps extends HTMLAttributes<HTMLElement> {
  /** Largura máxima: `sm` 640px (formulário, leitura), `md` 960px, `lg` 1200px (padrão), `full` sem limite. */
  size?: "sm" | "md" | "lg" | "full";
  /** Margem lateral responsiva (16px no celular, até 32px). Padrão `true`. */
  gutter?: boolean;
  as?: ElementType;
  children?: ReactNode;
}

/** Centraliza o conteúdo da página com largura máxima e margem lateral. Uma por região da página. */
export const Container = /* @__PURE__ */ forwardRef<HTMLElement, ContainerProps>(function Container(
  { size = "lg", gutter = true, as: Tag = "div", className, children, ...rest },
  ref,
) {
  return (
    <Tag
      data-slot="container"
      ref={ref}
      className={cx("sn-container", className)}
      data-size={size}
      data-gutter={gutter || undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
});

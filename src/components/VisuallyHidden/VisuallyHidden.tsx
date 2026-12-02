import { type ElementType, forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../../utils/cx";

export interface VisuallyHiddenProps extends HTMLAttributes<HTMLElement> {
  /** Elemento renderizado. Padrão `span`; use `a` para o link de "pular para o conteúdo". */
  as?: ElementType;
  /**
   * Some da tela mas aparece quando recebe foco do teclado. Use no próprio elemento focável
   * (ex.: `<VisuallyHidden as="a" focusable href="#main">Pular para o conteúdo</VisuallyHidden>`).
   */
  focusable?: boolean;
  /** Destino do link quando `as="a"`. */
  href?: string;
  children?: ReactNode;
}

/**
 * Texto só para leitor de tela: fica na árvore de acessibilidade e some da tela.
 * Com `focusable`, o elemento aparece ao receber foco do teclado (WCAG 2.4.1, 2.4.7). Usa as classes de base.css.
 */
export const VisuallyHidden = /* @__PURE__ */ forwardRef<HTMLElement, VisuallyHiddenProps>(function VisuallyHidden(
  { as: Tag = "span", focusable, className, children, ...rest },
  ref,
) {
  return (
    <Tag
      data-slot="visually-hidden"
      ref={ref}
      className={cx(focusable ? "sn-visually-hidden-focusable" : "sn-visually-hidden", className)}
      {...rest}
    >
      {children}
    </Tag>
  );
});

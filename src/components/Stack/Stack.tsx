import { type CSSProperties, type ElementType, forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../../utils/cx";
import "./Stack.css";

/**
 * Passos de espaço do layout, sempre da escala de tokens:
 * `none` 0 · `xs` 4px · `sm` 8px · `md` 12px · `lg` 16px · `xl` 24px · `2xl` 40px · `3xl` 64px.
 */
export type Space = "none" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl";

export const SPACE_VAR: Record<Space, string> = {
  none: "0px",
  xs: "var(--sn-space-1)",
  sm: "var(--sn-space-2)",
  md: "var(--sn-space-3)",
  lg: "var(--sn-space-4)",
  xl: "var(--sn-space-5)",
  "2xl": "var(--sn-space-6)",
  "3xl": "var(--sn-space-7)",
};

/**
 * Classe para o filho que ocupa o espaço que sobra numa linha (ex.: um campo ao lado de um botão).
 * Vai no `className` do filho, não é prop do Stack: `<Stack direction="row"><input className={STACK_GROW_CLASS} /></Stack>`.
 */
export const STACK_GROW_CLASS = "sn-stack__grow";

export interface StackProps extends Omit<HTMLAttributes<HTMLElement>, "style"> {
  /** `column` empilha (padrão); `row` alinha na horizontal. */
  direction?: "column" | "row";
  /** Espaço entre os filhos, da escala de tokens. Padrão `md` (12px). */
  gap?: Space;
  /** Alinhamento no eixo cruzado. */
  align?: "start" | "center" | "end" | "stretch" | "baseline";
  /** Distribuição no eixo principal. `between` empurra o último item para a ponta. */
  justify?: "start" | "center" | "end" | "between";
  /** Quebra linha quando falta espaço (padrão `true` em `row`). Nunca cria rolagem lateral. */
  wrap?: boolean;
  /** Elemento renderizado: `div`, `ul`, `form`, `nav`... */
  as?: ElementType;
  /** Só com `as="form"`: desliga a validação nativa do navegador. */
  noValidate?: boolean;
  style?: CSSProperties;
  children?: ReactNode;
}

/**
 * Empilha ou alinha filhos com espaço da escala. Use no lugar de `div` com `display: flex` e `gap` em px:
 * o espaço fica consistente entre telas e a linha quebra no celular em vez de vazar.
 */
export const Stack = /* @__PURE__ */ forwardRef<HTMLElement, StackProps>(function Stack(
  { direction = "column", gap = "md", align, justify, wrap, as: Tag = "div", className, style, children, ...rest },
  ref,
) {
  const wraps = wrap ?? direction === "row";
  return (
    <Tag
      data-slot="stack"
      ref={ref}
      className={cx("sn-stack", className)}
      data-direction={direction}
      data-align={align}
      data-justify={justify}
      data-wrap={wraps || undefined}
      style={{ "--sn-stack-gap": SPACE_VAR[gap], ...style } as CSSProperties}
      {...rest}
    >
      {children}
    </Tag>
  );
});

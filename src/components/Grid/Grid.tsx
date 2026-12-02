import { type CSSProperties, type ElementType, forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../../utils/cx";
import { SPACE_VAR, type Space } from "../Stack/Stack";
import "./Grid.css";

export interface GridProps extends Omit<HTMLAttributes<HTMLElement>, "style"> {
  /**
   * Largura mínima de cada coluna. O grid cabe quantas colunas couberem e cai para 1 coluna no celular,
   * sem rolagem lateral. Padrão `"240px"`.
   */
  min?: string;
  /** Número máximo de colunas (ex.: 3 para uma vitrine). Abaixo de `min` por coluna, o grid ainda quebra. */
  max?: number;
  /** Espaço entre células, da escala de tokens. Padrão `lg` (16px). */
  gap?: Space;
  /** Alinhamento vertical das células. `stretch` (padrão) deixa cartões da mesma linha com a mesma altura. */
  align?: "start" | "center" | "end" | "stretch";
  as?: ElementType;
  style?: CSSProperties;
  children?: ReactNode;
}

export interface GridItemProps extends Omit<HTMLAttributes<HTMLElement>, "style"> {
  /**
   * Colunas que o item ocupa (1 a 6). Vale a partir de 640px; no celular volta a 1 coluna.
   * Mantenha `span` até o número de colunas que a grade mostra nessa largura (`max` fixa esse teto).
   */
  span?: number;
  as?: ElementType;
  style?: CSSProperties;
  children?: ReactNode;
}

/** Célula de `Grid` que ocupa mais de uma coluna: `<Grid.Item span={2}>`. */
export const GridItem = /* @__PURE__ */ forwardRef<HTMLElement, GridItemProps>(function GridItem(
  { span = 1, as: Tag = "div", className, style, children, ...rest },
  ref,
) {
  const n = Math.min(6, Math.max(1, Math.round(span)));
  return (
    <Tag
      data-slot="grid-item"
      ref={ref}
      className={cx("sn-grid__item", className)}
      data-span={n > 1 ? "" : undefined}
      style={n > 1 ? ({ "--sn-grid-span": n, ...style } as CSSProperties) : style}
      {...rest}
    >
      {children}
    </Tag>
  );
});

/**
 * Grade responsiva sem media query: colunas com largura mínima, que se reorganizam sozinhas.
 * Use para cartões, indicadores e galerias no lugar de `grid-template-columns` fixo.
 */
const GridRoot = /* @__PURE__ */ forwardRef<HTMLElement, GridProps>(function Grid(
  { min = "240px", max, gap = "lg", align, as: Tag = "div", className, style, children, ...rest },
  ref,
) {
  return (
    <Tag
      data-slot="grid"
      ref={ref}
      className={cx("sn-grid", className)}
      data-align={align}
      data-max={max}
      style={
        {
          "--sn-grid-min": min,
          ...(max ? { "--sn-grid-max": max } : null),
          "--sn-grid-gap": SPACE_VAR[gap],
          ...style,
        } as CSSProperties
      }
      {...rest}
    >
      {children}
    </Tag>
  );
});

/**
 * Grade responsiva sem media query: colunas com largura mínima que se reorganizam de 320px a telas largas.
 * Use `<Grid.Item span={2}>` para itens que ocupam mais de uma coluna.
 */
export const Grid = /* @__PURE__ */ Object.assign(GridRoot, { Item: GridItem });

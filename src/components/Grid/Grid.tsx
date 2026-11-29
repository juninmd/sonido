import type { CSSProperties, ElementType, HTMLAttributes, ReactNode } from "react";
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

/**
 * Grade responsiva sem media query: colunas com largura mínima, que se reorganizam sozinhas.
 * Use para cartões, indicadores e galerias no lugar de `grid-template-columns` fixo.
 */
export function Grid({
  min = "240px",
  max,
  gap = "lg",
  align,
  as: Tag = "div",
  className,
  style,
  children,
  ...rest
}: GridProps) {
  return (
    <Tag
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
}

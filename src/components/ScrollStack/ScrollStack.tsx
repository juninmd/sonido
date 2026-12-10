import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import "./ScrollStack.css";

export interface ScrollStackProps extends HTMLAttributes<HTMLOListElement> {
  /** Cartões, na ordem em que sobem. */
  items: ReactNode[];
  /** Distância do topo em que o primeiro cartão gruda, em px. */
  top?: number;
  /** Quanto de cada cartão anterior continua aparecendo, em px. */
  peek?: number;
}

/**
 * Cartões que se empilham conforme a página rola: cada um gruda um pouco abaixo do anterior.
 * É CSS puro (`position: sticky`); onde há animação por rolagem, os de trás também encolhem.
 */
export function ScrollStack({ items, top = 16, peek = 14, className, style, ...rest }: ScrollStackProps) {
  return (
    <ol
      data-slot="scroll-stack"
      className={cx("sn-stackscroll", className)}
      style={{ "--sn-stack-top": `${top}px`, "--sn-stack-peek": `${peek}px`, ...style } as CSSProperties}
      {...rest}
    >
      {items.map((item, i) => (
        <li
          // biome-ignore lint/suspicious/noArrayIndexKey: a posição é a identidade do cartão na pilha
          key={i}
          className="sn-stackscroll__item"
          style={{ "--sn-stack-i": i } as CSSProperties}
        >
          <div className="sn-stackscroll__card">{item}</div>
        </li>
      ))}
    </ol>
  );
}

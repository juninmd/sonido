import {
  type CSSProperties,
  cloneElement,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
  useId,
  useState,
} from "react";
import { anchorName } from "../../utils/anchor";
import { cx } from "../../utils/cx";
import "./Tooltip.css";

export interface TooltipProps extends Omit<HTMLAttributes<HTMLElement>, "content" | "children" | "className"> {
  content: ReactNode;
  /** Um único elemento focável (botão, link). */
  children: ReactElement<{ "aria-describedby"?: string }>;
  side?: "top" | "bottom";
  className?: string;
}

/**
 * Dica no hover e no foco, ligada por `aria-describedby`. Só CSS, sem portal; onde há anchor positioning
 * a bolha é `fixed` ancorada no gatilho: não é cortada por `overflow` e vira de lado se faltar espaço.
 */
export function Tooltip({ content, children, side = "top", className, ...rest }: TooltipProps) {
  const id = useId();
  // Esc dispensa a dica sem mover o foco (WCAG 1.4.13); ela volta quando o foco ou o mouse reentram.
  const [dismissed, setDismissed] = useState(false);
  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: delegação de teclado: o elemento focável é o filho do tooltip
    <span
      data-slot="tooltip"
      {...rest}
      data-dismissed={dismissed || undefined}
      style={{ ...rest.style, "--sn-tt-anchor": anchorName(id) } as CSSProperties}
      className={cx("sn-tooltip", `sn-tooltip--${side}`, className)}
      onKeyDown={(e) => {
        rest.onKeyDown?.(e);
        if (e.key === "Escape" && !dismissed) setDismissed(true);
      }}
      onBlur={(e) => {
        rest.onBlur?.(e);
        setDismissed(false);
      }}
      onPointerLeave={(e) => {
        rest.onPointerLeave?.(e);
        setDismissed(false);
      }}
    >
      {cloneElement(children, {
        "aria-describedby": [children.props["aria-describedby"], id].filter(Boolean).join(" "),
      })}
      <span role="tooltip" id={id} className="sn-tooltip__bubble">
        {content}
      </span>
    </span>
  );
}

import { type CSSProperties, forwardRef, type HTMLAttributes, useEffect, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import { mergeRefs } from "../../utils/Slot";
import "./ScrollArea.css";

export interface ScrollAreaProps extends HTMLAttributes<HTMLDivElement> {
  /** Nome da região para leitor de tela. Obrigatório: a área recebe foco de teclado. */
  label: string;
  /** Altura máxima (número em px ou qualquer valor CSS). */
  maxHeight?: number | string;
  /** Direção da rolagem. */
  orientation?: "vertical" | "horizontal" | "both";
}

/** Área com rolagem nativa e barra fina de vidro que aparece no hover, no foco e enquanto rola. */
export const ScrollArea = forwardRef<HTMLDivElement, ScrollAreaProps>(function ScrollArea(
  { label, maxHeight, orientation = "vertical", className, style, onScroll, children, ...rest },
  ref,
) {
  const [scrolling, setScrolling] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const local = useRef<HTMLDivElement>(null);

  return (
    <div
      data-slot="scroll-area"
      ref={mergeRefs(ref, local)}
      role="region"
      aria-label={label}
      // biome-ignore lint/a11y/noNoninteractiveTabindex: região rolável precisa de foco para rolar pelo teclado (WCAG 2.1.1).
      tabIndex={0}
      className={cx(
        "sn-scroll-area",
        `sn-scroll-area--${orientation}`,
        scrolling && "sn-scroll-area--active",
        className,
      )}
      style={{ maxHeight: typeof maxHeight === "number" ? `${maxHeight}px` : maxHeight, ...style } as CSSProperties}
      onScroll={(e) => {
        setScrolling(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setScrolling(false), 700);
        onScroll?.(e);
      }}
      {...rest}
    >
      {children}
    </div>
  );
});

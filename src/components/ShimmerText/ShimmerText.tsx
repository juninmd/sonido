import type { HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import "./ShimmerText.css";

export type ShimmerTextProps = HTMLAttributes<HTMLSpanElement>;

/** Texto com um reflexo que passa, para dizer "ainda trabalhando" sem girar nada. */
export function ShimmerText({ className, children, ...rest }: ShimmerTextProps) {
  return (
    <span data-slot="shimmer-text" className={cx("sn-shimmertext", className)} {...rest}>
      {children}
    </span>
  );
}

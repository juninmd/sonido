import type { LabelHTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import "./Label.css";

export type LabelProps = LabelHTMLAttributes<HTMLLabelElement>;

/** Rótulo de campo. Ligue ao controle com `htmlFor` (ou envolva o controle). */
export function Label({ className, ...rest }: LabelProps) {
  // biome-ignore lint/a11y/noLabelWithoutControl: htmlFor ou o controle aninhado vêm de quem usa o Label
  return <label data-slot="label" className={cx("sn-label", className)} {...rest} />;
}

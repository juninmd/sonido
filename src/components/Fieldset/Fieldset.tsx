import { type FieldsetHTMLAttributes, type ReactNode, useId } from "react";
import { cx } from "../../utils/cx";
import "./Fieldset.css";

export interface FieldsetProps extends FieldsetHTMLAttributes<HTMLFieldSetElement> {
  /** Nome do grupo, lido junto com cada campo de dentro. */
  legend: ReactNode;
  /** Explicação do grupo, ligada ao fieldset. */
  description?: ReactNode;
}

/** Agrupa campos relacionados (endereço, preferências) com legenda. `disabled` desliga todos de uma vez. */
export function Fieldset({ legend, description, className, children, ...rest }: FieldsetProps) {
  const id = useId();
  return (
    <fieldset
      data-slot="fieldset"
      className={cx("sn-fieldset", className)}
      aria-describedby={description ? id : undefined}
      {...rest}
    >
      <legend className="sn-fieldset__legend">{legend}</legend>
      {description && (
        <p id={id} className="sn-fieldset__description">
          {description}
        </p>
      )}
      {children}
    </fieldset>
  );
}

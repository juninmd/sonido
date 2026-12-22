import type { LabelHTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "./Label.css";

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  /** Campo obrigatório: mostra o asterisco e anuncia "obrigatório" ao leitor de tela. */
  required?: boolean;
  /** Campo opcional: mostra "opcional" em tom discreto. Ignorado quando `required`. */
  optional?: boolean;
  /** Controle desabilitado: o rótulo acompanha com opacidade reduzida. */
  disabled?: boolean;
  /** Controle com erro: o rótulo ganha a cor de perigo. */
  invalid?: boolean;
}

/** Rótulo de campo. Ligue ao controle com `htmlFor` (ou envolva o controle). */
export function Label({ className, children, required, optional, disabled, invalid, ...rest }: LabelProps) {
  const { messages } = useSonido();
  return (
    // biome-ignore lint/a11y/noLabelWithoutControl: htmlFor ou o controle aninhado vêm de quem usa o Label
    <label
      data-slot="label"
      data-disabled={disabled ? "" : undefined}
      data-invalid={invalid ? "" : undefined}
      className={cx("sn-label", className)}
      {...rest}
    >
      {children}
      {required ? (
        <>
          <span className="sn-label__mark" aria-hidden="true">
            *
          </span>
          <span className="sn-label__sr">({messages.required})</span>
        </>
      ) : optional ? (
        <span className="sn-label__optional">{messages.optional.toLowerCase()}</span>
      ) : null}
    </label>
  );
}

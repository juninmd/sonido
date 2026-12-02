import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import { Label, type LabelProps } from "../Label";
import "./Field.css";

export interface FieldProps extends HTMLAttributes<HTMLDivElement> {
  /** Marca o bloco como inválido: colore o erro e o rótulo. Marque também `aria-invalid` no controle. */
  invalid?: boolean;
  /** Desabilitado: esmaece o bloco. Desabilite também o controle. */
  disabled?: boolean;
  /** `vertical` (padrão) empilha rótulo e controle; `horizontal` põe o rótulo ao lado do controle. */
  orientation?: "vertical" | "horizontal";
}

/** Bloco de campo de formulário: rótulo, controle, descrição e erro, ligados por `id`. */
function FieldRoot({ invalid, disabled, orientation = "vertical", className, ...rest }: FieldProps) {
  return (
    <div
      data-slot="field"
      role="group"
      data-orientation={orientation}
      data-invalid={invalid ? "" : undefined}
      data-disabled={disabled ? "" : undefined}
      className={cx("sn-form-field", className)}
      {...rest}
    />
  );
}

export interface FieldGroupProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

/** Agrupa vários `Field` numa coluna com espaço entre eles. */
export function FieldGroup({ className, ...rest }: FieldGroupProps) {
  return <div data-slot="field-group" className={cx("sn-form-group", className)} {...rest} />;
}

/** Rótulo do `Field`. Use `htmlFor` com o `id` do controle. */
export function FieldLabel({ className, ...rest }: LabelProps) {
  return <Label data-slot="field-label" className={cx("sn-form-field__label", className)} {...rest} />;
}

export interface FieldDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {
  children?: ReactNode;
}

/** Texto de apoio abaixo do controle. Ligue ao controle com `aria-describedby`. */
export function FieldDescription({ className, ...rest }: FieldDescriptionProps) {
  return <p data-slot="field-description" className={cx("sn-form-field__desc", className)} {...rest} />;
}

export interface FieldErrorProps extends HTMLAttributes<HTMLDivElement> {
  /** Erros de validação (ex.: do `useForm`). Com mais de um, lista todos. */
  errors?: Array<{ message?: string } | undefined>;
  /** Conteúdo próprio do erro; tem prioridade sobre `errors`. */
  children?: ReactNode;
}

/** Mensagem de erro do campo. Não renderiza nada sem mensagem. */
export function FieldError({ errors, children, className, ...rest }: FieldErrorProps) {
  const messages = (errors ?? []).map((e) => e?.message).filter((m): m is string => Boolean(m));
  if (children == null && messages.length === 0) return null;
  return (
    <div data-slot="field-error" role="alert" className={cx("sn-form-field__error", className)} {...rest}>
      {children ??
        (messages.length === 1 ? (
          messages[0]
        ) : (
          <ul className="sn-form-field__list">
            {messages.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        ))}
    </div>
  );
}

/**
 * Campo de formulário montado em partes: `Field.Label`, `Field.Group`, `Field.Description` e `Field.Error`
 * (também exportadas como `FieldLabel`, `FieldGroup`...).
 */
export const Field = /* @__PURE__ */ Object.assign(FieldRoot, {
  Group: FieldGroup,
  Label: FieldLabel,
  Description: FieldDescription,
  Error: FieldError,
});

import type { ButtonHTMLAttributes, HTMLAttributes, InputHTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import { Button, type ButtonProps } from "../Button";
import "./InputGroup.css";

export interface InputGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Desabilitado: esmaece o grupo inteiro. Desabilite também o `InputGroup.Input`. */
  disabled?: boolean;
  children?: ReactNode;
}

/** Campo com elementos colados (prefixo, sufixo, botão) dentro da mesma borda. */
function InputGroupRoot({ disabled, className, ...rest }: InputGroupProps) {
  return (
    <div
      data-slot="input-group"
      role="group"
      data-disabled={disabled ? "" : undefined}
      className={cx("sn-input-group", className)}
      {...rest}
    />
  );
}

export interface InputGroupAddonProps extends HTMLAttributes<HTMLDivElement> {
  /** Lado do grupo: `inline-start` (esquerda em LTR) ou `inline-end`. */
  align?: "inline-start" | "inline-end";
  children?: ReactNode;
}

/** Bloco de conteúdo colado ao campo (ícone, unidade, moeda). Decorativo por padrão. */
export function InputGroupAddon({ align = "inline-start", className, ...rest }: InputGroupAddonProps) {
  return (
    <div
      data-slot="input-group-addon"
      data-align={align}
      className={cx("sn-input-group__addon", className)}
      {...rest}
    />
  );
}

export type InputGroupInputProps = InputHTMLAttributes<HTMLInputElement>;

/** Campo de texto sem borda própria, dentro do `InputGroup`. */
export function InputGroupInput({ className, ...rest }: InputGroupInputProps) {
  return <input data-slot="input-group-input" className={cx("sn-input-group__input", className)} {...rest} />;
}

export type InputGroupButtonProps = ButtonProps & ButtonHTMLAttributes<HTMLButtonElement>;

/** Botão compacto dentro do `InputGroup` (ex.: "Copiar", "Buscar"). */
export function InputGroupButton({ className, variant = "ghost", size = "xs", ...rest }: InputGroupButtonProps) {
  return (
    <Button
      data-slot="input-group-button"
      variant={variant}
      size={size}
      className={cx("sn-input-group__button", className)}
      {...rest}
    />
  );
}

export interface InputGroupTextProps extends HTMLAttributes<HTMLSpanElement> {
  children?: ReactNode;
}

/** Texto fixo dentro do grupo (ex.: "https://", "R$"). */
export function InputGroupText({ className, ...rest }: InputGroupTextProps) {
  return <span data-slot="input-group-text" className={cx("sn-input-group__text", className)} {...rest} />;
}

/**
 * Campo com elementos colados, montado em partes: `InputGroup.Addon`, `InputGroup.Input`,
 * `InputGroup.Button` e `InputGroup.Text` (também exportadas como `InputGroupAddon`, `InputGroupInput`...).
 */
export const InputGroup = /* @__PURE__ */ Object.assign(InputGroupRoot, {
  Addon: InputGroupAddon,
  Input: InputGroupInput,
  Button: InputGroupButton,
  Text: InputGroupText,
});

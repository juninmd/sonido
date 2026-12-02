import { type ReactNode, useState } from "react";
import { BR_MASK_LENGTH, type BrMask, isValidCnpj, isValidCpf, maskBr } from "../../utils/br";
import { useSonido } from "../SonidoProvider";
import { TextField } from "../TextField";

export interface MaskedFieldProps {
  label: string;
  /** cpf, cnpj, cep ou phone (celular e fixo). */
  mask: BrMask;
  /** Valor só com dígitos. */
  value: string;
  /** Recebe os dígitos e o texto mascarado. */
  onChange: (digits: string, masked: string) => void;
  hint?: ReactNode;
  /** Erro externo; tem prioridade sobre a validação embutida. */
  error?: string;
  /** Valida CPF/CNPJ (dígitos verificadores) e o tamanho ao sair do campo. Padrão: true. */
  validate?: boolean;
  placeholder?: string;
  className?: string;
}

const NAMES: Record<BrMask, string> = { cpf: "CPF", cnpj: "CNPJ", cep: "CEP", phone: "Telefone" };
const AUTOCOMPLETE: Partial<Record<BrMask, string>> = { cep: "postal-code", phone: "tel-national" };

/** Campo com máscara brasileira (CPF, CNPJ, CEP, telefone) e validação ao sair do campo. */
export function MaskedField({
  label,
  mask,
  value,
  onChange,
  hint,
  error,
  validate = true,
  placeholder,
  className,
}: MaskedFieldProps) {
  const { messages } = useSonido();
  const [touched, setTouched] = useState(false);
  const masked = maskBr(mask, value);
  const complete = BR_MASK_LENGTH[mask].includes(value.length);
  const valid = complete && (mask === "cpf" ? isValidCpf(value) : mask === "cnpj" ? isValidCnpj(value) : true);
  const own = validate && touched && value.length > 0 && !valid ? messages.invalid(NAMES[mask]) : undefined;
  return (
    <TextField
      data-slot="masked-field"
      label={label}
      hint={hint}
      error={error ?? own}
      className={className}
      inputMode="numeric"
      autoComplete={AUTOCOMPLETE[mask]}
      placeholder={placeholder ?? maskBr(mask, "9".repeat(Math.max(...BR_MASK_LENGTH[mask]))).replace(/9/g, "0")}
      value={masked}
      onChange={(e) => {
        const digits = e.currentTarget.value.replace(/\D/g, "").slice(0, Math.max(...BR_MASK_LENGTH[mask]));
        onChange(digits, maskBr(mask, digits));
      }}
      onBlur={() => setTouched(true)}
    />
  );
}

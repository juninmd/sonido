import { type ChangeEvent, type ReactNode, useState } from "react";
import { BR_MASK_LENGTH, type BrMask, cleanBr, isValidCnpj, isValidCpf, maskBr } from "../../utils/br";
import { useCaret } from "../../utils/useCaret";
import { useSonido } from "../SonidoProvider";
import { TextField } from "../TextField";

export interface MaskedFieldProps {
  label: string;
  /** cpf, cnpj, cep ou phone (celular e fixo). */
  mask: BrMask;
  /** Valor sem pontuação (só dígitos; CNPJ também pode ter letras). */
  value: string;
  /** Recebe o valor sem pontuação e o texto mascarado. */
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

/** Posição no texto mascarado logo depois do n-ésimo caractere que conta. */
function caretAfter(masked: string, n: number): number {
  let seen = 0;
  for (let i = 0; i < masked.length; i++) {
    if (seen === n) return i;
    if (/[0-9A-Z]/.test(masked[i])) seen++;
  }
  return masked.length;
}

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
  const current = cleanBr(mask, value);
  const complete = BR_MASK_LENGTH[mask].includes(current.length);
  const valid = complete && (mask === "cpf" ? isValidCpf(value) : mask === "cnpj" ? isValidCnpj(value) : true);
  const own = validate && touched && value.length > 0 && !valid ? messages.invalid(NAMES[mask]) : undefined;
  const holdCaret = useCaret();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const el = e.currentTarget;
    let next = cleanBr(mask, el.value);
    let at = cleanBr(mask, el.value.slice(0, el.selectionStart ?? el.value.length)).length;
    // Apagou só a pontuação: leva junto o caractere vizinho, senão a tecla parece não funcionar.
    if (next === current && el.value.length < masked.length) {
      if ((e.nativeEvent as InputEvent).inputType !== "deleteContentForward") at = Math.max(0, at - 1);
      next = next.slice(0, at) + next.slice(at + 1);
    }
    const text = maskBr(mask, next);
    holdCaret(el, at === 0 ? 0 : caretAfter(text, at));
    onChange(next, text);
  };

  return (
    <TextField
      data-slot="masked-field"
      label={label}
      hint={hint}
      error={error ?? own}
      className={className}
      inputMode={mask === "cnpj" ? "text" : "numeric"}
      autoCapitalize={mask === "cnpj" ? "characters" : undefined}
      autoComplete={AUTOCOMPLETE[mask]}
      placeholder={placeholder ?? maskBr(mask, "9".repeat(Math.max(...BR_MASK_LENGTH[mask]))).replace(/9/g, "0")}
      value={masked}
      onChange={handleChange}
      onBlur={() => setTouched(true)}
    />
  );
}

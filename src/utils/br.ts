/**
 * Utilitários do Brasil: máscaras e validação de CPF, CNPJ, CEP e telefone, e moeda em real.
 * Funções puras, sem dependências.
 */
const digits = (v: string) => v.replace(/\D/g, "");

function apply(pattern: string, raw: string): string {
  let out = "";
  let i = 0;
  for (const ch of pattern) {
    if (i >= raw.length) break;
    if (ch === "9") out += raw[i++];
    else out += ch;
  }
  return out;
}

export type BrMask = "cpf" | "cnpj" | "cep" | "phone";

/** Aplica a máscara: "12345678909" → "123.456.789-09". Aceita texto já mascarado. */
export function maskBr(kind: BrMask, value: string): string {
  const d = digits(value);
  switch (kind) {
    case "cpf":
      return apply("999.999.999-99", d.slice(0, 11));
    case "cnpj":
      return apply("99.999.999/9999-99", d.slice(0, 14));
    case "cep":
      return apply("99999-999", d.slice(0, 8));
    case "phone":
      return d.length > 10 ? apply("(99) 99999-9999", d.slice(0, 11)) : apply("(99) 9999-9999", d);
  }
}

/** Quantos dígitos completam cada máscara. */
export const BR_MASK_LENGTH: Record<BrMask, number[]> = { cpf: [11], cnpj: [14], cep: [8], phone: [10, 11] };

/** Valida CPF pelos dígitos verificadores. */
export function isValidCpf(value: string): boolean {
  const d = digits(value);
  if (d.length !== 11 || /^(\d)\1+$/.test(d)) return false;
  const dv = (len: number) => {
    let sum = 0;
    for (let i = 0; i < len; i++) sum += Number(d[i]) * (len + 1 - i);
    const r = (sum * 10) % 11;
    return r === 10 ? 0 : r;
  };
  return dv(9) === Number(d[9]) && dv(10) === Number(d[10]);
}

/** Valida CNPJ pelos dígitos verificadores. */
export function isValidCnpj(value: string): boolean {
  const d = digits(value);
  if (d.length !== 14 || /^(\d)\1+$/.test(d)) return false;
  const dv = (len: number) => {
    const w = len === 12 ? [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2] : [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    let sum = 0;
    for (let i = 0; i < len; i++) sum += Number(d[i]) * w[i];
    const r = sum % 11;
    return r < 2 ? 0 : 11 - r;
  };
  return dv(12) === Number(d[12]) && dv(13) === Number(d[13]);
}

/** 1234.5 → "R$ 1.234,50". */
export function formatBrl(value: number, locale = "pt-BR"): string {
  const v = Number.isFinite(value) ? value : 0;
  return v.toLocaleString(locale, { style: "currency", currency: "BRL" });
}

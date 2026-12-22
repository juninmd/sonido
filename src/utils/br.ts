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

/**
 * Só o que conta em cada máscara, sem pontuação e no tamanho máximo. CNPJ aceita letras (formato alfanumérico da
 * Receita, desde 2026) e o telefone perde o +55 de números colados da agenda.
 */
export function cleanBr(kind: BrMask, value: string): string {
  const max = Math.max(...BR_MASK_LENGTH[kind]);
  if (kind === "cnpj")
    return value
      .toUpperCase()
      .replace(/[^0-9A-Z]/g, "")
      .slice(0, max);
  const d = digits(value);
  const ddi = kind === "phone" && d.startsWith("55") && (/^\s*\+/.test(value) || d.length === 13);
  return d.slice(ddi ? 2 : 0).slice(0, max);
}

/** Aplica a máscara: "12345678909" → "123.456.789-09". Aceita texto já mascarado. */
export function maskBr(kind: BrMask, value: string): string {
  const d = cleanBr(kind, value);
  switch (kind) {
    case "cpf":
      return apply("999.999.999-99", d);
    case "cnpj":
      return apply("99.999.999/9999-99", d);
    case "cep":
      return apply("99999-999", d);
    case "phone":
      return apply(d.length > 10 ? "(99) 99999-9999" : "(99) 9999-9999", d);
  }
}

/** Quantos caracteres completam cada máscara. */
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

/** Valida CNPJ, numérico ou alfanumérico, pelos dígitos verificadores (cada caractere vale o código ASCII menos 48). */
export function isValidCnpj(value: string): boolean {
  const d = value.toUpperCase().replace(/[^0-9A-Z]/g, "");
  if (!/^[0-9A-Z]{12}\d{2}$/.test(d) || /^(\d)\1+$/.test(d)) return false;
  const dv = (len: number) => {
    const w = len === 12 ? [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2] : [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    let sum = 0;
    for (let i = 0; i < len; i++) sum += (d.charCodeAt(i) - 48) * w[i];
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

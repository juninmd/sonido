/**
 * BR Code do Pix ("copia e cola"), no padrão EMV do Banco Central.
 * Gera o payload estático; o QR code é só esse texto codificado.
 */
export interface PixPayloadOptions {
  /** Chave Pix: e-mail, telefone, CPF/CNPJ (com ou sem pontuação) ou chave aleatória. */
  key: string;
  /** Nome do recebedor (até 25 caracteres, sem acento). */
  name: string;
  /** Cidade do recebedor (até 15 caracteres, sem acento). */
  city: string;
  /** Valor em reais. Omitido, quem paga digita. */
  amount?: number;
  /** Identificador da transação (até 25, só letras e números). Padrão "***". */
  txid?: string;
  /** Mensagem para quem recebe. */
  message?: string;
}

/** Remove acentos e qualquer caractere fora do ASCII imprimível (o BR Code é ASCII). */
const ascii = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^\x20-\x7e]/g, "");

const clean = (s: string, max: number) => ascii(s).slice(0, max);

const field = (id: string, value: string) => `${id}${String(value.length).padStart(2, "0")}${value}`;

/**
 * Chave no formato que o Banco Central exige no BR Code (Manual de Padrões para Iniciação do Pix, 2.5.1):
 * CPF e CNPJ sem pontuação, telefone com +55 e só dígitos, e-mail em minúsculas. O resto fica como veio.
 */
function normalizeKey(raw: string): string {
  const key = ascii(raw.trim());
  if (key.includes("@")) return key.toLowerCase();
  if (/^\+[\d\s().-]+$/.test(key)) return `+${key.replace(/\D/g, "")}`;
  if (/^\(\d{2}\)[\d\s-]+$/.test(key)) return `+55${key.replace(/\D/g, "")}`;
  if (/^(\d{3}\.\d{3}\.\d{3}-\d{2}|[\dA-Z]{2}\.[\dA-Z]{3}\.[\dA-Z]{3}\/[\dA-Z]{4}-\d{2})$/i.test(key))
    return key.replace(/[./-]/g, "").toUpperCase();
  return key;
}

/** CRC16-CCITT (0x1021, início 0xFFFF), exigido no campo 63. */
export function crc16(payload: string): string {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let b = 0; b < 8; b++) crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

/** Monta o "Pix copia e cola". */
export function pixPayload({ key, name, city, amount, txid = "***", message }: PixPayloadOptions): string {
  // O campo 26 tem tamanho de 2 dígitos (máx. 99): sobra para a mensagem o que couber depois de GUI, chave e cabeçalho do 02.
  const pixKey = normalizeKey(key);
  const room = 99 - field("00", "br.gov.bcb.pix").length - field("01", pixKey).length - 4;
  const msg = message ? clean(message, Math.max(0, Math.min(72, room))) : "";
  const account = field("00", "br.gov.bcb.pix") + field("01", pixKey) + (msg ? field("02", msg) : "");
  const body =
    field("00", "01") +
    field("26", account) +
    field("52", "0000") +
    field("53", "986") +
    (amount && amount > 0 ? field("54", amount.toFixed(2)) : "") +
    field("58", "BR") +
    field("59", clean(name, 25)) +
    field("60", clean(city, 15)) +
    field("62", field("05", clean(txid, 25).replace(/[^A-Za-z0-9*]/g, "") || "***")) +
    "6304";
  return body + crc16(body);
}

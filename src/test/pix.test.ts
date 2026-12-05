import { describe, expect, it } from "vitest";
import { crc16, pixPayload } from "../utils/pix";

// Lê TLVs EMV (id de 2 dígitos, tamanho de 2 dígitos, valor).
function parse(s: string): Map<string, string> {
  const out = new Map<string, string>();
  let i = 0;
  while (i < s.length) {
    const id = s.slice(i, i + 2);
    const len = Number.parseInt(s.slice(i + 2, i + 4), 10);
    out.set(id, s.slice(i + 4, i + 4 + len));
    i += 4 + len;
  }
  expect(i).toBe(s.length);
  return out;
}

describe("pixPayload: campo 26 (conta do recebedor)", () => {
  const email = "financeiro@loja.com";

  it("mantém o campo 26 em até 99 caracteres mesmo com chave e mensagem longas", () => {
    expect(email.length).toBe(19);
    const message = "x".repeat(60);
    const payload = pixPayload({ key: email, name: "Loja", city: "SAO PAULO", message });

    const top = parse(payload);
    const account = top.get("26") ?? "";
    expect(account.length).toBeLessThanOrEqual(99);

    const fields = parse(account);
    expect(fields.get("00")).toBe("br.gov.bcb.pix");
    expect(fields.get("01")).toBe(email);
    // Sobra 73 - 19 = 54 caracteres para a mensagem.
    expect(fields.get("02")).toBe("x".repeat(54));
  });

  it("o CRC continua válido", () => {
    const payload = pixPayload({
      key: "financeiro@loja.com",
      name: "Loja",
      city: "SAO PAULO",
      message: "y".repeat(80),
    });
    expect(payload.slice(-4)).toBe(crc16(payload.slice(0, -4)));
  });

  it("omite o campo 02 quando não sobra espaço", () => {
    const key = "a".repeat(77); // 77 + 22 (cabeçalho GUI, 01 e 02) já é o limite de 99 sem a mensagem
    const payload = pixPayload({ key, name: "Loja", city: "SAO PAULO", message: "oi" });
    const fields = parse(parse(payload).get("26") ?? "");
    expect(fields.get("01")).toBe(key);
    expect(fields.has("02")).toBe(false);
  });

  it("sem mensagem, não gera o campo 02", () => {
    const payload = pixPayload({ key: "financeiro@loja.com", name: "Loja", city: "SAO PAULO" });
    const fields = parse(parse(payload).get("26") ?? "");
    expect(fields.has("02")).toBe(false);
  });
});

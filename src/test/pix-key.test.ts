import { describe, expect, it } from "vitest";
import { crc16, pixPayload } from "../utils/pix";

// Lê TLVs EMV (id de 2 dígitos, tamanho de 2 dígitos, valor) a partir de bytes UTF-8.
function parseBytes(s: string): Map<string, string> {
  const bytes = Buffer.from(s, "utf8");
  const out = new Map<string, string>();
  let i = 0;
  while (i < bytes.length) {
    const id = bytes.toString("latin1", i, i + 2);
    const len = Number.parseInt(bytes.toString("latin1", i + 2, i + 4), 10);
    out.set(id, bytes.toString("utf8", i + 4, i + 4 + len));
    i += 4 + len;
  }
  expect(i).toBe(bytes.length);
  return out;
}

describe("pixPayload: chave não ASCII", () => {
  it("normaliza a chave para ASCII, com tamanho e CRC corretos", () => {
    const payload = pixPayload({ key: "joão@x.com", name: "Loja", city: "SAO PAULO" });

    // BR Code é ASCII: nada de bytes UTF-8 acima de 0x7f.
    expect(Buffer.byteLength(payload, "utf8")).toBe(payload.length);

    const top = parseBytes(payload);
    const account = parseBytes(top.get("26") ?? "");
    expect(account.get("01")).toBe("joao@x.com");

    const body = payload.slice(0, -4);
    expect(payload.slice(-4)).toBe(crc16(body));
  });

  it("não altera chave já ASCII", () => {
    const payload = pixPayload({ key: "  financeiro@loja.com ", name: "Loja", city: "SAO PAULO" });
    const account = parseBytes(parseBytes(payload).get("26") ?? "");
    expect(account.get("01")).toBe("financeiro@loja.com");
  });
});

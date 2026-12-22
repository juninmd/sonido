import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { type BrMask, isValidCnpj, MaskedField, maskBr, pixPayload } from "../index";

function Field({ mask, initial = "" }: { mask: BrMask; initial?: string }) {
  const [v, setV] = useState(initial);
  return (
    <>
      <MaskedField label="Campo" mask={mask} value={v} onChange={setV} />
      <output>{v}</output>
    </>
  );
}
const field = () => screen.getByLabelText("Campo") as HTMLInputElement;

describe("CNPJ alfanumérico (Receita Federal, 2026)", () => {
  // Exemplo oficial da Receita: 12.ABC.345/01DE-35.
  it("valida o exemplo oficial, recusa dígito errado e mantém o CNPJ numérico", () => {
    expect(isValidCnpj("12.ABC.345/01DE-35")).toBe(true);
    expect(isValidCnpj("12abc34501de35")).toBe(true);
    expect(isValidCnpj("12ABC34501DE36")).toBe(false);
    expect(isValidCnpj("12ABC34501DEA5")).toBe(false);
    expect(isValidCnpj("11.222.333/0001-81")).toBe(true);
    expect(isValidCnpj("00000000000000")).toBe(false);
  });

  it("o campo aceita letras e não acusa erro", () => {
    render(<Field mask="cnpj" />);
    fireEvent.change(field(), { target: { value: "12abc34501de35" } });
    fireEvent.blur(field());
    expect(field().value).toBe("12.ABC.345/01DE-35");
    expect(field().getAttribute("aria-invalid")).not.toBe("true");
  });
});

describe("telefone colado da agenda", () => {
  it("+55 não toma o lugar do DDD", () => {
    expect(maskBr("phone", "+55 (11) 98765-4321")).toBe("(11) 98765-4321");
    expect(maskBr("phone", "5511987654321")).toBe("(11) 98765-4321");
  });
  it("DDD 55 (Santa Maria, RS) continua valendo", () => {
    expect(maskBr("phone", "55987654321")).toBe("(55) 98765-4321");
    expect(maskBr("phone", "559876543210")).toBe("(55) 98765-4321");
  });
});

describe("edição no meio da máscara", () => {
  const edit = (value: string, caret: number, inputType: string) => {
    const el = field();
    el.focus();
    fireEvent.input(el, { target: { value, selectionStart: caret, selectionEnd: caret }, inputType });
    return el;
  };
  it("o cursor fica onde a pessoa digitou", () => {
    render(<Field mask="cpf" initial="12345678909" />);
    const el = edit("12.456.789-09", 2, "deleteContentBackward");
    expect(el.value).toBe("124.567.890-9");
    expect(el.selectionStart).toBe(2);
  });
  it("Backspace sobre o ponto apaga o dígito anterior em vez de não fazer nada", () => {
    render(<Field mask="cpf" initial="12345678909" />);
    const el = edit("123456.789-09", 3, "deleteContentBackward");
    expect(el.value).toBe("124.567.890-9");
    expect(el.selectionStart).toBe(2);
  });
});

describe("chave Pix no formato do Banco Central", () => {
  const key = (k: string) => {
    const account = pixPayload({ key: k, name: "Loja", city: "SP" }).slice(8);
    const at = account.indexOf("br.gov.bcb.pix") + 14;
    return account.slice(at + 4, at + 4 + Number(account.slice(at + 2, at + 4)));
  };
  it.each([
    ["123.456.789-09", "12345678909"],
    ["11.222.333/0001-81", "11222333000181"],
    ["12.ABC.345/01DE-35", "12ABC34501DE35"],
    ["+55 (11) 98765-4321", "+5511987654321"],
    ["(11) 98765-4321", "+5511987654321"],
    ["Financeiro@Loja.com", "financeiro@loja.com"],
    ["123e4567-e12b-12d1-a456-426655440000", "123e4567-e12b-12d1-a456-426655440000"],
  ])("%s → %s", (input, expected) => expect(key(input)).toBe(expected));
});

import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { OmniSearch, SearchField, TextField, TimePicker } from "..";

// Dicas de teclado/preeenchimento (WCAG 1.3.5): o tipo do campo deriva o teclado virtual
// e o token de autocomplete; o consumidor sempre vence passando as props.
describe("dicas de entrada nos campos", () => {
  it("TextField deriva inputmode/autocomplete do type", () => {
    render(<TextField label="E-mail" type="email" />);
    const input = screen.getByLabelText("E-mail");
    expect(input.getAttribute("inputmode")).toBe("email");
    expect(input.getAttribute("autocomplete")).toBe("email");
  });

  it("TextField search ganha enterKeyHint; number ganha decimal", () => {
    render(<TextField label="Busca" type="search" />);
    expect(screen.getByLabelText("Busca").getAttribute("enterkeyhint")).toBe("search");
    expect(screen.getByLabelText("Busca").getAttribute("inputmode")).toBe("search");
  });

  it("TextField number usa teclado decimal", () => {
    render(<TextField label="Valor" type="number" />);
    expect(screen.getByLabelText("Valor").getAttribute("inputmode")).toBe("decimal");
  });

  it("consumidor sobrescreve e desliga a dica", () => {
    render(<TextField label="E-mail" type="email" inputMode="text" autoComplete="off" />);
    const input = screen.getByLabelText("E-mail");
    expect(input.getAttribute("inputmode")).toBe("text");
    expect(input.getAttribute("autocomplete")).toBe("off");
  });

  it("TextField sem type não ganha dica nenhuma", () => {
    render(<TextField label="Nome" />);
    const input = screen.getByLabelText("Nome");
    expect(input.getAttribute("inputmode")).toBeNull();
    expect(input.getAttribute("autocomplete")).toBeNull();
  });

  it("SearchField e OmniSearch pedem teclado de busca", () => {
    const { rerender } = render(<SearchField label="Buscar" value="" onChange={() => {}} />);
    const search = screen.getByLabelText("Buscar");
    expect(search.getAttribute("inputmode")).toBe("search");
    expect(search.getAttribute("enterkeyhint")).toBe("search");
    rerender(<OmniSearch label="Buscar tudo" value="" onChange={() => {}} />);
    const omni = screen.getByLabelText("Buscar tudo");
    expect(omni.getAttribute("inputmode")).toBe("search");
    expect(omni.getAttribute("enterkeyhint")).toBe("search");
  });

  it("TimePicker pede teclado numérico", () => {
    render(<TimePicker label="Horário" />);
    const input = screen.getByRole("combobox", { name: "Horário" });
    expect(input.getAttribute("inputmode")).toBe("numeric");
    expect(input.getAttribute("autocomplete")).toBe("off");
  });
});

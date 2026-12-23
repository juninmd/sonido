import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TagInput } from "../index";

const emails = (t: string) => /@/.test(t) || "E-mail inválido";
const paste = (el: HTMLElement, text: string) => fireEvent.paste(el, { clipboardData: { getData: () => text } });

describe("TagInput: colar uma lista com itens recusados", () => {
  it("cria os válidos e deixa os recusados no campo para corrigir", () => {
    render(<TagInput label="E-mails" validate={emails} />);
    const input = screen.getByLabelText("E-mails") as HTMLInputElement;
    paste(input, "bia@x.com, sem-arroba");
    expect(screen.getByRole("button", { name: "Remover bia@x.com" })).toBeInTheDocument();
    expect(input.value).toBe("sem-arroba");
    expect(screen.getByText("E-mail inválido")).toBeInTheDocument();
  });

  it("se nada passa, a colagem inteira continua no campo", () => {
    render(<TagInput label="E-mails" validate={emails} />);
    const input = screen.getByLabelText("E-mails") as HTMLInputElement;
    paste(input, "ana, joao");
    expect(input.value).toBe("ana joao");
    expect(screen.queryByRole("button", { name: /Remover/ })).toBeNull();
  });

  it("tudo válido continua limpando o campo", () => {
    render(<TagInput label="E-mails" validate={emails} />);
    const input = screen.getByLabelText("E-mails") as HTMLInputElement;
    paste(input, "a@x.com; b@x.com");
    expect(input.value).toBe("");
    expect(screen.getAllByRole("button", { name: /Remover/ })).toHaveLength(2);
  });
});

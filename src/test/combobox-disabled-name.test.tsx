import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Combobox } from "../index";

const ufs = [
  { value: "SP", label: "São Paulo" },
  { value: "MG", label: "Minas Gerais" },
];

describe("Combobox: disabled e name", () => {
  it("desabilitado não abre a lista nem deixa limpar", () => {
    const onChange = vi.fn();
    render(<Combobox label="UF" options={ufs} value="SP" onChange={onChange} clearable disabled />);
    const input = screen.getByRole("combobox");
    expect(input).toBeDisabled();
    fireEvent.click(input);
    fireEvent.focus(input);
    fireEvent.keyDown(input, { key: "ArrowDown" });
    fireEvent.keyDown(input, { key: "Escape" });
    expect(input).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("button", { name: /limpar/i })).toBeNull();
    expect(onChange).not.toHaveBeenCalled();
  });

  it("com name, o valor escolhido entra no formulário nativo", () => {
    const { container } = render(
      <form>
        <Combobox label="UF" name="uf" options={ufs} value="MG" onChange={() => {}} />
      </form>,
    );
    const form = container.querySelector("form") as HTMLFormElement;
    expect(new FormData(form).get("uf")).toBe("MG");
  });

  it("sem escolha, o campo nomeado vai vazio", () => {
    const { container } = render(
      <form>
        <Combobox label="UF" name="uf" options={ufs} value={null} onChange={() => {}} />
      </form>,
    );
    expect(new FormData(container.querySelector("form") as HTMLFormElement).get("uf")).toBe("");
  });
});

import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Tooltip } from "../components/Tooltip";

describe("Tooltip aria-describedby", () => {
  it("liga o botão à dica sem perder o aria-describedby do filho", () => {
    render(
      <Tooltip content="Salvar alterações">
        <button type="button" aria-describedby="ajuda-extra">
          Salvar
        </button>
      </Tooltip>,
    );

    const botao = screen.getByRole("button", { name: "Salvar" });
    const dica = screen.getByRole("tooltip");
    const ids = (botao.getAttribute("aria-describedby") ?? "").split(" ");

    expect(dica.id).not.toBe("");
    expect(ids).toContain(dica.id);
    expect(ids).toContain("ajuda-extra");
  });

  it("usa só o id da dica quando o filho não tem aria-describedby", () => {
    render(
      <Tooltip content="Salvar alterações">
        <button type="button">Salvar</button>
      </Tooltip>,
    );

    const botao = screen.getByRole("button", { name: "Salvar" });
    const dica = screen.getByRole("tooltip");

    expect(botao.getAttribute("aria-describedby")).toBe(dica.id);
  });
});

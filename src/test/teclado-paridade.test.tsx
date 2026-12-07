import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Accordion } from "../components/Accordion";
import { Menu } from "../components/Menu";
import { Tooltip } from "../components/Tooltip";
import { typeaheadIndex } from "../utils/typeahead";

// Comportamentos de teclado medidos contra o Radix (base do shadcn) em um navegador real.
describe("typeaheadIndex", () => {
  const labels = ["Editar", "Duplicar", "Mover", "Excluir", "Exportar"];
  it("uma letra pula para o próximo item que começa com ela e dá a volta", () => {
    const st = { text: "", at: 0 };
    expect(typeaheadIndex(labels, 0, st, "e", 1000)).toBe(3);
    expect(typeaheadIndex(labels, 3, st, "e", 2000)).toBe(4);
    expect(typeaheadIndex(labels, 4, st, "e", 3000)).toBe(0);
  });
  it("letras seguidas formam um prefixo", () => {
    const st = { text: "", at: 0 };
    typeaheadIndex(labels, 0, st, "e", 1000);
    expect(typeaheadIndex(labels, 3, st, "x", 1200)).toBe(3);
    expect(typeaheadIndex(labels, 3, st, "p", 1300)).toBe(4);
  });
  it("ignora espaço e teclas que não são caractere", () => {
    const st = { text: "", at: 0 };
    expect(typeaheadIndex(labels, 0, st, " ")).toBe(-1);
    expect(typeaheadIndex(labels, 0, st, "Enter")).toBe(-1);
  });
});

describe("Menu: busca por digitação", () => {
  it("focar a letra salta ao item correspondente", async () => {
    const user = userEvent.setup();
    render(
      <Menu
        trigger="Ações"
        items={["Editar", "Duplicar", "Mover"].map((label) => ({ key: label, label, onSelect: () => {} }))}
      />,
    );
    await user.click(screen.getByRole("button", { name: "Ações" }));
    await user.keyboard("m");
    expect(screen.getByRole("menuitem", { name: "Mover" })).toHaveFocus();
  });
});

describe("Accordion: teclado entre cabeçalhos", () => {
  it("setas, Home e End movem o foco entre os gatilhos", async () => {
    const user = userEvent.setup();
    render(
      <Accordion
        items={[
          { key: "a", title: "Um", content: "1" },
          { key: "b", title: "Dois", content: "2" },
          { key: "c", title: "Três", content: "3" },
        ]}
      />,
    );
    await user.tab();
    expect(screen.getByRole("button", { name: "Um" })).toHaveFocus();
    await user.keyboard("{ArrowDown}");
    expect(screen.getByRole("button", { name: "Dois" })).toHaveFocus();
    await user.keyboard("{End}");
    expect(screen.getByRole("button", { name: "Três" })).toHaveFocus();
    await user.keyboard("{ArrowDown}");
    expect(screen.getByRole("button", { name: "Um" })).toHaveFocus();
    await user.keyboard("{ArrowUp}");
    expect(screen.getByRole("button", { name: "Três" })).toHaveFocus();
    await user.keyboard("{Home}");
    expect(screen.getByRole("button", { name: "Um" })).toHaveFocus();
  });
});

describe("Tooltip: Esc dispensa (WCAG 1.4.13)", () => {
  it("marca como dispensada no Esc e volta ao sair do foco", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <Tooltip content="Dica">
        <button type="button">Favoritar</button>
      </Tooltip>,
    );
    const root = container.querySelector<HTMLElement>('[data-slot="tooltip"]');
    await user.tab();
    expect(root).not.toHaveAttribute("data-dismissed");
    await user.keyboard("{Escape}");
    expect(root).toHaveAttribute("data-dismissed");
    await user.tab();
    expect(root).not.toHaveAttribute("data-dismissed");
  });
});

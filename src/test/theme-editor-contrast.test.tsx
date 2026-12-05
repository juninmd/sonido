import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ThemeEditor } from "..";

function pairItem(name: string) {
  const item = Array.from(document.querySelectorAll<HTMLLIElement>(".sn-themeed__pairs li")).find((li) =>
    li.textContent?.startsWith(name),
  );
  if (!item) throw new Error(`par não encontrado: ${name}`);
  return item;
}

function setColor(label: string, value: string) {
  const input = screen.getByText(label).closest("label")?.querySelector("input");
  if (!input) throw new Error(`cor não encontrada: ${label}`);
  fireEvent.change(input, { target: { value } });
}

describe("ThemeEditor: rótulo do contraste segue o mínimo do par", () => {
  it("par com 3,4:1 (abaixo de 4,5) não aparece como AA nem AA+ e fica com data-ok ausente", () => {
    render(<ThemeEditor />);
    // #666666 sobre o fundo escuro padrão (#07080d) dá ~3,5:1
    setColor("Texto", "#666666");
    const item = pairItem("Texto / Fundo");
    expect(item).not.toHaveAttribute("data-ok");
    expect(item).toHaveTextContent("falha");
    expect(item).not.toHaveTextContent("AA");
  });

  it("par que atinge o mínimo mostra AA e data-ok", () => {
    render(<ThemeEditor />);
    setColor("Texto", "#ffffff");
    const item = pairItem("Texto / Fundo");
    expect(item).toHaveAttribute("data-ok");
    expect(item).toHaveTextContent("AA");
    expect(item).not.toHaveTextContent("falha");
  });
});

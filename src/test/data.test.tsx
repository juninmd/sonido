import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ActivityCalendar, AnnotatedText, KeyValueList, SortableList } from "..";

describe("ActivityCalendar", () => {
  const data = [
    { date: "2026-01-01", value: 2 },
    { date: "2026-01-02", value: 8, detail: "8 casos" },
  ];

  it("desenha um ano em células e devolve a data clicada", () => {
    const onSelect = vi.fn();
    render(<ActivityCalendar start="2026-01-01" data={data} label="Atividade" onSelect={onSelect} />);
    const cells = screen.getAllByRole("button");
    expect(cells).toHaveLength(371);
    fireEvent.click(cells[0] as HTMLElement);
    expect(onSelect).toHaveBeenCalledWith("2025-12-28");
  });

  it("anda um dia e uma semana com as setas", () => {
    render(<ActivityCalendar start="2026-01-01" data={data} label="Atividade" onSelect={() => {}} />);
    const grid = screen.getByRole("group", { name: "Atividade" });
    fireEvent.keyDown(grid, { key: "ArrowRight" });
    expect(document.activeElement).toHaveAttribute("data-index", "7");
    fireEvent.keyDown(grid, { key: "ArrowDown" });
    expect(document.activeElement).toHaveAttribute("data-index", "8");
    fireEvent.keyDown(grid, { key: "End" });
    expect(document.activeElement).toHaveAttribute("data-index", "370");
  });
});

describe("SortableList", () => {
  const items = [
    { id: "a", label: "Nightcall" },
    { id: "b", label: "Midnight City" },
  ];

  it("move com os botões e remove pelo rótulo do item", () => {
    const onReorder = vi.fn();
    const onRemove = vi.fn();
    render(<SortableList label="Fila" items={items} onReorder={onReorder} onRemove={onRemove} />);
    fireEvent.click(screen.getByRole("button", { name: "Mover para cima: Midnight City" }));
    expect(onReorder).toHaveBeenCalledWith(1, 0);
    fireEvent.click(screen.getByRole("button", { name: "Remover: Nightcall" }));
    expect(onRemove).toHaveBeenCalledWith("a");
    expect(screen.getByRole("button", { name: "Mover para cima: Nightcall" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Mover para baixo: Midnight City" })).toBeDisabled();
  });
});

describe("KeyValueList", () => {
  it("usa dl e marca o valor monoespaçado", () => {
    const { container } = render(
      <KeyValueList
        label="Arquivo"
        items={[
          { label: "Formato", value: "FLAC" },
          { label: "Chave", value: "b7f3c1a9", mono: true },
        ]}
      />,
    );
    expect(container.querySelector("dl")).not.toBeNull();
    expect(screen.getByText("Formato").tagName).toBe("DT");
    expect(screen.getByText("b7f3c1a9")).toHaveAttribute("data-mono");
  });
});

describe("AnnotatedText", () => {
  const tokens = [{ text: "A " }, { text: "casa", id: "casa" }, { text: " é azul." }];

  it("abre o painel da palavra e fecha", () => {
    const onWordClick = vi.fn();
    render(
      <AnnotatedText label="Texto" tokens={tokens} onWordClick={onWordClick} renderPanel={() => <span>house</span>} />,
    );
    fireEvent.click(screen.getByRole("button", { name: "casa" }));
    expect(onWordClick).toHaveBeenCalledWith("casa");
    expect(screen.getByText("house")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Fechar" }));
    expect(screen.queryByText("house")).not.toBeInTheDocument();
  });

  it("sem renderPanel, as palavras não são interativas", () => {
    render(<AnnotatedText label="Texto" tokens={tokens} />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});

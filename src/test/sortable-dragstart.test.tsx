import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SortableList } from "..";

describe("SortableList dragStart", () => {
  const items = [
    { id: "a", label: "Nightcall" },
    { id: "b", label: "Midnight City" },
  ];

  it("grava dados no dataTransfer para o Firefox iniciar o arraste", () => {
    const setData = vi.fn();
    render(<SortableList label="Fila" items={items} onReorder={() => {}} />);
    const row = screen.getByText("Midnight City").closest("li") as HTMLElement;
    const dataTransfer = { setData, effectAllowed: "none" };
    fireEvent.dragStart(row, { dataTransfer });
    expect(setData).toHaveBeenCalledWith("text/plain", "b");
    expect(dataTransfer.effectAllowed).toBe("move");
  });

  it("arrastar e soltar chama onReorder com as posições", () => {
    const onReorder = vi.fn();
    render(<SortableList label="Fila" items={items} onReorder={onReorder} />);
    const [first, second] = screen.getAllByRole("listitem");
    const dataTransfer = { setData: vi.fn(), effectAllowed: "none" };
    fireEvent.dragStart(second as HTMLElement, { dataTransfer });
    fireEvent.drop(first as HTMLElement);
    expect(onReorder).toHaveBeenCalledWith(1, 0);
  });
});

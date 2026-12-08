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

describe("SortableList: toque e anúncio", () => {
  const items = [
    { id: "a", label: "Nightcall" },
    { id: "b", label: "Midnight City" },
    { id: "c", label: "Resonance" },
  ];

  it("puxador com toque reordena por pointer events", () => {
    const onReorder = vi.fn();
    render(<SortableList label="Fila" items={items} onReorder={onReorder} />);
    const rows = screen.getAllByRole("listitem");
    const grip = rows[0].querySelector(".sn-sortable__grip") as HTMLElement;
    grip.setPointerCapture = vi.fn();
    document.elementFromPoint = vi.fn(() => rows[2]);
    fireEvent.pointerDown(grip, { pointerType: "touch", pointerId: 1 });
    fireEvent.pointerUp(grip, { pointerType: "touch", pointerId: 1, clientX: 5, clientY: 5 });
    expect(onReorder).toHaveBeenCalledWith(0, 2);
  });

  it("mouse não usa o caminho de pointer (fica com o drag nativo)", () => {
    const onReorder = vi.fn();
    render(<SortableList label="Fila" items={items} onReorder={onReorder} />);
    const grip = screen.getAllByRole("listitem")[0].querySelector(".sn-sortable__grip") as HTMLElement;
    fireEvent.pointerDown(grip, { pointerType: "mouse", pointerId: 1 });
    fireEvent.pointerUp(grip, { pointerType: "mouse", pointerId: 1 });
    expect(onReorder).not.toHaveBeenCalled();
  });

  it("anuncia a nova posição após mover pelo botão", () => {
    render(<SortableList label="Fila" items={items} onReorder={() => {}} />);
    fireEvent.click(screen.getByRole("button", { name: /Mover para baixo: Nightcall/ }));
    expect(screen.getByRole("status")).toHaveTextContent("Nightcall: posição 2 de 3");
  });
});

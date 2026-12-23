import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SubTabs, Tabs } from "..";

// O jsdom não herda `direction` do `dir` de um ancestral: aqui todo elemento responde "rtl".
const real = window.getComputedStyle.bind(window);
beforeEach(() => {
  vi.spyOn(window, "getComputedStyle").mockImplementation((el) =>
    Object.defineProperty(real(el), "direction", { value: "rtl", configurable: true }),
  );
});
afterEach(() => vi.restoreAllMocks());

const items = [
  { key: "a", label: "A" },
  { key: "b", label: "B" },
  { key: "c", label: "C" },
];

describe("em RTL a seta das abas segue o que está na tela", () => {
  it("Tabs (items): ← vai para a próxima aba e → volta", () => {
    const onChange = vi.fn();
    render(<Tabs label="Seções" items={items} value="a" onChange={onChange} />);
    fireEvent.keyDown(screen.getByRole("tab", { name: "A" }), { key: "ArrowLeft" });
    expect(onChange).toHaveBeenLastCalledWith("b");
    fireEvent.keyDown(screen.getByRole("tab", { name: "A" }), { key: "ArrowRight" });
    expect(onChange).toHaveBeenLastCalledWith("c");
  });

  it("SubTabs: ← vai para a próxima aba e → volta", () => {
    const onChange = vi.fn();
    render(<SubTabs label="Filtro" items={items} value="a" onChange={onChange} />);
    fireEvent.keyDown(screen.getByRole("tab", { name: "A" }), { key: "ArrowLeft" });
    expect(onChange).toHaveBeenLastCalledWith("b");
    fireEvent.keyDown(screen.getByRole("tab", { name: "A" }), { key: "ArrowRight" });
    expect(onChange).toHaveBeenLastCalledWith("c");
  });
});

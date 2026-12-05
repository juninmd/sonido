import { render, screen } from "@testing-library/react";
import { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { type WheelWord, WordWheel } from "../components/WordWheel";

const still = () =>
  vi.stubGlobal("matchMedia", () => ({ matches: true, addEventListener() {}, removeEventListener() {} }));

const items = [
  { id: "a", label: "alfa", score: 9 },
  { id: "b", label: "beta", score: 5 },
  { id: "c", label: "gama", score: 7 },
];

// Pai que passa um array novo (mesmo conteúdo) a cada render: a roda não deve reiniciar nem avisar de novo.
describe("WordWheel: dados novos são comparados por conteúdo", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("re-render com array de mesmo conteúdo não dispara onFocusChange de novo", () => {
    still();
    const onFocusChange = vi.fn();
    const { rerender } = render(<WordWheel items={items} onFocusChange={onFocusChange} />);
    const after = onFocusChange.mock.calls.length;
    rerender(<WordWheel items={items.map((i) => ({ ...i }))} onFocusChange={onFocusChange} />);
    rerender(<WordWheel items={items.map((i) => ({ ...i }))} onFocusChange={onFocusChange} />);
    expect(onFocusChange).toHaveBeenCalledTimes(after);
  });

  it("pai que faz setState em onFocusChange não entra em laço", () => {
    still();
    let calls = 0;
    function Parent() {
      const [, setWord] = useState<WheelWord | null>(null);
      return (
        <WordWheel
          items={items.map((i) => ({ ...i }))}
          onFocusChange={(w) => {
            calls++;
            // Guarda só para o teste terminar se o laço existir.
            if (calls < 20) setWord(w);
          }}
        />
      );
    }
    render(<Parent />);
    expect(calls).toBe(1);
  });

  it("conteúdo novo (rótulo diferente) reconstrói a roda", () => {
    still();
    const onFocusChange = vi.fn();
    const { rerender } = render(<WordWheel items={items} onFocusChange={onFocusChange} />);
    const before = onFocusChange.mock.calls.length;
    rerender(
      <WordWheel items={[{ id: "a", label: "delta", score: 9 }, ...items.slice(1)]} onFocusChange={onFocusChange} />,
    );
    expect(onFocusChange.mock.calls.length).toBeGreaterThan(before);
    expect(screen.getByRole("listbox")).toHaveTextContent("Delta");
  });
});

import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { NumberInput, type NumberInputProps } from "../index";

function setup(initial: number | null, props: Partial<NumberInputProps> = {}) {
  const spy = vi.fn();
  function Demo() {
    const [v, setV] = useState(initial);
    return (
      <NumberInput
        label="Valor"
        {...props}
        value={v}
        onChange={(n) => {
          spy(n);
          setV(n);
        }}
      />
    );
  }
  render(<Demo />);
  return { input: screen.getByRole("spinbutton") as HTMLInputElement, spy };
}

describe("NumberInput não altera o valor sozinho", () => {
  it("passar pelo campo sem digitar não dispara onChange nem perde casas", () => {
    const { input, spy } = setup(1234.567, { format: { style: "currency", currency: "BRL" } });
    fireEvent.focus(input);
    fireEvent.blur(input);
    expect(spy).not.toHaveBeenCalled();
  });

  it("percentual: 15% continua 0,15 e digitar 20 vira 0,2", () => {
    const { input, spy } = setup(0.15, { format: { style: "percent" } });
    expect(input.value).toBe("15%");
    fireEvent.focus(input);
    fireEvent.blur(input);
    expect(spy).not.toHaveBeenCalled();
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: "20" } });
    fireEvent.blur(input);
    expect(spy).toHaveBeenLastCalledWith(0.2);
  });

  it("seta depois de digitar soma ao que está na tela", () => {
    const { input, spy } = setup(1);
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: "50" } });
    fireEvent.keyDown(input, { key: "ArrowUp" });
    expect(spy).toHaveBeenLastCalledWith(51);
    expect(input.value).toBe("51");
  });

  it("passo inteiro mantém as casas do valor: 1,5 + 1 = 2,5", () => {
    const { input, spy } = setup(1.5);
    fireEvent.keyDown(input, { key: "ArrowUp" });
    expect(spy).toHaveBeenLastCalledWith(2.5);
  });

  it("Home e End respeitam os limites e, sem limite, ficam com o cursor do texto", () => {
    const { input, spy } = setup(5, { max: 9 });
    fireEvent.keyDown(input, { key: "End" });
    expect(spy).toHaveBeenLastCalledWith(9);
    expect(fireEvent.keyDown(input, { key: "Home" })).toBe(true);
  });
});

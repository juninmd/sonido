import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MeterCard } from "../components/MeterCard";

const valorDaBarra = (pct: number) => {
  const { unmount } = render(<MeterCard title="Cota" pct={50} rows={[{ key: "a", label: "Mensal", pct }]} />);
  const valor = screen.getByRole("meter", { name: "Mensal" }).getAttribute("aria-valuenow");
  unmount();
  return valor;
};

describe("MeterCard aria-valuenow", () => {
  it("limita o valor acima de 100 a 100", () => {
    expect(valorDaBarra(120)).toBe("100");
  });

  it("limita o valor abaixo de 0 a 0", () => {
    expect(valorDaBarra(-5)).toBe("0");
  });

  it("arredonda valores dentro da faixa", () => {
    expect(valorDaBarra(42.4)).toBe("42");
    expect(valorDaBarra(100)).toBe("100");
  });
});

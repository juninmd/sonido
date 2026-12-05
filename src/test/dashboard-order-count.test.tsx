import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Dashboard } from "../../blocks";

/** Valor do indicador "Pedidos" (o `dd` logo após o `dt`). */
const pedidos = (container: HTMLElement) => {
  const dt = Array.from(container.querySelectorAll("dt")).find((el) => el.textContent === "Pedidos");
  return dt?.nextElementSibling?.textContent;
};

describe("Painel: indicador de pedidos", () => {
  it("mostra a contagem real de pedidos da lista", () => {
    const { container } = render(<Dashboard nav={false} />);
    // O padrão tem 5 pedidos: antes o painel mostrava 305 (5 x 61).
    expect(pedidos(container)).toBe("5");
  });

  it("usa a prop orderCount quando a contagem total é conhecida", () => {
    const { container } = render(<Dashboard nav={false} orderCount={128} />);
    expect(pedidos(container)).toBe("128");
  });
});

import { act, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { axisScale } from "../components/AreaChart/chartUtils";
import { BarChart, GroupedBarChart } from "../index";

afterEach(() => vi.unstubAllGlobals());

describe("valores negativos nas barras", () => {
  const data = [
    { label: "jan", value: 30 },
    { label: "fev", value: -10 },
  ];

  it("BarChart divide a altura entre os dois lados do zero", () => {
    const { container } = render(<BarChart label="Saldo" data={data} />);
    const figure = container.querySelector(".sn-chart") as HTMLElement;
    const bars = [...container.querySelectorAll<HTMLElement>(".sn-chart__bar")];
    expect(figure.classList.contains("sn-chart--signed")).toBe(true);
    expect(figure.style.getPropertyValue("--sn-zero")).toBe("0.25");
    expect(bars.map((b) => b.style.getPropertyValue("--sn-v"))).toEqual(["0.75", "0.25"]);
    expect(bars.map((b) => b.hasAttribute("data-negative"))).toEqual([false, true]);
  });

  it("BarChart sem negativos continua como antes, e tudo zero não divide por zero", () => {
    const { container, rerender } = render(<BarChart label="Vendas" data={[{ label: "a", value: 4 }]} />);
    expect(container.querySelector(".sn-chart--signed")).toBeNull();
    rerender(<BarChart label="Vendas" data={[{ label: "a", value: 0 }]} />);
    const bar = container.querySelector<HTMLElement>(".sn-chart__bar");
    expect(bar?.style.getPropertyValue("--sn-v")).toBe("0");
  });

  it("GroupedBarChart: a coluna negativa começa no zero e desce, sem altura zerada", () => {
    // jsdom não faz layout: o gráfico só desenha depois que o ResizeObserver informa a largura.
    vi.stubGlobal(
      "ResizeObserver",
      class {
        constructor(private notify: ResizeObserverCallback) {}
        observe() {
          const entry = { contentRect: new DOMRect(0, 0, 400, 200) } as ResizeObserverEntry;
          act(() => this.notify([entry], this as unknown as ResizeObserver));
        }
        disconnect() {}
      },
    );
    const { container } = render(
      <GroupedBarChart label="Saldo" labels={["jan", "fev"]} series={[{ name: "s", values: [30, -10] }]} />,
    );
    const zero = Number(container.querySelector(".sn-gbar__zero")?.getAttribute("y1"));
    const [up, down] = [...container.querySelectorAll("rect")].map((r) => ({
      y: Number(r.getAttribute("y")),
      h: Number(r.getAttribute("height")),
    }));
    expect(up.y + up.h).toBeCloseTo(zero);
    expect(down.y).toBeCloseTo(zero);
    expect(down.h).toBeCloseTo(up.h / 3);
  });

  it("o eixo cobre só o lado que tem valor e sempre marca o zero", () => {
    expect(axisScale([5, 8], 4)).toEqual({ min: 0, max: 10, marks: [0, 2.5, 5, 7.5, 10] });
    expect(axisScale([-4, -8], 4)).toEqual({ min: -8, max: 0, marks: [-8, -6, -4, -2, 0] });
    expect(axisScale([], 4).max).toBe(1);
  });
});

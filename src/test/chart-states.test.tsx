import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AreaChart, DonutChart, GroupedBarChart } from "../index";

const series = [{ name: "Receita", values: [1, 2, 3] }];
const labels = ["Seg", "Ter", "Qua"];

const charts = {
  AreaChart: (p: object) => <AreaChart label="Receita" labels={labels} series={series} {...p} />,
  GroupedBarChart: (p: object) => <GroupedBarChart label="Receita" labels={labels} series={series} {...p} />,
  DonutChart: (p: object) => <DonutChart label="Receita" data={[{ label: "A", value: 3 }]} {...p} />,
};

describe.each(Object.entries(charts))("%s: estados", (name, chart) => {
  it("mostra o erro e chama onRetry", () => {
    const onRetry = vi.fn();
    render(chart({ error: "Não deu para carregar.", onRetry }));
    expect(screen.getByRole("alert")).toHaveTextContent("Não deu para carregar.");
    fireEvent.click(screen.getByRole("button", { name: "Tentar de novo" }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("mostra o esqueleto ao carregar, sem o gráfico", () => {
    const { container } = render(chart({ loading: true }));
    expect(container.querySelector(".sn-table, table")).toBeNull();
  });

  it(`${name} desenha normalmente quando está pronto`, () => {
    const { container } = render(chart({}));
    expect(container.querySelector("table")).not.toBeNull();
  });
});

describe("estado vazio", () => {
  it("AreaChart sem pontos mostra o título vazio", () => {
    render(<AreaChart label="Receita" labels={[]} series={[]} emptyTitle="Sem vendas ainda" />);
    expect(screen.getByText("Sem vendas ainda")).toBeInTheDocument();
  });
  it("DonutChart sem dados mostra o título vazio", () => {
    render(<DonutChart label="Receita" data={[]} emptyTitle="Sem vendas ainda" />);
    expect(screen.getByText("Sem vendas ainda")).toBeInTheDocument();
  });
});

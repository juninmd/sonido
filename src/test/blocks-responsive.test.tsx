import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Customers, Dashboard, NotFound, Pricing } from "../../blocks";
import blocksCss from "../../blocks/blocks.css?raw";
import barChartCss from "../components/BarChart/BarChart.css?raw";
import sidebarCss from "../components/Sidebar/Sidebar.css?raw";

describe("blocos: correções responsivas", () => {
  it("Painel consulta a coluna principal e recolhe a navegação no tablet", () => {
    expect(blocksCss).toMatch(
      /\.sn-blk-dash-main\s*\{[^}]*container-type:\s*inline-size;[^}]*container-name:\s*sn-dash;/s,
    );
    expect(blocksCss).toMatch(/@container \(max-width: 900px\) \{[\s\S]*?\.sn-blk-dash-rail\s*\{\s*display:\s*none;/);
    expect(blocksCss).toMatch(
      /@container sn-dash \(max-width: 780px\)\s*\{[^}]*\.sn-blk-headline\s*\{[^}]*grid-template-columns:\s*minmax\(0,\s*1fr\);/s,
    );
  });

  it("Painel dá respiro aos indicadores no celular e não quebra nomes no tablet", () => {
    expect(blocksCss).toMatch(
      /@container sn-dash \(max-width: 520px\)\s*\{[^}]*\.sn-blk-facts\s*\{[^}]*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\);/s,
    );
    expect(blocksCss).toContain(".sn-blk-facts > div:last-child:nth-child(odd)");
    render(<Dashboard />);
    expect(screen.getByText("Ana Souza")).toHaveClass("sn-blk-nowrap");
    expect(screen.getByText("R$ 289,90")).toHaveClass("sn-blk-nowrap");
  });

  it("Clientes mantém moeda e plano em uma linha e marca a tabela rolável", () => {
    render(<Customers />);
    const region = document.querySelector<HTMLElement>(".sn-blk-clients-table");
    expect(region).not.toBeNull();
    expect(region).toHaveAttribute("role", "region");
    expect(within(region as HTMLElement).getByText("R$ 1.290,00")).toHaveClass("sn-blk-nowrap");
    expect(
      within(region as HTMLElement)
        .getAllByText("Pro")[0]
        .closest(".sn-blk-nowrap"),
    ).not.toBeNull();
    expect(blocksCss).toMatch(/\.sn-blk-clients-table \.sn-table\s*\{[^}]*min-width:\s*32rem;/s);
  });

  it("Overview e Pricing usam três colunas no tablet e uma no celular", () => {
    expect(blocksCss).toMatch(/\.sn-blk-kpis\s*\{[^}]*grid-template-columns:\s*repeat\(3,\s*minmax\(0,\s*1fr\)\);/s);
    expect(blocksCss).toMatch(
      /@container sn-dash \(max-width: 700px\)\s*\{\s*\.sn-blk-kpis\s*\{[^}]*grid-template-columns:\s*minmax\(0,\s*1fr\);/s,
    );
    expect(blocksCss).toMatch(/\.sn-blk-plans\s*\{[^}]*grid-template-columns:\s*repeat\(3,\s*minmax\(0,\s*1fr\)\);/s);
    expect(blocksCss).toMatch(
      /@container \(max-width: 700px\)\s*\{\s*\.sn-blk-plans\s*\{[^}]*grid-template-columns:\s*minmax\(0,\s*1fr\);/s,
    );
    render(<Pricing />);
    expect(screen.getByRole("button", { name: "Assinar o Pro" })).toBeInTheDocument();
  });

  it("casca, barra lateral e painel dividem o mesmo limite no ultrawide", () => {
    expect(blocksCss).toMatch(/--sn-blk-shell-max:\s*1600px;/);
    expect(sidebarCss).toMatch(
      /\.sn-sidebar-layout\s*\{[^}]*max-width:\s*var\(--sn-blk-shell-max,\s*100rem\);[^}]*margin-inline:\s*auto;/s,
    );
    expect(blocksCss).toMatch(
      /\.sn-blk-dash\s*\{[^}]*max-width:\s*var\(--sn-blk-shell-max,\s*1600px\);[^}]*margin-inline:\s*auto;/s,
    );
  });

  it("BarChart estende as linhas de grade pela largura toda do gráfico", () => {
    expect(barChartCss).not.toMatch(/\.sn-chart--columns \.sn-chart__track\s*\{[^}]*repeating-linear-gradient/s);
    expect(barChartCss).toMatch(
      /\.sn-chart--columns \.sn-chart__track::after\s*\{[^}]*inset-inline:\s*calc\(var\(--sn-space-2\) \* -0\.5\);[^}]*repeating-linear-gradient/s,
    );
    expect(barChartCss).toContain(".sn-chart--columns .sn-chart__item:first-child .sn-chart__track::after");
    expect(barChartCss).toContain(".sn-chart--columns .sn-chart__item:last-child .sn-chart__track::after");
  });

  it("404 tem largura suficiente para o título em uma linha no desktop", () => {
    expect(blocksCss).toMatch(/\.sn-blk-404\s*\{[^}]*max-width:\s*760px;/s);
    render(<NotFound />);
    expect(screen.getByRole("heading", { level: 1, name: "Esta página não existe" })).toBeInTheDocument();
  });
});

import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DataTable } from "..";
import dataTableCss from "../components/DataTable/DataTable.css?raw";

const columns = [
  { key: "item", label: "Item", render: (r: { item: string }) => r.item },
  { key: "valor", label: "Valor", render: (r: { valor: number }) => r.valor },
];
const rows = [{ item: "A", valor: 1 }];

describe("DataTable stickyHeader", () => {
  it("sem a prop: região comum, sem classe nem variável", () => {
    render(<DataTable label="Teste" columns={columns} rows={rows} rowKey={(r) => r.item} />);
    const wrap = screen.getByRole("region", { name: "Teste" });
    expect(wrap.classList.contains("sn-table-wrap--sticky")).toBe(false);
    expect(wrap.style.getPropertyValue("--sn-table-max-h")).toBe("");
  });

  it("com stickyHeader e maxHeight: classe na região e variável com o valor", () => {
    render(
      <DataTable label="Teste" columns={columns} rows={rows} rowKey={(r) => r.item} stickyHeader maxHeight="300px" />,
    );
    const wrap = screen.getByRole("region", { name: "Teste" }) as HTMLElement;
    expect(wrap.classList.contains("sn-table-wrap--sticky")).toBe(true);
    expect(wrap.style.getPropertyValue("--sn-table-max-h")).toBe("300px");
  });

  it("stickyHeader sem maxHeight usa o padrão do CSS (70vh teto)", () => {
    render(<DataTable label="Teste" columns={columns} rows={rows} rowKey={(r) => r.item} stickyHeader />);
    const wrap = screen.getByRole("region", { name: "Teste" });
    expect(wrap.classList.contains("sn-table-wrap--sticky")).toBe(true);
  });

  it("CSS: região limitada e scroll-padding reserva o cabeçalho", () => {
    expect(dataTableCss).toContain(".sn-table-wrap--sticky");
    expect(dataTableCss).toContain("max-height: var(--sn-table-max-h, min(70vh, 560px))");
    expect(dataTableCss).toContain("scroll-padding-top:");
    expect(dataTableCss).toContain("position: sticky");
  });
});

import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AreaChart, GroupedBarChart, SonidoProvider, Treemap, useDataTable } from "..";
import { Stat } from "../components/Stat";

describe("formatação segue o locale do SonidoProvider", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("Stat formata a variação no locale configurado", () => {
    const { container, unmount } = render(
      <SonidoProvider locale="en-US">
        <Stat label="Sales" value={10} delta={1234.5} />
      </SonidoProvider>,
    );
    expect(container.querySelector(".sn-stat__delta")?.textContent).toContain("1,234.5%");
    unmount();
    const pt = render(
      <SonidoProvider locale="pt-BR">
        <Stat label="Vendas" value={10} delta={1234.5} />
      </SonidoProvider>,
    );
    expect(pt.container.querySelector(".sn-stat__delta")?.textContent).toContain("1.234,5%");
  });

  it("AreaChart usa o locale do provider no formato padrão", () => {
    const { unmount } = render(
      <SonidoProvider locale="pt-BR">
        <AreaChart label="Receita" labels={["jan"]} series={[{ name: "Vendas", values: [1234.5] }]} />
      </SonidoProvider>,
    );
    expect(screen.getByRole("table", { name: "Receita" })).toHaveTextContent("1.234,5");
    unmount();
    render(
      <SonidoProvider locale="en-US">
        <AreaChart label="Revenue" labels={["jan"]} series={[{ name: "Sales", values: [1234.5] }]} />
      </SonidoProvider>,
    );
    expect(screen.getByRole("table", { name: "Revenue" })).toHaveTextContent("1,234.5");
  });

  it("GroupedBarChart usa o locale do provider no formato padrão", () => {
    const { unmount } = render(
      <SonidoProvider locale="en-US">
        <GroupedBarChart label="Hours" labels={["mon"]} series={[{ name: "This", values: [1234.5] }]} />
      </SonidoProvider>,
    );
    expect(screen.getByRole("table", { name: "Hours" })).toHaveTextContent("1,234.5");
    unmount();
    render(
      <SonidoProvider locale="pt-BR">
        <GroupedBarChart label="Horas" labels={["seg"]} series={[{ name: "Esta", values: [1234.5] }]} />
      </SonidoProvider>,
    );
    expect(screen.getByRole("table", { name: "Horas" })).toHaveTextContent("1.234,5");
  });

  it("Treemap formata o percentual no locale do provider", () => {
    vi.stubGlobal(
      "ResizeObserver",
      class {
        cb: ResizeObserverCallback;
        constructor(cb: ResizeObserverCallback) {
          this.cb = cb;
        }
        observe() {
          this.cb([{ contentRect: { width: 400, height: 300 } } as ResizeObserverEntry], this as never);
        }
        unobserve() {}
        disconnect() {}
      },
    );
    const data = {
      name: "root",
      children: [
        { name: "A", value: 20 },
        { name: "B", value: 15 },
      ],
    };
    const { unmount } = render(
      <SonidoProvider locale="en-US">
        <Treemap data={data} label="Disk" formatValue={(v) => `${v} u`} />
      </SonidoProvider>,
    );
    expect(screen.getByRole("button", { name: "A 20 u · 57.1%" })).toBeInTheDocument();
    unmount();
    render(
      <SonidoProvider locale="pt-BR">
        <Treemap data={data} label="Disco" formatValue={(v) => `${v} u`} />
      </SonidoProvider>,
    );
    expect(screen.getByRole("button", { name: "A 20 u · 57,1%" })).toBeInTheDocument();
  });

  it("useDataTable ordena strings no locale do provider", () => {
    const rows = [{ name: "ä" }, { name: "z" }];
    const columns = [
      { key: "name", label: "Name", render: (r: { name: string }) => r.name, sort: (r: { name: string }) => r.name },
    ];
    function Probe({ label }: { label: string }) {
      const { pageRows } = useDataTable({
        rows,
        columns,
        rowKey: (r) => r.name,
        initialSort: { key: "name", dir: "ascending" },
      });
      return <output aria-label={label}>{pageRows.map((r) => r.name).join("")}</output>;
    }
    const { unmount } = render(
      <SonidoProvider locale="en-US">
        <Probe label="en" />
      </SonidoProvider>,
    );
    expect(screen.getByLabelText("en")).toHaveTextContent("äz");
    unmount();
    render(
      <SonidoProvider locale="sv-SE">
        <Probe label="sv" />
      </SonidoProvider>,
    );
    expect(screen.getByLabelText("sv")).toHaveTextContent("zä");
  });
});

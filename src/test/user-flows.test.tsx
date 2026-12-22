import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import {
  AreaChart,
  BarChart,
  Calendar,
  Combobox,
  DataTable,
  DateRangePicker,
  DonutChart,
  FileUpload,
  Form,
  SortableList,
  TextField,
  useForm,
} from "../index";

describe("Calendar", () => {
  it("o botão de mês mantém o foco: Enter de novo avança em vez de escolher uma data", () => {
    const pick = vi.fn();
    render(<Calendar value={new Date(2026, 11, 10)} onChange={pick} />);
    const next = screen.getByRole("button", { name: "Próximo mês" });
    next.focus();
    fireEvent.click(next);
    expect(document.activeElement).toBe(next);
    expect(pick).not.toHaveBeenCalled();
  });

  it("acompanha o valor trocado por fora", () => {
    const { rerender } = render(<Calendar value={new Date(2026, 11, 10)} />);
    rerender(<Calendar value={new Date(2027, 4, 5)} />);
    expect(screen.getByRole("heading").textContent).toMatch(/maio de 2027/i);
  });

  it("com min no futuro abre no mês certo e o Tab chega a um dia livre", () => {
    const n = new Date();
    const min = new Date(n.getFullYear(), n.getMonth() + 1, 3);
    const { container } = render(<Calendar min={min} />);
    const stop = container.querySelector<HTMLButtonElement>('[data-day][tabindex="0"]');
    expect(stop?.disabled).toBe(false);
    expect(stop?.textContent).toBe("3");
  });

  it("atalho de período que sai do min fica desabilitado", () => {
    const n = new Date();
    render(
      <DateRangePicker
        label="Período"
        value={{ start: null, end: null }}
        onChange={() => {}}
        min={new Date(n.getFullYear(), n.getMonth(), n.getDate() - 9)}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: /Período/ }));
    expect((screen.getByRole("button", { name: /30 dias/ }) as HTMLButtonElement).disabled).toBe(true);
    expect((screen.getByRole("button", { name: /7 dias/ }) as HTMLButtonElement).disabled).toBe(false);
  });
});

describe("Combobox", () => {
  const options = Array.from({ length: 20 }, (_, i) => ({ value: String(i), label: `Cidade ${i}` }));
  it("clicar de novo depois de escolher reabre a lista, na opção escolhida", () => {
    function Demo() {
      const [v, setV] = useState<string | null>(null);
      return <Combobox label="Cidade" value={v} onChange={setV} options={options} />;
    }
    render(<Demo />);
    const input = screen.getByRole("combobox");
    fireEvent.focus(input);
    fireEvent.click(screen.getByRole("option", { name: "Cidade 3" }));
    expect(input.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(input);
    expect(input.getAttribute("aria-expanded")).toBe("true");
    expect(input.getAttribute("aria-activedescendant")).toBe(screen.getByRole("option", { name: "Cidade 3" }).id);
  });

  it("a opção ativa rola para dentro da lista ao navegar com as setas", () => {
    const scroll = vi.fn();
    Element.prototype.scrollIntoView = scroll;
    render(<Combobox label="Cidade" value={null} onChange={() => {}} options={options} />);
    const input = screen.getByRole("combobox");
    fireEvent.focus(input);
    scroll.mockClear();
    fireEvent.keyDown(input, { key: "ArrowDown" });
    expect(scroll).toHaveBeenCalledWith({ block: "nearest" });
  });
});

describe("DataTable", () => {
  it("ordena nomes com acento na ordem do português, sem useDataTable", () => {
    const rows = ["Zeca", "Ágata", "Bruno", "Érica"].map((n) => ({ n }));
    render(
      <DataTable
        label="Clientes"
        rows={rows}
        rowKey={(r) => r.n}
        columns={[{ key: "n", label: "Nome", render: (r) => r.n, sort: (r) => r.n }]}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Nome" }));
    expect(screen.getAllByRole("cell").map((c) => c.textContent)).toEqual(["Ágata", "Bruno", "Érica", "Zeca"]);
  });
});

describe("FileUpload", () => {
  it("arquivo solto fora do accept é recusado com aviso", () => {
    const change = vi.fn();
    const { container } = render(<FileUpload label="Foto" accept="image/*,.pdf" files={[]} onChange={change} />);
    const png = new File(["x"], "foto.png", { type: "image/png" });
    const pdf = new File(["x"], "nota.PDF");
    const exe = new File(["x"], "virus.exe", { type: "application/x-msdownload" });
    fireEvent.drop(container.querySelector(".sn-upload__zone") as Element, {
      dataTransfer: { files: [exe, png, pdf] },
    });
    expect(change).toHaveBeenCalledWith([png, pdf]);
    expect(screen.getByRole("alert").textContent).toContain("virus.exe");
  });
});

describe("SortableList", () => {
  function Demo() {
    const [items, setItems] = useState(["Um", "Dois", "Três"].map((id) => ({ id, label: id })));
    return (
      <SortableList
        label="Fila"
        items={items}
        onReorder={(from, to) =>
          setItems((l) => {
            const n = [...l];
            n.splice(to, 0, ...n.splice(from, 1));
            return n;
          })
        }
        onRemove={(id) => setItems((l) => l.filter((i) => i.id !== id))}
      />
    );
  }
  it("o foco não cai no body ao chegar na ponta nem ao remover", () => {
    render(<Demo />);
    fireEvent.click(screen.getByRole("button", { name: "Mover para cima: Dois" }));
    expect(document.activeElement?.getAttribute("aria-label")).toBe("Mover para baixo: Dois");
    fireEvent.click(screen.getByRole("button", { name: "Remover: Três" }));
    expect(document.activeElement?.getAttribute("aria-label")).toBe("Remover: Um");
  });
});

describe("Form", () => {
  function One({ id }: { id: string }) {
    const form = useForm<{ email: string }>({
      schema: {
        safeParse: () => ({ success: false, error: { issues: [{ path: ["email"], message: "Obrigatório" }] } }),
      },
      defaultValues: { email: "" },
    });
    return (
      <Form form={form} onSubmit={() => {}} aria-label={id}>
        <Form.Field name="email">
          <TextField label="E-mail" />
        </Form.Field>
      </Form>
    );
  }
  it("com dois formulários na tela, o erro foca o campo do que foi enviado", async () => {
    render(
      <>
        <One id="A" />
        <One id="B" />
      </>,
    );
    const b = screen.getByRole("form", { name: "B" });
    fireEvent.submit(b);
    await vi.waitFor(() => expect(document.activeElement).toBe(within(b).getByLabelText("E-mail")));
  });
});

describe("gráficos", () => {
  const data = [
    { label: "a", value: 0.2 },
    { label: "b", value: 0.5 },
  ];
  it("className vai só na raiz: margem do app não conta duas vezes", () => {
    const { container } = render(
      <>
        <BarChart className="extra" label="a" data={data} />
        <DonutChart className="extra" label="b" data={data} />
      </>,
    );
    expect([...container.querySelectorAll(".extra")].map((e) => e.getAttribute("data-slot"))).toEqual([
      "bar-chart",
      "donut-chart",
    ]);
  });

  it("BarChart com frações usa a altura toda", () => {
    const { container } = render(<BarChart label="Taxa" data={data} />);
    const bars = [...container.querySelectorAll<HTMLElement>(".sn-chart__bar")];
    expect(bars.map((b) => b.style.getPropertyValue("--sn-v"))).toEqual(["0.4", "1"]);
  });

  it("AreaChart com saldo negativo mantém a linha dentro do gráfico", () => {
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
      <AreaChart label="Saldo" labels={["a", "b", "c"]} series={[{ name: "s", values: [5, -10, 8] }]} height={200} />,
    );
    const d = container.querySelector(".sn-areachart__line")?.getAttribute("d") ?? "";
    // Pares x y do caminho: todo y precisa caber entre 0 e a altura.
    const ys = [...d.matchAll(/-?[\d.]+ (-?[\d.]+)/g)].map((m) => Number(m[1]));
    expect(ys.length).toBeGreaterThan(2);
    vi.unstubAllGlobals();
    for (const y of ys) {
      expect(y).toBeGreaterThanOrEqual(0);
      expect(y).toBeLessThanOrEqual(200);
    }
  });
});

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { lintSource } from "../../cli/lint.mjs";
import { BarChart, Container, DataState, DataTable, Grid, Section, Stack, Text, VirtualList } from "../index";

describe("primitivos de layout", () => {
  it("Stack usa o token de espaço e quebra linha em row", () => {
    const { container } = render(
      <Stack direction="row" gap="xl" justify="between" as="ul">
        <li>a</li>
      </Stack>,
    );
    const el = container.firstElementChild as HTMLElement;
    expect(el.tagName).toBe("UL");
    expect(el.style.getPropertyValue("--sn-stack-gap")).toBe("var(--sn-space-5)");
    expect(el.dataset.wrap).toBe("true");
    expect(el.dataset.justify).toBe("between");
  });

  it("Grid aplica min, max e gap", () => {
    const { container } = render(<Grid min="200px" max={3} gap="sm" />);
    const el = container.firstElementChild as HTMLElement;
    expect(el.style.getPropertyValue("--sn-grid-min")).toBe("200px");
    expect(el.style.getPropertyValue("--sn-grid-max")).toBe("3");
    expect(el.dataset.max).toBe("3");
  });

  it("Container e Section", () => {
    render(
      <Container size="sm">
        <Section title="Conquistas" description="Da semana" action={<button type="button">Ver</button>}>
          <Text tone="dim">oi</Text>
        </Section>
      </Container>,
    );
    expect(screen.getByRole("region", { name: "Conquistas" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Conquistas" })).toBeInTheDocument();
  });
});

describe("DataState", () => {
  it("mostra carregando, erro com tentar de novo, vazio e conteúdo", async () => {
    const retry = vi.fn();
    const { rerender } = render(<DataState loading>conteúdo</DataState>);
    expect(screen.getByRole("status")).toHaveAttribute("aria-busy", "true");
    rerender(
      <DataState error="Sem conexão" onRetry={retry}>
        conteúdo
      </DataState>,
    );
    expect(screen.getByRole("alert")).toHaveTextContent("Sem conexão");
    await userEvent.click(screen.getByRole("button", { name: "Tentar de novo" }));
    expect(retry).toHaveBeenCalled();
    rerender(<DataState empty>conteúdo</DataState>);
    expect(screen.getByText("Nada por aqui ainda")).toBeInTheDocument();
    rerender(<DataState>conteúdo</DataState>);
    expect(screen.getByText("conteúdo")).toBeInTheDocument();
  });

  it("DataTable mantém o cabeçalho ao carregar e mostra o erro na tabela", () => {
    const cols = [{ key: "a", label: "Título", render: (r: { a: string }) => r.a }];
    const { container, rerender } = render(
      <DataTable label="Jogos" columns={cols} rows={[]} rowKey={(r) => r.a} loading loadingRows={3} />,
    );
    expect(screen.getByRole("columnheader", { name: "Título" })).toBeInTheDocument();
    expect(container.querySelectorAll(".sn-table__skeleton")).toHaveLength(3);
    rerender(<DataTable label="Jogos" columns={cols} rows={[{ a: "Hades" }]} rowKey={(r) => r.a} error />);
    expect(screen.getByRole("alert")).toHaveTextContent("Não foi possível carregar");
    expect(screen.queryByText("Hades")).not.toBeInTheDocument();
  });

  it("gráficos e listas mostram o vazio sozinhos", () => {
    render(<BarChart label="Horas" data={[]} emptyTitle="Sem horas ainda" />);
    expect(screen.getByText("Sem horas ainda")).toBeInTheDocument();
    render(<VirtualList label="Pedidos" items={[]} itemHeight={40} height={200} renderItem={() => null} />);
    expect(screen.getByText("Nada por aqui ainda")).toBeInTheDocument();
  });
});

describe("sonido lint", () => {
  it("acusa espaço solto, texto miúdo e enfeites; aceita o jeito certo", () => {
    const rules = (code: string, file?: string) => lintSource(code, file).map((f) => f.rule);
    expect(rules("<div style={{ gap: 14, fontSize: 11 }} onClick={f} />")).toEqual(
      expect.arrayContaining(["spacing-scale", "min-font-size", "click-div"]),
    );
    expect(rules("<Card><Card>a</Card></Card>")).toContain("nested-card");
    expect(rules('<p className="eyebrow">Novo</p>')).toContain("eyebrow");
    expect(rules(".a { padding: 10px; width: 900px; }", "a.css")).toEqual(["spacing-scale", "fixed-width"]);
    expect(rules('<Stack gap="md"><Text size="xs">ok</Text></Stack>')).toEqual([]);
    expect(rules("/* sonido-lint-ignore: botões */\n.a { padding: 48px; }", "a.css")).toEqual([]);
  });
});

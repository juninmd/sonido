import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Alert, Artwork, Avatar, DataState, EmptyState, Stepper, WeekStrip } from "..";

const css = (dir: string, file: string) => readFileSync(join(import.meta.dirname, "../components", dir, file), "utf8");

const STEPS = [{ label: "Conta" }, { label: "Perfil" }, { label: "Pronto" }];

describe("Stepper collapseLabels", () => {
  it("liga o colapso por padrão e mantém os rótulos dos outros passos no DOM para leitores de tela", () => {
    const { container } = render(<Stepper steps={STEPS} current={1} />);
    expect(container.querySelector("ol")).toHaveClass("sn-stepper--collapse");
    // Visualmente oculto por CSS em telas estreitas, mas o texto continua acessível.
    expect(screen.getByText("Conta")).toBeInTheDocument();
    expect(screen.getByText("Pronto")).toBeInTheDocument();
    expect(screen.getByText("Perfil").closest("li")).toHaveAttribute("aria-current", "step");
  });

  it("collapseLabels={false} desliga o colapso", () => {
    const { container } = render(<Stepper steps={STEPS} current={1} collapseLabels={false} />);
    expect(container.querySelector("ol")).not.toHaveClass("sn-stepper--collapse");
  });

  it("o CSS só esconde rótulos que não são do passo atual, e só abaixo de 520px", () => {
    const sheet = css("Stepper", "Stepper.css");
    expect(sheet).toMatch(
      /@container \(max-width: 520px\)\s*\{\s*\.sn-stepper--collapse \.sn-stepper__step:not\(\[data-state="current"\]\) \.sn-stepper__text/,
    );
  });
});

describe("Avatar icon", () => {
  it("mostra o ícone quando não há foto nem iniciais úteis", () => {
    render(<Avatar name="—" icon={<span data-testid="logo" />} />);
    expect(screen.getByTestId("logo")).toBeInTheDocument();
    // O nome segue acessível mesmo sem iniciais.
    expect(screen.getByRole("img", { name: "—" })).toBeInTheDocument();
  });

  it("prefere as iniciais quando o nome tem letras", () => {
    render(<Avatar name="Ana Lima" icon={<span data-testid="logo" />} />);
    expect(screen.queryByTestId("logo")).not.toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Ana Lima" })).toHaveTextContent("AL");
  });

  it("mostra o ícone quando a foto quebra e não há iniciais úteis", () => {
    const { container } = render(<Avatar name="—" src="https://a.invalid/x.png" icon={<span data-testid="logo" />} />);
    expect(screen.queryByTestId("logo")).not.toBeInTheDocument();
    fireEvent.error(container.querySelector("img") as HTMLImageElement);
    expect(screen.getByTestId("logo")).toBeInTheDocument();
  });

  it("não troca a foto pelo ícone enquanto ela carrega", () => {
    const { container } = render(<Avatar name="—" src="https://a.invalid/x.png" icon={<span data-testid="logo" />} />);
    expect(container.querySelector("img")).toBeInTheDocument();
    expect(screen.queryByTestId("logo")).not.toBeInTheDocument();
  });
});

describe("WeekStrip em largura estreita", () => {
  it("encolhe os dias abaixo de 420px sem tirar a altura de 44px", () => {
    const sheet = css("WeekStrip", "WeekStrip.css");
    expect(sheet).toMatch(/\.sn-week\s*\{[^}]*container-type: inline-size/);
    expect(sheet).toMatch(/@container \(max-width: 420px\)\s*\{\s*\.sn-week__day\s*\{\s*min-width: 0;/);
    expect(sheet).toMatch(/\.sn-week__day\s*\{[^}]*min-height: 44px;/);
  });

  it("clicar no dia já escolhido envia null e mantém os sete alvos", () => {
    const onChange = vi.fn();
    render(<WeekStrip label="Semana" value="2026-12-03" onChange={onChange} today="2026-12-02" start="2026-12-01" />);
    const buttons = screen.getAllByRole("button");
    expect(buttons).toHaveLength(7);
    fireEvent.click(screen.getByRole("button", { pressed: true }));
    expect(onChange).toHaveBeenLastCalledWith(null);
  });
});

describe("Artwork width", () => {
  it("aceita número (px) e valor CSS para miniatura de largura fixa", () => {
    const { container, rerender } = render(<Artwork title="Capa" width={64} />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.style.width).toBe("64px");
    expect(root.style.flexShrink).toBe("0");
    rerender(<Artwork title="Capa" width="4.5rem" />);
    expect((container.firstElementChild as HTMLElement).style.width).toBe("4.5rem");
  });

  it("sem width não define largura inline (comportamento anterior)", () => {
    const { container } = render(<Artwork title="Capa" />);
    expect((container.firstElementChild as HTMLElement).style.width).toBe("");
  });
});

describe("Alert, EmptyState e DataState repassam atributos e action", () => {
  it("Alert aceita id, aria-* e className no elemento raiz, e mantém role por tom", () => {
    const { container } = render(
      <Alert id="sync" aria-label="Sincronização" className="extra" tone="danger" title="Falhou" />,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveAttribute("id", "sync");
    expect(root).toHaveAttribute("aria-label", "Sincronização");
    expect(root).toHaveClass("extra", "sn-alert");
    expect(root).toHaveAttribute("role", "alert");
  });

  it("EmptyState aceita id e aria-* no elemento raiz", () => {
    const { container } = render(<EmptyState id="vazio" aria-describedby="ajuda" title="Nada" />);
    expect(container.firstElementChild).toHaveAttribute("id", "vazio");
    expect(container.firstElementChild).toHaveAttribute("aria-describedby", "ajuda");
  });

  it("DataState pronto sem atributos segue sem elemento extra", () => {
    const { container } = render(<DataState>conteúdo</DataState>);
    expect(container.firstElementChild).toBeNull();
    expect(container.textContent).toBe("conteúdo");
  });

  it("DataState pronto com id envolve o conteúdo com o atributo", () => {
    const { container } = render(<DataState id="lista">conteúdo</DataState>);
    expect(container.querySelector("#lista")).toHaveAttribute("data-state", "ready");
    expect(container.querySelector("#lista")).toHaveTextContent("conteúdo");
  });

  it("DataState em carregamento repassa id, className e style sem perder minHeight", () => {
    const { container } = render(
      <DataState loading id="tabela" className="extra" minHeight="200px" style={{ color: "red" }}>
        x
      </DataState>,
    );
    const root = container.querySelector("#tabela") as HTMLElement;
    expect(root).toHaveClass("sn-datastate", "extra");
    expect(root).toHaveAttribute("data-state", "loading");
    expect(root.style.minHeight).toBe("200px");
    expect(root.style.color).toBe("red");
  });

  it("action aparece no erro junto de Tentar de novo, mesmo sem onRetry", () => {
    const { rerender } = render(<DataState error="Sem rede" action={<button type="button">Suporte</button>} />);
    expect(screen.getByRole("button", { name: "Suporte" })).toBeInTheDocument();
    rerender(<DataState error="Sem rede" onRetry={() => {}} action={<button type="button">Suporte</button>} />);
    expect(screen.getByRole("button", { name: "Suporte" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /tentar de novo/i })).toBeInTheDocument();
  });

  it("no vazio, action vale só sem emptyAction", () => {
    const { rerender } = render(<DataState empty action={<button type="button">Ver</button>} />);
    expect(screen.getByRole("button", { name: "Ver" })).toBeInTheDocument();
    rerender(
      <DataState
        empty
        action={<button type="button">Ver</button>}
        emptyAction={<button type="button">Adicionar</button>}
      />,
    );
    expect(screen.getByRole("button", { name: "Adicionar" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Ver" })).not.toBeInTheDocument();
  });
});

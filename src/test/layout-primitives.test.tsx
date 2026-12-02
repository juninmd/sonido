import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fireEvent, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import { Container, Grid, PageHeader, Section, STACK_GROW_CLASS, Stack, Text, VisuallyHidden } from "../index";

const COMP = join(import.meta.dirname, "../components");

describe("Stack repassa atributos, ref e o utilitário de crescimento", () => {
  it("entrega ref ao elemento e repassa id, aria, data, role e hidden", () => {
    const ref = createRef<HTMLElement>();
    render(
      <Stack ref={ref} id="s1" aria-label="Ações" data-testid="st" role="group" hidden>
        <span>x</span>
      </Stack>,
    );
    const el = screen.getByTestId("st");
    expect(ref.current).toBe(el);
    expect(el).toHaveAttribute("id", "s1");
    expect(el).toHaveAttribute("aria-label", "Ações");
    expect(el).toHaveAttribute("role", "group");
    expect(el).toHaveAttribute("hidden");
  });

  it("dispara onClick do elemento", () => {
    const onClick = vi.fn();
    render(<Stack onClick={onClick}>x</Stack>);
    fireEvent.click(screen.getByText("x"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('as="form" aceita noValidate', () => {
    const { container } = render(<Stack as="form" noValidate />);
    expect(container.querySelector("form")).toHaveAttribute("novalidate");
  });

  it("o utilitário de crescimento é uma classe sn- que o filho carrega", () => {
    expect(STACK_GROW_CLASS).toBe("sn-stack__grow");
    render(
      <Stack direction="row">
        <span className={STACK_GROW_CLASS}>campo</span>
      </Stack>,
    );
    expect(screen.getByText("campo")).toHaveClass("sn-stack__grow");
  });

  it("regra [hidden] vence o display: flex (guarda textual: jsdom não aplica o CSS)", () => {
    const css = readFileSync(join(COMP, "Stack/Stack.css"), "utf8");
    expect(css).toMatch(/\.sn-stack\[hidden\]\s*\{\s*display:\s*none/);
  });
});

describe("Text: corte por linhas, quebra e tom herdado", () => {
  it("lines limita a 1..6 e grava a contagem na variável de CSS", () => {
    const { rerender } = render(<Text lines={9}>a</Text>);
    expect(screen.getByText("a")).toHaveStyle({ "--sn-text-lines": "6" });
    expect(screen.getByText("a")).toHaveAttribute("data-clamp");
    rerender(<Text lines={0}>a</Text>);
    expect(screen.getByText("a").style.getPropertyValue("--sn-text-lines")).toBe("1");
    rerender(<Text lines={3.4}>a</Text>);
    expect(screen.getByText("a").style.getPropertyValue("--sn-text-lines")).toBe("3");
  });

  it("sem lines não há corte e o style do usuário é preservado", () => {
    render(<Text style={{ marginTop: "4px" }}>b</Text>);
    expect(screen.getByText("b")).not.toHaveAttribute("data-clamp");
    expect(screen.getByText("b").style.marginTop).toBe("4px");
  });

  it("lines mantém o style do usuário junto com a variável", () => {
    render(
      <Text lines={2} style={{ marginTop: "4px" }}>
        c
      </Text>,
    );
    const el = screen.getByText("c");
    expect(el.style.marginTop).toBe("4px");
    expect(el.style.getPropertyValue("--sn-text-lines")).toBe("2");
  });

  it('wrap="anywhere" marca a quebra de palavra longa', () => {
    render(<Text wrap="anywhere">https://exemplo.com/longo</Text>);
    expect(screen.getByText("https://exemplo.com/longo")).toHaveAttribute("data-wrap", "anywhere");
  });

  it('tone="inherit" não recebe cor própria (herda do pai)', () => {
    render(<Text tone="inherit">d</Text>);
    expect(screen.getByText("d")).toHaveAttribute("data-tone", "inherit");
  });

  it("entrega ref ao elemento", () => {
    const ref = createRef<HTMLElement>();
    render(
      <Text ref={ref} as="p">
        e
      </Text>,
    );
    expect(ref.current?.tagName).toBe("P");
  });
});

describe("Grid.Item ocupa N colunas", () => {
  it("span grava --sn-grid-span e marca o item", () => {
    render(
      <Grid>
        <Grid.Item span={3} data-testid="it">
          x
        </Grid.Item>
      </Grid>,
    );
    const el = screen.getByTestId("it");
    expect(el).toHaveClass("sn-grid__item");
    expect(el).toHaveAttribute("data-span");
    expect(el.style.getPropertyValue("--sn-grid-span")).toBe("3");
  });

  it("span 1 (padrão) não ocupa colunas extras", () => {
    render(
      <Grid>
        <Grid.Item data-testid="it">x</Grid.Item>
      </Grid>,
    );
    expect(screen.getByTestId("it")).not.toHaveAttribute("data-span");
  });

  it("span fora de 1..6 é limitado", () => {
    render(
      <Grid>
        <Grid.Item span={60} data-testid="big">
          x
        </Grid.Item>
      </Grid>,
    );
    expect(screen.getByTestId("big").style.getPropertyValue("--sn-grid-span")).toBe("6");
  });

  it("Grid entrega ref e repassa hidden", () => {
    const ref = createRef<HTMLElement>();
    render(
      <Grid ref={ref} data-testid="g" hidden>
        <span>x</span>
      </Grid>,
    );
    expect(ref.current).toBe(screen.getByTestId("g"));
    expect(screen.getByTestId("g")).toHaveAttribute("hidden");
  });
});

describe("Section, Container e PageHeader entregam ref e atributos", () => {
  it("Section", () => {
    const ref = createRef<HTMLElement>();
    render(
      <Section ref={ref} id="sec" data-testid="sec" title="Título">
        x
      </Section>,
    );
    expect(ref.current).toBe(screen.getByTestId("sec"));
    expect(screen.getByTestId("sec")).toHaveAttribute("id", "sec");
    expect(screen.getByRole("heading", { name: "Título" })).toBeInTheDocument();
  });

  it("Container", () => {
    const ref = createRef<HTMLElement>();
    render(
      <Container ref={ref} data-testid="c" role="region" aria-label="Conteúdo">
        x
      </Container>,
    );
    expect(ref.current).toBe(screen.getByTestId("c"));
    expect(screen.getByRole("region", { name: "Conteúdo" })).toBe(screen.getByTestId("c"));
  });

  it("PageHeader: ref, id e aria-label sobrescrevível (padrão é o título)", () => {
    const ref = createRef<HTMLElement>();
    const { rerender } = render(<PageHeader ref={ref} title="Biblioteca" id="ph" />);
    expect(ref.current?.id).toBe("ph");
    expect(screen.getByRole("region", { name: "Biblioteca" })).toBeInTheDocument();
    rerender(<PageHeader title="Biblioteca" aria-label="Cabeçalho da lista" />);
    expect(screen.getByRole("region", { name: "Cabeçalho da lista" })).toBeInTheDocument();
  });
});

describe("VisuallyHidden", () => {
  it("por padrão é um span com sn-visually-hidden", () => {
    render(<VisuallyHidden>só leitor</VisuallyHidden>);
    const el = screen.getByText("só leitor");
    expect(el.tagName).toBe("SPAN");
    expect(el).toHaveClass("sn-visually-hidden");
    expect(el).not.toHaveClass("sn-visually-hidden-focusable");
  });

  it("continua no texto acessível do botão", () => {
    render(
      <button type="button">
        <VisuallyHidden>Adicionar à lista</VisuallyHidden>
      </button>,
    );
    expect(screen.getByRole("button", { name: "Adicionar à lista" })).toBeInTheDocument();
  });

  it('focusable + as="a" vira link de pular que recebe foco', () => {
    const ref = createRef<HTMLElement>();
    render(
      <VisuallyHidden ref={ref} as="a" focusable href="#conteudo">
        Pular para o conteúdo
      </VisuallyHidden>,
    );
    const link = screen.getByRole("link", { name: "Pular para o conteúdo" });
    expect(link).toHaveAttribute("href", "#conteudo");
    expect(link).toHaveClass("sn-visually-hidden-focusable");
    expect(link).not.toHaveClass("sn-visually-hidden");
    expect(ref.current).toBe(link);
    link.focus();
    expect(document.activeElement).toBe(link);
  });

  it("repassa id e aria e usa a classe do focável só quando pedido", () => {
    render(
      <VisuallyHidden id="vh" aria-live="polite" className="extra">
        aviso
      </VisuallyHidden>,
    );
    const el = screen.getByText("aviso");
    expect(el).toHaveAttribute("id", "vh");
    expect(el).toHaveAttribute("aria-live", "polite");
    expect(el).toHaveClass("extra", "sn-visually-hidden");
  });
});

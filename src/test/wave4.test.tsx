import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  ApprovalCard,
  Citation,
  ContextMeter,
  CoverFlow,
  FlipCard,
  FunnelChart,
  JsonViewer,
  Loader,
  MessageQueue,
} from "..";

describe("Loader e FlipCard", () => {
  it("anuncia a espera", () => {
    render(<Loader label="Enviando" />);
    expect(screen.getByRole("status")).toHaveTextContent("Enviando");
  });

  it("vira o cartão e troca a face escondida", () => {
    render(<FlipCard front="frente" back="verso" />);
    const button = screen.getByRole("button", { name: "Virar cartão" });
    expect(screen.getByText("verso")).toHaveAttribute("aria-hidden", "true");
    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("frente")).toHaveAttribute("aria-hidden", "true");
  });
});

describe("CoverFlow", () => {
  it("anda pelas setas e não passa das pontas", () => {
    render(
      <CoverFlow
        label="Capas"
        items={[
          { id: "a", title: "A", content: "um" },
          { id: "b", title: "B", content: "dois" },
        ]}
      />,
    );
    expect(screen.getByRole("button", { name: "Anterior" })).toHaveAttribute("aria-disabled", "true");
    fireEvent.click(screen.getByRole("button", { name: "Próximo" }));
    expect(screen.getByText("B · 2 de 2")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Próximo" })).toHaveAttribute("aria-disabled", "true");
  });
});

describe("dados", () => {
  it("funil calcula a parte da etapa anterior", () => {
    render(
      <FunnelChart
        label="Funil"
        steps={[
          { label: "Visita", value: 200 },
          { label: "Compra", value: 50 },
        ]}
      />,
    );
    expect(screen.getByRole("list", { name: "Funil" })).toHaveTextContent("25% da etapa anterior");
  });

  it("json mostra folhas com tipo", () => {
    render(<JsonViewer label="Resposta" value={{ ok: true, nome: "x", nada: null }} />);
    expect(screen.getByRole("group", { name: "Resposta" })).toHaveTextContent('nome: "x"');
  });
});

describe("peças de assistente", () => {
  it("pede permissão e mostra a resposta", () => {
    const onDecide = vi.fn();
    const { rerender } = render(<ApprovalCard title="Rodar?" onDecide={onDecide} />);
    fireEvent.click(screen.getByRole("button", { name: "Negar" }));
    expect(onDecide).toHaveBeenCalledWith("deny");
    rerender(<ApprovalCard title="Rodar?" decision="deny" onDecide={onDecide} />);
    expect(screen.getByRole("status")).toHaveTextContent("Negado");
  });

  it("soma o contexto", () => {
    render(<ContextMeter limit={1000} parts={[{ label: "Conversa", tokens: 250 }]} />);
    expect(screen.getByText(/25%/)).toBeInTheDocument();
  });

  it("citação não aceita link que não é http", () => {
    render(<Citation index={1} title="Fonte" url="javascript:alert(1)" excerpt="trecho" />);
    fireEvent.click(screen.getByRole("button", { name: "Fonte 1: Fonte" }));
    expect(screen.getByText("trecho")).toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    fireEvent.keyDown(screen.getByRole("button"), { key: "Escape" });
    expect(screen.queryByText("trecho")).not.toBeInTheDocument();
  });

  it("remove da fila e some quando vazia", () => {
    const onRemove = vi.fn();
    const { rerender, container } = render(<MessageQueue items={[{ id: "1", text: "oi" }]} onRemove={onRemove} />);
    fireEvent.click(screen.getByRole("button", { name: "Remover oi" }));
    expect(onRemove).toHaveBeenCalledWith("1");
    rerender(<MessageQueue items={[]} onRemove={onRemove} />);
    expect(container.querySelector('[data-slot="message-queue"]')).toBeNull();
  });
});

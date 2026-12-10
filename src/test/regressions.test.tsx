import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Citation, Countdown, GanttChart, HoldButton, JsonViewer, Markdown, PromptInput, QrCode } from "..";
import { sankeyLayout } from "../components/SankeyChart/sankeyLayout";

describe("regressões da homologação", () => {
  it("parar a resposta não envia o rascunho", () => {
    const onSubmit = vi.fn();
    const onStop = vi.fn();
    render(
      <PromptInput label="Mensagem" value="rascunho" onChange={() => {}} onSubmit={onSubmit} onStop={onStop} busy />,
    );
    const stop = screen.getByRole("button", { name: "Parar resposta" });
    expect(fireEvent.click(stop)).toBe(false);
    expect(onStop).toHaveBeenCalled();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("no toque, o pointerleave antes do click não pede confirmação de novo", () => {
    render(<HoldButton onConfirm={() => {}}>Excluir</HoldButton>);
    const button = screen.getByRole("button");
    fireEvent.pointerDown(button, { button: 0 });
    fireEvent.pointerUp(button);
    fireEvent.pointerLeave(button, { buttons: 0 });
    fireEvent.click(button);
    expect(button).toHaveTextContent("Excluir");
  });

  it("dados vazios ou ruins não derrubam a tela", () => {
    const circular: Record<string, unknown> = { id: 1n, quando: new Date("2026-01-02T00:00:00Z") };
    circular.eu = circular;
    const onComplete = vi.fn();
    render(
      <>
        <GanttChart label="Plano" tasks={[]} />
        <GanttChart label="Ruim" tasks={[{ id: "1", title: "x", start: "", end: "ontem" }]} />
        <JsonViewer label="Dados" value={circular} />
        <Countdown label="Oferta" to="" onComplete={onComplete} />
        <QrCode label="Pagar" value={"x".repeat(500)} />
      </>,
    );
    expect(screen.getByRole("group", { name: "Dados" })).toHaveTextContent("[circular]");
    expect(screen.getByRole("group", { name: "Dados" })).toHaveTextContent("1n");
    expect(screen.getByRole("group", { name: "Dados" })).toHaveTextContent("2026-01-02");
    expect(onComplete).not.toHaveBeenCalled();
  });

  it("endereço pela metade não vira link nem erro", () => {
    render(<Citation index={1} title="Fonte" url="https://" />);
    fireEvent.click(screen.getByRole("button"));
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("sublinhado no meio da palavra continua sublinhado", () => {
    const { container } = render(<Markdown source="user_id e order_id, mas _isto_ é itálico" />);
    expect(container).toHaveTextContent("user_id e order_id");
    expect(container.querySelectorAll("em")).toHaveLength(1);
  });

  it("muitos nós numa coluna não geram tamanho negativo", () => {
    const links = Array.from({ length: 30 }, (_, i) => ({ from: "a", to: `s${i}`, value: 1 }));
    const { nodes, ribbons } = sankeyLayout(links, 240);
    expect(nodes.every((n) => n.height >= 0)).toBe(true);
    expect(ribbons.every((r) => r.size > 0)).toBe(true);
  });
});

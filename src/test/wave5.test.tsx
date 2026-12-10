import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ActionBar, Conversation, LiquidGlass, ProgressiveBlur, Surface, TaskPlan } from "..";

describe("vidro", () => {
  it("LiquidGlass fica no fosco fora do Chromium e repassa atributos", () => {
    render(
      <LiquidGlass aria-label="barra" role="group">
        conteúdo
      </LiquidGlass>,
    );
    const glass = screen.getByRole("group", { name: "barra" });
    expect(glass).toHaveTextContent("conteúdo");
    expect(glass).not.toHaveAttribute("data-refracts");
  });

  it("ProgressiveBlur é só decoração", () => {
    const { container } = render(<ProgressiveBlur side="top" />);
    expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
  });

  it("Surface especular segue o ponteiro e mantém o onPointerMove", () => {
    const onPointerMove = vi.fn();
    const { container } = render(<Surface specular onPointerMove={onPointerMove} />);
    const surface = container.firstChild as HTMLElement;
    fireEvent.pointerMove(surface, { clientX: 10, clientY: 20 });
    expect(onPointerMove).toHaveBeenCalled();
    expect(surface.style.getPropertyValue("--sn-mx")).not.toBe("");
  });
});

describe("ActionBar", () => {
  it("some sem seleção e limpa pelo botão", () => {
    const onClear = vi.fn();
    const { rerender } = render(
      <ActionBar count={0} onClear={onClear}>
        x
      </ActionBar>,
    );
    expect(screen.queryByRole("region")).not.toBeInTheDocument();
    rerender(
      <ActionBar count={2} onClear={onClear}>
        x
      </ActionBar>,
    );
    expect(screen.getByRole("region", { name: "2 selecionados" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Limpar" }));
    expect(onClear).toHaveBeenCalled();
  });
});

describe("assistente", () => {
  it("Conversation oferece voltar ao fim quando a pessoa sobe", () => {
    render(<Conversation label="Chat">oi</Conversation>);
    const log = screen.getByRole("log", { name: "Chat" });
    Object.defineProperties(log, { scrollHeight: { value: 900 }, clientHeight: { value: 300 } });
    log.scrollTop = 0;
    fireEvent.scroll(log);
    fireEvent.click(screen.getByRole("button", { name: /Ir para o fim/ }));
    expect(log.scrollTop).toBe(900);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("TaskPlan conta o que terminou e diz o estado em texto", () => {
    render(
      <TaskPlan
        title="Plano"
        tasks={[
          { id: "a", title: "Um", status: "done" },
          { id: "b", title: "Dois", status: "error" },
        ]}
      />,
    );
    expect(screen.getByText("1 de 2")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")[1]).toHaveTextContent("Dois: falhou");
  });
});

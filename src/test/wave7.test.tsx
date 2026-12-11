import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { BottomNav, EmojiPicker, EventCalendar, SlideButton, Terminal } from "..";

describe("peças do catálogo completo", () => {
  it("o terminal copia só os comandos", () => {
    render(
      <Terminal
        label="Passos"
        copyable
        lines={[{ kind: "command", text: "a" }, { text: "saida" }, { kind: "command", text: "b" }]}
      />,
    );
    expect(screen.getByText("a && b")).toBeInTheDocument();
  });

  it("o deslizar só confirma no fim", () => {
    const onConfirm = vi.fn();
    render(<SlideButton label="Pagar" onConfirm={onConfirm} />);
    const slider = screen.getByRole("slider", { name: "Pagar" });
    fireEvent.change(slider, { target: { value: "40" } });
    fireEvent.pointerUp(slider);
    expect(onConfirm).not.toHaveBeenCalled();
    fireEvent.change(slider, { target: { value: "100" } });
    fireEvent.keyUp(slider, { key: "End" });
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it("a busca de emoji ignora acento", () => {
    const onSelect = vi.fn();
    render(<EmojiPicker label="Reagir" onSelect={onSelect} />);
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "oculos" } });
    fireEvent.click(screen.getByRole("button", { name: "óculos escuros" }));
    expect(onSelect).toHaveBeenCalledWith("😎");
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "zzz" } });
    expect(screen.getByRole("status")).toHaveTextContent("Nada encontrado");
  });

  it("o calendário lista o dia escolhido e troca de mês", () => {
    render(<EventCalendar defaultMonth="2026-12" events={[{ id: "1", date: "2026-12-10", title: "Inventário" }]} />);
    fireEvent.click(screen.getByRole("button", { name: /10 de dezembro, 1 compromisso/ }));
    expect(screen.getByText("Inventário")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Próximo" }));
    expect(screen.getByRole("region", { name: /janeiro de 2027/ })).toBeInTheDocument();
  });

  it("a navegação de rodapé marca a página atual", () => {
    const onChange = vi.fn();
    render(
      <BottomNav
        label="Principal"
        value="a"
        onChange={onChange}
        items={[
          { id: "a", label: "Início", icon: "x" },
          { id: "b", label: "Pedidos", icon: "y", badge: 2 },
        ]}
      />,
    );
    expect(screen.getByRole("button", { name: "Início" })).toHaveAttribute("aria-current", "page");
    fireEvent.click(screen.getByRole("button", { name: /Pedidos/ }));
    expect(onChange).toHaveBeenCalledWith("b");
  });
});

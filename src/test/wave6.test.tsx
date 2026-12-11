import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ActionMenu, ShimmerText, SplitButton, SplitFlap, StreakCard } from "..";

describe("botões e menus", () => {
  it("SplitButton faz a ação principal e oferece as outras", () => {
    const onClick = vi.fn();
    const other = vi.fn();
    render(
      <SplitButton onClick={onClick} actions={[{ id: "a", label: "Rascunho", onSelect: other }]}>
        Salvar
      </SplitButton>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Salvar" }));
    expect(onClick).toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Mais opções" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Rascunho" }));
    expect(other).toHaveBeenCalled();
  });

  it("ActionMenu abre e escolhe", () => {
    const onSelect = vi.fn();
    render(<ActionMenu label="Criar" items={[{ id: "p", label: "Pedido", onSelect }]} />);
    const button = screen.getByRole("button", { name: "Criar" });
    expect(button).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(button);
    fireEvent.click(screen.getByRole("menuitem", { name: "Pedido" }));
    expect(onSelect).toHaveBeenCalled();
  });
});

describe("texto e cartão", () => {
  it("o leitor de tela recebe o texto inteiro do placar", () => {
    const { container } = render(
      <>
        <SplitFlap value="oi" length={4} />
        <ShimmerText>Trabalhando</ShimmerText>
      </>,
    );
    expect(screen.getByText("oi")).toHaveClass("sn-visually-hidden");
    expect(container.querySelectorAll(".sn-flap__cell")).toHaveLength(4);
    expect(screen.getByText("Trabalhando")).toBeInTheDocument();
  });

  it("StreakCard diz o estado de cada dia", () => {
    render(
      <StreakCard
        title="Meta"
        streak={1}
        days={[
          { label: "seg", done: true },
          { label: "ter", done: false },
        ]}
      />,
    );
    expect(screen.getByText("1 dia seguido")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")[1]).toHaveTextContent("ter: pendente");
  });
});

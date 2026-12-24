import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ArtifactCard } from "..";

describe("ArtifactCard", () => {
  it("mostra título, subtítulo, tipo, rótulo e versão", () => {
    const { container } = render(
      <ArtifactCard
        title="Relatório de vendas"
        kind="html"
        kindLabel="Página HTML"
        version={2}
        subtitle="Atualizado há pouco"
        icon={<span data-testid="icone" />}
      />,
    );
    const card = screen.getByRole("button", { name: /Relatório de vendas/ });
    expect(card).toHaveAttribute("data-slot", "artifact-card");
    expect(card).toHaveAttribute("type", "button");
    expect(card).toHaveTextContent("Atualizado há pouco");
    expect(card).toHaveTextContent("Página HTML");
    expect(card).toHaveTextContent("v2");
    expect(screen.getByTestId("icone")).toBeInTheDocument();
    expect(container.querySelector(".sn-artifact-card__title")).toHaveAttribute("title", "Relatório de vendas");
  });

  it("usa o kind como rótulo quando kindLabel não é passado", () => {
    render(<ArtifactCard title="Fluxo" kind="mermaid" version="1.2" />);
    const card = screen.getByRole("button", { name: /Fluxo/ });
    expect(card).toHaveTextContent("mermaid");
    expect(card).toHaveTextContent("v1.2");
  });

  it("abre com clique, Enter e Espaço", async () => {
    const onOpen = vi.fn();
    const user = userEvent.setup();
    render(<ArtifactCard title="Abrir" kind="code" onOpen={onOpen} />);
    const card = screen.getByRole("button", { name: /Abrir/ });
    fireEvent.click(card);
    expect(onOpen).toHaveBeenCalledTimes(1);
    await user.tab();
    await user.keyboard("{Enter}");
    expect(onOpen).toHaveBeenCalledTimes(2);
    await user.keyboard(" ");
    expect(onOpen).toHaveBeenCalledTimes(3);
  });

  it("marca o estado ativo com aria-pressed e aria-current", () => {
    const { rerender } = render(<ArtifactCard title="Ativo" kind="svg" active onOpen={() => {}} />);
    const active = screen.getByRole("button", { name: /Ativo/ });
    expect(active).toHaveAttribute("aria-pressed", "true");
    expect(active).toHaveAttribute("aria-current", "true");
    expect(active).toHaveClass("sn-artifact-card--active");

    rerender(<ArtifactCard title="Ativo" kind="svg" active={false} onOpen={() => {}} />);
    const inactive = screen.getByRole("button", { name: /Ativo/ });
    expect(inactive).toHaveAttribute("aria-pressed", "false");
    expect(inactive).not.toHaveAttribute("aria-current");
    expect(inactive).not.toHaveClass("sn-artifact-card--active");
  });

  it("repassa className, atributos e não abre quando desabilitado", () => {
    const onOpen = vi.fn();
    const { container } = render(
      <ArtifactCard title="Bloqueado" kind="json" className="extra" data-x="1" disabled onOpen={onOpen} />,
    );
    const card = screen.getByRole("button", { name: /Bloqueado/ });
    expect(card).toHaveClass("extra");
    expect(card).toHaveAttribute("data-x", "1");
    expect(card).toBeDisabled();
    expect(container.querySelector(".extra")).toBe(card);
    fireEvent.click(card);
    expect(onOpen).not.toHaveBeenCalled();
  });
});

import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { PosterCard } from "../index";

describe("PosterCard repassa atributos sem ações", () => {
  it("aplica id, data-testid, aria-* e style no link", () => {
    render(
      <PosterCard
        title="Duas Luas"
        href="/duas-luas"
        id="card-1"
        data-testid="card"
        aria-describedby="dica"
        style={{ marginBlockStart: 4 }}
      />,
    );
    const link = screen.getByTestId("card");
    expect(link.tagName).toBe("A");
    expect(link.id).toBe("card-1");
    expect(link).toHaveAttribute("aria-describedby", "dica");
    expect(link.style.marginBlockStart).toBe("4px");
  });

  it("aplica os atributos no botão quando há onOpen", () => {
    const onOpen = vi.fn();
    render(<PosterCard title="Duas Luas" onOpen={onOpen} data-testid="card" aria-haspopup="dialog" />);
    const button = screen.getByTestId("card");
    expect(button.tagName).toBe("BUTTON");
    expect(button).toHaveAttribute("aria-haspopup", "dialog");
    fireEvent.click(button);
    expect(onOpen).toHaveBeenCalledTimes(1);
  });

  it("aplica os atributos no div sem href nem onOpen", () => {
    render(<PosterCard title="Duas Luas" data-testid="card" />);
    expect(screen.getByTestId("card").tagName).toBe("DIV");
  });

  it("com ações, os atributos ficam no invólucro", () => {
    render(
      <PosterCard title="Duas Luas" href="/x" data-testid="card" actions={<button type="button">Remover</button>} />,
    );
    expect(screen.getByTestId("card").getAttribute("data-slot")).toBe("poster-card-frame");
  });
});

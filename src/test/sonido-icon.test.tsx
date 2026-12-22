import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SonidoIcon, sonidoIconNames } from "../index";

describe("SonidoIcon", () => {
  it("é decorativo sem label e vira imagem nomeada com label", () => {
    const { container, rerender } = render(<SonidoIcon name="bell" />);
    expect(container.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    expect(screen.queryByRole("img")).toBeNull();
    rerender(<SonidoIcon name="bell" label="Notificações" />);
    expect(screen.getByRole("img", { name: "Notificações" })).not.toHaveAttribute("aria-hidden");
  });

  it("repassa atributos para o svg e herda a cor do texto", () => {
    const { container } = render(<SonidoIcon name="check" size="1em" data-testid="x" className="meu" />);
    const svg = container.querySelector("svg") as SVGElement;
    expect(svg).toHaveAttribute("data-testid", "x");
    expect(svg).toHaveAttribute("width", "1em");
    expect(svg).toHaveAttribute("stroke", "currentColor");
    expect(svg).toHaveClass("sn-sonido-icon", "meu");
  });

  it("todo nome desenha um traço", () => {
    expect(sonidoIconNames.length).toBeGreaterThanOrEqual(40);
    for (const name of sonidoIconNames) {
      const { container, unmount } = render(<SonidoIcon name={name} />);
      expect(container.querySelector("path")?.getAttribute("d")?.length, name).toBeGreaterThan(3);
      unmount();
    }
  });

  it("todo comando de linha tem o par de coordenadas (o relógio saía sem os ponteiros)", () => {
    for (const name of sonidoIconNames) {
      const { container, unmount } = render(<SonidoIcon name={name} />);
      const d = container.querySelector("path")?.getAttribute("d") ?? "";
      for (const [segment, args] of d.matchAll(/[MmLl]([^A-Za-z]*)/g)) {
        const numbers = args.match(/-?\d*\.?\d+/g) ?? [];
        expect(numbers.length > 0 && numbers.length % 2 === 0, `${name}: ${segment}`).toBe(true);
      }
      unmount();
    }
  });
});

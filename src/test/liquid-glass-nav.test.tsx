import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AppHeader, FloatingHeader, portalTransition } from "../index";

describe("pílula deslizante da navegação", () => {
  it("mantém o link atual com aria-current no FloatingHeader e no AppHeader", () => {
    const links = [
      { label: "Início", href: "#a", current: true },
      { label: "Blocos", href: "#b" },
    ];
    render(<FloatingHeader brand="Sonido" links={links} />);
    render(<AppHeader brand="Sonido" links={links} />);
    for (const a of screen.getAllByRole("link", { name: "Início" })) expect(a).toHaveAttribute("aria-current", "page");
  });
});

describe("portalTransition", () => {
  it("sem View Transitions só executa a troca", async () => {
    const update = vi.fn();
    await portalTransition(update, { origin: { x: 10, y: 20 } });
    expect(update).toHaveBeenCalledTimes(1);
    expect(document.documentElement.dataset.snVt).toBeUndefined();
  });

  it("com suporte, marca o sentido e a origem e limpa ao terminar", async () => {
    let seen: string | undefined;
    Object.assign(document, {
      startViewTransition: (cb: () => void) => {
        seen = document.documentElement.dataset.snVt;
        cb();
        return { ready: Promise.resolve(), finished: Promise.resolve() };
      },
    });
    const update = vi.fn();
    await portalTransition(update, { origin: { x: 5, y: 6 }, direction: "back" });
    expect(seen).toBe("back");
    expect(document.documentElement.style.getPropertyValue("--sn-vt-x")).toBe("5px");
    expect(document.documentElement.dataset.snVt).toBeUndefined();
    Reflect.deleteProperty(document, "startViewTransition");
  });
});

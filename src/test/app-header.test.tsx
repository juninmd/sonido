import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AppHeader, type AppHeaderProps, Dock, type DockItem } from "..";

const base = (over: Partial<AppHeaderProps> = {}): AppHeaderProps => ({
  brand: <span>nerd-watch</span>,
  ...over,
});

describe("AppHeader", () => {
  it("a marca é um link e o ícone de marca vem junto com o nome", () => {
    const { container } = render(<AppHeader {...base({ brandHref: "#/", brandIcon: <svg data-testid="ic" /> })} />);
    const brand = screen.getByRole("link", { name: "nerd-watch" });
    expect(brand).toHaveAttribute("href", "#/");
    expect(within(brand).getByTestId("ic")).toBeInTheDocument();
    expect(container.querySelector(".sn-appheader--has-icon")).not.toBeNull();
  });

  it("links com `current` marcam aria-current e formam a navegação principal", () => {
    render(
      <AppHeader
        {...base({
          links: [
            { label: "Início", href: "#/", current: true },
            { label: "Séries", href: "#/series" },
          ],
        })}
      />,
    );
    const nav = screen.getByRole("navigation", { name: "Principal" });
    expect(within(nav).getByRole("link", { name: "Início" })).toHaveAttribute("aria-current", "page");
    expect(within(nav).getByRole("link", { name: "Séries" })).not.toHaveAttribute("aria-current");
  });

  it("sem links não há navegação", () => {
    render(<AppHeader {...base()} />);
    expect(screen.queryByRole("navigation")).toBeNull();
  });

  it("o botão de menu chama onMenu e reflete aria-expanded", () => {
    const onMenu = vi.fn();
    const { rerender } = render(<AppHeader {...base({ onMenu, menuOpen: false })} />);
    const btn = screen.getByRole("button", { name: "Menu" });
    expect(btn).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(btn);
    expect(onMenu).toHaveBeenCalledOnce();
    rerender(<AppHeader {...base({ onMenu, menuOpen: true })} />);
    expect(screen.getByRole("button", { name: "Menu" })).toHaveAttribute("aria-expanded", "true");
  });

  it("sem onMenu não há botão de menu", () => {
    render(<AppHeader {...base()} />);
    expect(screen.queryByRole("button", { name: "Menu" })).toBeNull();
  });

  it("com busca compacta, as duas versões existem e a classe de estreito é marcada", () => {
    const { container } = render(
      <AppHeader
        {...base({
          search: <button type="button">Buscar títulos</button>,
          searchCompact: (
            <button type="button" aria-label="Buscar">
              lupa
            </button>
          ),
          actions: <button type="button">Link</button>,
        })}
      />,
    );
    expect(container.querySelector(".sn-appheader--has-compact")).not.toBeNull();
    expect(container.querySelector(".sn-appheader__search")).toHaveTextContent("Buscar títulos");
    expect(container.querySelector(".sn-appheader__search-compact")).toHaveTextContent("lupa");
    expect(screen.getByRole("button", { name: "Link" })).toBeInTheDocument();
  });

  it("o cabeçalho não tem botão sem type", () => {
    render(
      <AppHeader
        {...base({ onMenu: vi.fn(), actions: <button type="button">Link</button>, links: [{ label: "A", href: "#" }] })}
      />,
    );
    for (const b of screen.getAllByRole("button")) expect(b).toHaveAttribute("type", "button");
  });
});

type Key = "home" | "lib" | "fav";

describe("Dock", () => {
  const items: DockItem<Key>[] = [
    { key: "home", label: "Início", icon: <i /> },
    { key: "lib", label: "Biblioteca", icon: <i /> },
    { key: "fav", label: "Favoritos", icon: <i />, count: 120 },
  ];

  it("marca o item atual e chama onChange com a chave clicada", () => {
    const onChange = vi.fn();
    render(<Dock items={items} value="home" onChange={onChange} />);
    expect(screen.getByRole("button", { name: "Início" })).toHaveAttribute("aria-current", "page");
    fireEvent.click(screen.getByRole("button", { name: /Biblioteca/ }));
    expect(onChange).toHaveBeenCalledWith("lib");
  });

  it("contador acima de 99 mostra 99+ no nome acessível", () => {
    render(<Dock items={items} value="home" onChange={vi.fn()} />);
    expect(screen.getByRole("button", { name: "Favoritos, 120" })).toBeInTheDocument();
    expect(screen.getByText("99+")).toBeInTheDocument();
  });

  it("teclas 1 a 9 trocam de item, fora de campos de texto", () => {
    const onChange = vi.fn();
    render(
      <>
        <input aria-label="busca" />
        <Dock items={items} value="home" onChange={onChange} />
      </>,
    );
    fireEvent.keyDown(document.body, { key: "3" });
    expect(onChange).toHaveBeenLastCalledWith("fav");
    fireEvent.keyDown(screen.getByLabelText("busca"), { key: "2" });
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it("position fixed ancora no rodapé; inline fica no fluxo", () => {
    const { container, rerender } = render(<Dock items={items} value="home" onChange={vi.fn()} />);
    expect(container.querySelector(".sn-dock-wrap")).toHaveClass("sn-dock-wrap--fixed");
    rerender(<Dock items={items} value="home" onChange={vi.fn()} position="inline" />);
    expect(container.querySelector(".sn-dock-wrap")).toHaveClass("sn-dock-wrap--inline");
  });
});

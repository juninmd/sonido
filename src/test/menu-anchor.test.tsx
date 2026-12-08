import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ContextMenu } from "../components/ContextMenu";
import { DropdownMenu } from "../components/DropdownMenu";

function enableAnchor() {
  vi.stubGlobal("CSS", { supports: () => true });
  const show = vi.fn();
  Object.defineProperty(HTMLElement.prototype, "showPopover", { configurable: true, value: show });
  const matches = Element.prototype.matches;
  vi.spyOn(Element.prototype, "matches").mockImplementation(function (this: Element, sel: string) {
    return sel === ":popover-open" ? false : matches.call(this, sel);
  });
  return show;
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  delete (HTMLElement.prototype as unknown as Record<string, unknown>).showPopover;
});

describe("menus com anchor positioning", () => {
  it("DropdownMenu vira popover manual ancorado no gatilho, sem posição em JS, e Esc devolve o foco", () => {
    const show = enableAnchor();
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger>Ações</DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item>Editar</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );
    const trigger = screen.getByRole("button", { name: "Ações" });
    fireEvent.click(trigger);
    const menu = document.querySelector<HTMLElement>("[data-menu-layer]") as HTMLElement;
    expect(menu).toHaveAttribute("popover", "manual");
    expect(menu).toHaveAttribute("data-anchor");
    expect(menu.style.top).toBe("");
    expect(menu.style.getPropertyValue("position-anchor")).toBe(trigger.style.getPropertyValue("anchor-name"));
    expect(show).toHaveBeenCalledTimes(1);
    fireEvent.keyDown(menu, { key: "Escape" });
    expect(document.querySelector("[data-menu-layer]")).toBeNull();
    expect(trigger.style.getPropertyValue("anchor-name")).toBe("");
  });

  it("ContextMenu (ponto, sem elemento âncora) continua posicionado por JS", () => {
    enableAnchor();
    render(
      <ContextMenu>
        <ContextMenu.Trigger>área</ContextMenu.Trigger>
        <ContextMenu.Content>
          <ContextMenu.Item>Copiar</ContextMenu.Item>
        </ContextMenu.Content>
      </ContextMenu>,
    );
    fireEvent.contextMenu(screen.getByText("área"), { clientX: 40, clientY: 50 });
    const menu = document.querySelector<HTMLElement>("[data-menu-layer]") as HTMLElement;
    expect(menu).not.toHaveAttribute("popover");
    expect(menu.style.left).toBe("40px");
  });
});

describe("HoverCard com anchor positioning", () => {
  it("vira popover ancorado no gatilho quando há suporte", async () => {
    const { HoverCard } = await import("../components/HoverCard");
    const show = enableAnchor();
    render(
      <HoverCard defaultOpen>
        <HoverCard.Trigger>
          <a href="/u">@ana</a>
        </HoverCard.Trigger>
        <HoverCard.Content>Perfil</HoverCard.Content>
      </HoverCard>,
    );
    const card = document.querySelector<HTMLElement>('[data-slot="hover-card-content"]') as HTMLElement;
    expect(card).toHaveAttribute("popover", "manual");
    expect(card.style.top).toBe("");
    expect(card.style.getPropertyValue("position-anchor")).toMatch(/^--sn-a-/);
    expect(show).toHaveBeenCalledTimes(1);
  });
});

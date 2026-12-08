import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Button, Popover, Tooltip } from "..";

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
  // biome-ignore lint/performance/noDelete: restaura o protótipo do jsdom entre testes
  delete (HTMLElement.prototype as unknown as Record<string, unknown>).showPopover;
});

describe("anchor positioning + Popover API", () => {
  it("Popover usa popover manual ancorado e não mede em JS", () => {
    const show = enableAnchor();
    render(
      <Popover
        label="Compartilhar"
        placement="top-end"
        trigger={(p) => (
          <Button {...p} onClick={p.onClick}>
            Abrir
          </Button>
        )}
      >
        conteúdo
      </Popover>,
    );
    const trigger = screen.getByRole("button", { name: "Abrir" });
    fireEvent.click(trigger);
    const layer = document.querySelector<HTMLElement>('[data-slot="popover"]') as HTMLElement;
    expect(layer).toHaveAttribute("aria-label", "Compartilhar");
    expect(layer).toHaveAttribute("popover", "manual");
    expect(layer).toHaveAttribute("data-placement", "top-end");
    expect(layer.style.getPropertyValue("position-anchor")).toMatch(/^--sn-a-/);
    expect(trigger.style.getPropertyValue("anchor-name")).toBe(layer.style.getPropertyValue("position-anchor"));
    expect(layer.style.top).toBe("");
    expect(show).toHaveBeenCalledTimes(1);
    fireEvent.keyDown(layer, { key: "Escape" });
    expect(screen.queryByRole("dialog", { hidden: true })).toBeNull();
  });

  it("sem suporte, Popover mantém o posicionamento por JS (fallback)", () => {
    render(
      <Popover label="Menu" trigger={(p) => <Button {...p}>Abrir</Button>}>
        x
      </Popover>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Abrir" }));
    const layer = screen.getByRole("dialog", { name: "Menu" });
    expect(layer).not.toHaveAttribute("popover");
    expect(layer.style.top).not.toBe("");
  });

  it("Tooltip expõe o nome da âncora para o CSS e continua ligado por aria-describedby", () => {
    render(
      <Tooltip content="Dica">
        <Button>Alvo</Button>
      </Tooltip>,
    );
    const root = document.querySelector<HTMLElement>(".sn-tooltip") as HTMLElement;
    expect(root.style.getPropertyValue("--sn-tt-anchor")).toMatch(/^--sn-a-/);
    expect(screen.getByRole("button", { name: "Alvo" }).getAttribute("aria-describedby")).toBe(
      screen.getByRole("tooltip").id,
    );
  });
});

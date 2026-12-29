import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Menu } from "../components/Menu";
import { shiftInto } from "../utils/useKeepInView";

const rect = (left: number, width: number) => ({ left, right: left + width, width, top: 0, bottom: 44, height: 44 });

/** jsdom não calcula layout: gatilho em `left` com 40px e lista de 220px alinhada pelo fim, numa tela de 320px. */
function fakeLayout(left: number, stage?: [number, number]) {
  vi.spyOn(document.documentElement, "clientWidth", "get").mockReturnValue(320);
  vi.spyOn(HTMLElement.prototype, "offsetParent", "get").mockImplementation(function (this: HTMLElement) {
    return this.parentElement;
  });
  vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(220);
  vi.spyOn(HTMLElement.prototype, "offsetLeft", "get").mockReturnValue(40 - 220);
  vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function (this: Element) {
    return (stage && this.id === "stage" ? rect(...stage) : rect(left, 40)) as DOMRect;
  });
}

const items = [{ key: "a", label: "Editar", onSelect: () => {} }];
const openMenu = () => {
  fireEvent.click(screen.getByRole("button", { name: "Ações" }));
  return screen.getByRole("menu").style.translate;
};

afterEach(() => vi.restoreAllMocks());

describe("menu dentro da tela", () => {
  it("empurra a lista que sairia pela esquerda, para nenhum item ficar inalcançável", () => {
    fakeLayout(16);
    render(<Menu trigger="Ações" align="end" items={items} />);
    // Abriria de -164 a 56; com 8px de folga precisa andar 172.
    expect(openMenu()).toBe("172px");
  });

  it("não mexe quando já cabe", () => {
    fakeLayout(270);
    render(<Menu trigger="Ações" align="end" items={items} />);
    expect(openMenu()).toBe("");
  });

  it("respeita o ancestral que corta, como o palco do vídeo", () => {
    fakeLayout(16, [30, 260]);
    render(
      <div id="stage" style={{ overflowX: "hidden" }}>
        <Menu trigger="Ações" align="end" items={items} />
      </div>,
    );
    expect(openMenu()).toBe("194px");
  });

  it("sem espaço para a camada inteira, mostra o começo", () => {
    expect(shiftInto(100, 400, 8, 312)).toBe(-92);
    expect(shiftInto(200, 220, 8, 312)).toBe(-108);
  });
});

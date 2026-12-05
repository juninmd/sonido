import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { Carousel } from "../index";

// jsdom não faz layout: controlamos a largura do trilho e do conteúdo.
let scrollW = 600;
const clientW = 300;

const originals = {
  scrollWidth: Object.getOwnPropertyDescriptor(HTMLElement.prototype, "scrollWidth"),
  clientWidth: Object.getOwnPropertyDescriptor(HTMLElement.prototype, "clientWidth"),
};

describe("Carousel: estado das setas acompanha o conteúdo", () => {
  beforeEach(() => {
    Object.defineProperty(HTMLElement.prototype, "scrollWidth", { configurable: true, get: () => scrollW });
    Object.defineProperty(HTMLElement.prototype, "clientWidth", { configurable: true, get: () => clientW });
  });
  afterEach(() => {
    scrollW = 600;
    for (const [key, desc] of Object.entries(originals)) {
      if (desc) Object.defineProperty(HTMLElement.prototype, key, desc);
      else delete (HTMLElement.prototype as unknown as Record<string, unknown>)[key];
    }
  });

  it("recalcula as setas quando o trilho aparece depois (fill -> itens)", () => {
    scrollW = 300; // os itens cabem no trilho: "próximo" deve ficar desabilitado
    const { rerender } = render(
      <Carousel title="Faixa" fill>
        <p>Carregando</p>
      </Carousel>,
    );
    expect(screen.queryByRole("button", { name: "Próximo" })).toBeNull();

    rerender(
      <Carousel title="Faixa">
        <div>a</div>
        <div>b</div>
      </Carousel>,
    );
    expect(screen.getByRole("button", { name: "Próximo" })).toBeDisabled();
  });

  it("recalcula as setas quando os itens mudam sem o trilho ser remontado", () => {
    scrollW = 600; // conteúdo maior que o trilho
    const { rerender } = render(
      <Carousel title="Faixa">
        <div>a</div>
        <div>b</div>
        <div>c</div>
      </Carousel>,
    );
    expect(screen.getByRole("button", { name: "Próximo" })).toBeEnabled();

    scrollW = 300; // poucos itens: não há mais o que rolar
    rerender(
      <Carousel title="Faixa">
        <div>a</div>
      </Carousel>,
    );
    expect(screen.getByRole("button", { name: "Próximo" })).toBeDisabled();
  });
});

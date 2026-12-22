import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FilterMenu, Lightbox, Menubar, NavigationMenu, Rating, Resizable, TagInput, WeekStrip } from "..";

// O jsdom não herda `direction` do `dir` de um ancestral: aqui todo elemento responde "rtl".
const real = window.getComputedStyle.bind(window);
beforeEach(() => {
  Element.prototype.setPointerCapture = vi.fn();
  Element.prototype.releasePointerCapture = vi.fn();
  vi.spyOn(window, "getComputedStyle").mockImplementation((el) =>
    Object.defineProperty(real(el), "direction", { value: "rtl", configurable: true }),
  );
});
afterEach(() => vi.restoreAllMocks());

const press = (el: Element, key: string) => fireEvent.keyDown(el, { key });

describe("em RTL a seta segue o que está na tela", () => {
  it("Resizable: a seta esquerda e o arraste para a esquerda aumentam o primeiro painel", () => {
    const { container } = render(
      <Resizable>
        <Resizable.Panel defaultSize={50}>A</Resizable.Panel>
        <Resizable.Handle />
        <Resizable.Panel defaultSize={50}>B</Resizable.Panel>
      </Resizable>,
    );
    const handle = screen.getByRole("separator");
    press(handle, "ArrowLeft");
    expect(handle).toHaveAttribute("aria-valuenow", "55");

    const group = container.firstElementChild as HTMLElement;
    group.getBoundingClientRect = () => ({ width: 1000, height: 100 }) as DOMRect;
    fireEvent.pointerDown(handle, { button: 0, clientX: 500 });
    fireEvent.pointerMove(handle, { clientX: 400 });
    expect(handle).toHaveAttribute("aria-valuenow", "65");
  });

  it("Menubar e NavigationMenu: a seta esquerda vai para o próximo item", () => {
    render(
      <>
        <Menubar>
          {["Arquivo", "Editar", "Ver"].map((n) => (
            <Menubar.Menu key={n} value={n}>
              <Menubar.Trigger>{n}</Menubar.Trigger>
            </Menubar.Menu>
          ))}
        </Menubar>
        <NavigationMenu>
          <NavigationMenu.List>
            {["Produtos", "Preços", "Ajuda"].map((n) => (
              <NavigationMenu.Item key={n} value={n}>
                <NavigationMenu.Trigger>{n}</NavigationMenu.Trigger>
              </NavigationMenu.Item>
            ))}
          </NavigationMenu.List>
        </NavigationMenu>
      </>,
    );
    screen.getByText("Arquivo").focus();
    press(screen.getByText("Arquivo"), "ArrowLeft");
    expect(screen.getByText("Editar")).toHaveFocus();
    screen.getByText("Produtos").focus();
    press(screen.getByText("Produtos"), "ArrowLeft");
    expect(screen.getByText("Preços")).toHaveFocus();
  });

  it("FilterMenu: a seta esquerda abre o grupo fechado", () => {
    render(<FilterMenu groups={[{ id: "g", label: "Cor", options: [{ id: "a", label: "Azul" }] }]} defaultOpen={[]} />);
    press(screen.getByRole("button", { name: "Cor" }), "ArrowLeft");
    expect(screen.getByRole("checkbox", { name: "Azul" })).toBeInTheDocument();
  });

  it("Rating, WeekStrip, TagInput e Lightbox", () => {
    const onChange = vi.fn();
    render(<Rating label="Nota" value={3} onChange={onChange} />);
    press(screen.getAllByRole("radio")[2] as HTMLElement, "ArrowLeft");
    expect(onChange).toHaveBeenCalledWith(4);

    const { container } = render(
      <WeekStrip label="Semana" start="2026-01-05" today="2026-01-05" value={null} onChange={() => {}} />,
    );
    const days = container.querySelectorAll("button");
    days[0]?.focus();
    press(days[0] as HTMLElement, "ArrowLeft");
    expect(days[1]).toHaveFocus();

    render(<TagInput label="Tags" defaultValue={["um", "dois"]} />);
    press(screen.getByLabelText("Tags"), "ArrowRight");
    expect(document.activeElement).toHaveAccessibleName(/dois/);

    render(
      <Lightbox label="Fotos" images={[{ url: "a.png" }, { url: "b.png" }, { url: "c.png" }]} onClose={() => {}} />,
    );
    press(window as unknown as Element, "ArrowLeft");
    expect(screen.getByText("2 / 3")).toBeInTheDocument();
  });
});

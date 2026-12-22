import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ToastProvider, useToast } from "../index";

// jsdom não tem showModal nem casa `:modal`: aqui todo <dialog open> conta como modal.
const matches = Element.prototype.matches;
vi.spyOn(Element.prototype, "matches").mockImplementation(function (this: Element, selector: string) {
  return selector === ":modal" ? this.hasAttribute("open") : matches.call(this, selector);
});

const flush = () => act(async () => {});
const toast = () => document.querySelector(".sn-toast") as HTMLElement;

function Fire() {
  const show = useToast();
  return (
    <button type="button" onClick={() => show({ title: "Salvo", duration: 0 })}>
      Disparar
    </button>
  );
}
const fire = () => fireEvent.click(screen.getByText("Disparar"));

function openDialog(id: string) {
  const d = document.createElement("dialog");
  d.id = id;
  d.innerHTML = "<button>ok</button>";
  d.setAttribute("open", "");
  document.body.append(d);
  d.querySelector("button")?.focus();
  return d;
}
afterEach(() => {
  for (const d of document.querySelectorAll("dialog")) d.remove();
});

describe("Toast com diálogo modal aberto", () => {
  it("aparece dentro do diálogo e continua funcionando", async () => {
    render(
      <ToastProvider>
        <Fire />
      </ToastProvider>,
    );
    const d = openDialog("a");
    fire();
    expect(d.contains(toast())).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Fechar" }));
    expect(toast()).toBeNull();
  });

  it("toast já visível entra no diálogo que abre e volta quando ele fecha, sem recriar o elemento", async () => {
    render(
      <ToastProvider>
        <Fire />
      </ToastProvider>,
    );
    fire();
    const el = toast();
    const d = openDialog("a");
    await flush();
    expect(d.contains(el)).toBe(true);
    d.removeAttribute("open");
    await flush();
    expect(d.contains(el)).toBe(false);
    expect(toast()).toBe(el);
  });

  it("com diálogos empilhados vai para o de cima", () => {
    render(
      <ToastProvider>
        <Fire />
      </ToastProvider>,
    );
    const outer = openDialog("fora");
    const inner = openDialog("dentro");
    // O de cima nem sempre é o último no HTML: vale onde o foco está preso.
    document.body.prepend(inner);
    inner.querySelector("button")?.focus();
    fire();
    expect(inner.contains(toast())).toBe(true);
    expect(outer.contains(toast())).toBe(false);
  });

  it("diálogo removido da tela não leva o toast junto, e desmontar não deixa sobra", async () => {
    const { unmount } = render(
      <ToastProvider>
        <Fire />
      </ToastProvider>,
    );
    const d = openDialog("a");
    fire();
    d.remove();
    await flush();
    expect(toast().isConnected).toBe(true);
    openDialog("b");
    await flush();
    unmount();
    expect(document.querySelector(".sn-toasts")).toBeNull();
  });
});

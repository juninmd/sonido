import { createEvent, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { type HotkeyOptions, parseShortcut, resolveShortcutPlatform, Shortcut, useHotkey } from "..";

const platformDescriptor = Object.getOwnPropertyDescriptor(window.navigator, "platform");

const setPlatform = (value: string) => {
  Object.defineProperty(window.navigator, "platform", { configurable: true, value });
};

afterEach(() => {
  if (platformDescriptor) Object.defineProperty(window.navigator, "platform", platformDescriptor);
  else Reflect.deleteProperty(window.navigator, "platform");
});

function HotkeyDemo({
  combo,
  handler,
  options,
}: {
  combo: string;
  handler: (event: KeyboardEvent) => void;
  options?: HotkeyOptions;
}) {
  useHotkey(combo, handler, options);
  return (
    <div>
      <input aria-label="Campo" />
      <textarea aria-label="Notas" />
    </div>
  );
}

describe("Shortcut", () => {
  it("desenha símbolos do Mac e nomes falados próprios", () => {
    const { container } = render(<Shortcut combo="mod+shift+k" platform="mac" />);
    const root = container.querySelector('[data-slot="shortcut"]');
    expect(root).toHaveAttribute("data-platform", "mac");
    expect(root).toHaveAttribute("aria-label", "Command + Shift + K");
    expect(root).toHaveAttribute("dir", "ltr");
    expect([...container.querySelectorAll("kbd")].map((k) => k.textContent)).toEqual(["⌘", "⇧", "K"]);
    expect(
      [...container.querySelectorAll(".sn-shortcut__sep")].every((s) => s.getAttribute("aria-hidden") === "true"),
    ).toBe(true);
  });

  it("no PC mostra Ctrl, Shift e teclas por extenso", () => {
    const { container } = render(<Shortcut combo="mod+shift+p" platform="pc" />);
    expect(container.querySelector('[data-slot="shortcut"]')).toHaveAttribute("aria-label", "Control + Shift + P");
    expect([...container.querySelectorAll("kbd")].map((k) => k.textContent)).toEqual(["Ctrl", "Shift", "P"]);
  });

  it("traduz aliases e teclas especiais", () => {
    const pc = render(<Shortcut combo="ctrl+alt+return+arrowup" platform="pc" />);
    expect(pc.container.querySelector('[data-slot="shortcut"]')).toHaveAttribute(
      "aria-label",
      "Control + Alt + Enter + Arrow Up",
    );
    expect([...pc.container.querySelectorAll("kbd")].map((k) => k.textContent)).toEqual(["Ctrl", "Alt", "Enter", "↑"]);
    pc.unmount();

    const mac = render(<Shortcut combo="option+esc+backspace+delete" platform="mac" />);
    expect([...mac.container.querySelectorAll("kbd")].map((k) => k.textContent)).toEqual(["⌥", "Esc", "⌫", "⌦"]);
  });

  it("aceita nome acessível, separador e props extras", () => {
    const { container, getByTestId } = render(
      <Shortcut combo="mod+k" platform="pc" aria-label="Abrir busca" separator="ou" data-testid="atalho" />,
    );
    expect(screen.getByTestId("atalho")).toHaveAttribute("aria-label", "Abrir busca");
    expect([...container.querySelectorAll(".sn-shortcut__sep")].map((s) => s.textContent)).toEqual(["ou"]);
    expect(getByTestId("atalho")).toBeInTheDocument();
  });

  it("combinação vazia não renderiza nada", () => {
    const { container } = render(<Shortcut combo="  " />);
    expect(container).toBeEmptyDOMElement();
  });

  it("detecta Mac pelo navegador quando a plataforma é auto", () => {
    setPlatform("MacIntel");
    expect(resolveShortcutPlatform()).toBe("mac");
    const { container } = render(<Shortcut combo="mod+k" />);
    expect(container.querySelector('[data-slot="shortcut"]')).toHaveAttribute("data-platform", "mac");
    expect([...container.querySelectorAll("kbd")].map((k) => k.textContent)).toEqual(["⌘", "K"]);
  });
});

describe("parseShortcut", () => {
  it("separa modificadores, tecla e flags", () => {
    expect(parseShortcut("mod+shift+k", "mac")).toEqual({
      keys: [
        { display: "⌘", label: "Command" },
        { display: "⇧", label: "Shift" },
        { display: "K", label: "K" },
      ],
      mod: true,
      ctrl: false,
      meta: false,
      alt: false,
      shift: true,
      key: "k",
    });
  });

  it("mantém teclas de pontuação e funções", () => {
    expect(parseShortcut("ctrl+plus", "pc").key).toBe("+");
    expect(parseShortcut("ctrl+plus", "pc").keys.map((k) => k.display)).toEqual(["Ctrl", "+"]);
    expect(parseShortcut("shift+?", "pc")).toMatchObject({ shift: true, key: "?" });
    expect(parseShortcut("f5", "pc").keys).toEqual([{ display: "F5", label: "F5" }]);
    expect(parseShortcut("cmd+k", "mac")).toMatchObject({ meta: true, key: "k" });
  });

  it("ignora tokens vazios e repetidos", () => {
    const parsed = parseShortcut("ctrl++ctrl+", "pc");
    expect(parsed.keys.map((k) => k.display)).toEqual(["Ctrl"]);
    expect(parsed.key).toBeNull();
  });
});

describe("useHotkey", () => {
  it("dispara Ctrl no PC e Meta no Mac para mod", () => {
    const pc = vi.fn();
    const first = render(<HotkeyDemo combo="mod+k" handler={pc} />);
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    expect(pc).toHaveBeenCalledTimes(1);
    pc.mockClear();
    fireEvent.keyDown(window, { key: "k", metaKey: true });
    expect(pc).not.toHaveBeenCalled();
    first.unmount();

    setPlatform("MacIntel");
    const mac = vi.fn();
    render(<HotkeyDemo combo="mod+k" handler={mac} />);
    fireEvent.keyDown(window, { key: "k", metaKey: true });
    expect(mac).toHaveBeenCalledTimes(1);
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    expect(mac).toHaveBeenCalledTimes(1);
  });

  it("exige os modificadores exatos", () => {
    const handler = vi.fn();
    render(<HotkeyDemo combo="mod+k" handler={handler} />);
    fireEvent.keyDown(window, { key: "k", ctrlKey: true, shiftKey: true });
    fireEvent.keyDown(window, { key: "k", ctrlKey: true, altKey: true });
    fireEvent.keyDown(window, { key: "k", altKey: true });
    fireEvent.keyDown(window, { key: "K" });
    expect(handler).not.toHaveBeenCalled();
    fireEvent.keyDown(window, { key: "K", ctrlKey: true });
    expect(handler).toHaveBeenCalledTimes(1);
  });

  it("normaliza setas, espaço e teclas especiais", () => {
    const handler = vi.fn();
    const { rerender } = render(<HotkeyDemo combo="shift+arrowup" handler={handler} />);
    fireEvent.keyDown(window, { key: "ArrowUp", shiftKey: true });
    expect(handler).toHaveBeenCalledTimes(1);
    rerender(<HotkeyDemo combo="mod+space" handler={handler} />);
    fireEvent.keyDown(window, { key: " ", ctrlKey: true });
    expect(handler).toHaveBeenCalledTimes(2);
  });

  it("ignora campos editáveis, salvo quando permitido", () => {
    const handler = vi.fn();
    const { rerender } = render(<HotkeyDemo combo="mod+k" handler={handler} />);
    fireEvent.keyDown(screen.getByLabelText("Campo"), { key: "k", ctrlKey: true });
    fireEvent.keyDown(screen.getByLabelText("Notas"), { key: "k", ctrlKey: true });
    expect(handler).not.toHaveBeenCalled();
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    expect(handler).toHaveBeenCalledTimes(1);

    rerender(<HotkeyDemo combo="mod+k" handler={handler} options={{ allowInEditable: true }} />);
    fireEvent.keyDown(screen.getByLabelText("Campo"), { key: "k", ctrlKey: true });
    expect(handler).toHaveBeenCalledTimes(2);
  });

  it("cancela o padrão só quando combina e respeita preventDefault", () => {
    const handler = vi.fn();
    const { rerender } = render(<HotkeyDemo combo="mod+k" handler={handler} />);
    const missed = createEvent.keyDown(window, { key: "j", ctrlKey: true });
    fireEvent(window, missed);
    expect(missed.defaultPrevented).toBe(false);
    const hit = createEvent.keyDown(window, { key: "k", ctrlKey: true });
    fireEvent(window, hit);
    expect(hit.defaultPrevented).toBe(true);

    rerender(<HotkeyDemo combo="mod+k" handler={handler} options={{ preventDefault: false }} />);
    const allowed = createEvent.keyDown(window, { key: "k", ctrlKey: true });
    fireEvent(window, allowed);
    expect(allowed.defaultPrevented).toBe(false);
  });

  it("ignora repetição por padrão e aceita allowRepeat", () => {
    const handler = vi.fn();
    const { rerender } = render(<HotkeyDemo combo="mod+k" handler={handler} />);
    fireEvent.keyDown(window, { key: "k", ctrlKey: true, repeat: true });
    expect(handler).not.toHaveBeenCalled();
    rerender(<HotkeyDemo combo="mod+k" handler={handler} options={{ allowRepeat: true }} />);
    fireEvent.keyDown(window, { key: "k", ctrlKey: true, repeat: true });
    expect(handler).toHaveBeenCalledTimes(1);
  });

  it("respeita enabled, atualiza o handler e limpa o listener", () => {
    const first = vi.fn();
    const second = vi.fn();
    const { rerender, unmount } = render(<HotkeyDemo combo="mod+k" handler={first} options={{ enabled: false }} />);
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    expect(first).not.toHaveBeenCalled();

    rerender(<HotkeyDemo combo="mod+k" handler={second} />);
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    expect(second).toHaveBeenCalledTimes(1);
    expect(first).not.toHaveBeenCalled();

    unmount();
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    expect(second).toHaveBeenCalledTimes(1);
  });

  it("escuta um alvo próprio e aceita plataforma explícita", () => {
    const scope = document.createElement("div");
    document.body.appendChild(scope);
    const handler = vi.fn();
    render(<HotkeyDemo combo="mod+k" handler={handler} options={{ target: scope, platform: "mac" }} />);
    fireEvent.keyDown(window, { key: "k", metaKey: true });
    fireEvent.keyDown(scope, { key: "k", ctrlKey: true });
    expect(handler).not.toHaveBeenCalled();
    fireEvent.keyDown(scope, { key: "k", metaKey: true });
    expect(handler).toHaveBeenCalledTimes(1);
    scope.remove();
  });

  it("só aceita modificadores quando não há tecla principal", () => {
    const handler = vi.fn();
    render(<HotkeyDemo combo="ctrl" handler={handler} />);
    fireEvent.keyDown(window, { key: "Control", ctrlKey: true });
    expect(handler).not.toHaveBeenCalled();
  });
});

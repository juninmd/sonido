import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { beforeAll, describe, expect, it, vi } from "vitest";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogTitle,
} from "../components/AlertDialog";
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "../components/ButtonGroup";
import { Toggle } from "../components/Toggle";
import { ToggleGroup, ToggleGroupItem } from "../components/ToggleGroup";

// jsdom não implementa <dialog>.showModal/close: simulamos o atributo `open` para as roles aparecerem.
beforeAll(() => {
  const proto = HTMLDialogElement.prototype as HTMLDialogElement & { showModal?: () => void; close?: () => void };
  proto.showModal ??= function showModal(this: HTMLDialogElement) {
    this.setAttribute("open", "");
  };
  proto.close ??= function close(this: HTMLDialogElement) {
    this.removeAttribute("open");
  };
});

describe("Toggle", () => {
  it("alterna sozinho sem `pressed` e marca aria-pressed", () => {
    render(<Toggle>Negrito</Toggle>);
    const b = screen.getByRole("button", { name: "Negrito" });
    expect(b.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(b);
    expect(b.getAttribute("aria-pressed")).toBe("true");
    expect(b.getAttribute("data-state")).toBe("on");
    expect(b.getAttribute("data-slot")).toBe("toggle");
  });

  it("controlado: só muda com `pressed` e avisa onPressedChange", () => {
    const onPressedChange = vi.fn();
    const { rerender } = render(<Toggle pressed={false} onPressedChange={onPressedChange} />);
    const b = screen.getByRole("button");
    fireEvent.click(b);
    expect(onPressedChange).toHaveBeenCalledWith(true);
    expect(b.getAttribute("aria-pressed")).toBe("false");
    rerender(<Toggle pressed onPressedChange={onPressedChange} />);
    expect(b.getAttribute("aria-pressed")).toBe("true");
  });

  it("repassa className e atributos ao botão raiz", () => {
    render(<Toggle data-x="1" className="extra" aria-label="x" />);
    const b = screen.getByRole("button", { name: "x" });
    expect(b.getAttribute("data-x")).toBe("1");
    expect(b.classList.contains("extra")).toBe(true);
  });
});

describe("ToggleGroup", () => {
  it("single: uma opção ligada por vez e clicar na ligada desliga", () => {
    const onValueChange = vi.fn();
    render(
      <ToggleGroup type="single" defaultValue="a" onValueChange={onValueChange} aria-label="Alinhamento">
        <ToggleGroupItem value="a">A</ToggleGroupItem>
        <ToggleGroupItem value="b">B</ToggleGroupItem>
      </ToggleGroup>,
    );
    expect(screen.getByRole("group", { name: "Alinhamento" }).getAttribute("data-slot")).toBe("toggle-group");
    const a = screen.getByRole("button", { name: "A" });
    const b = screen.getByRole("button", { name: "B" });
    expect(a.getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(b);
    expect(onValueChange).toHaveBeenLastCalledWith("b");
    expect(a.getAttribute("aria-pressed")).toBe("false");
    expect(b.getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(b);
    expect(onValueChange).toHaveBeenLastCalledWith("");
    expect(b.getAttribute("aria-pressed")).toBe("false");
  });

  it("multiple: liga e desliga várias opções e entrega a lista", () => {
    const onValueChange = vi.fn();
    render(
      <ToggleGroup type="multiple" defaultValue={["x"]} onValueChange={onValueChange}>
        <ToggleGroup.Item value="x">X</ToggleGroup.Item>
        <ToggleGroup.Item value="y">Y</ToggleGroup.Item>
      </ToggleGroup>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Y" }));
    expect(onValueChange).toHaveBeenLastCalledWith(["x", "y"]);
    fireEvent.click(screen.getByRole("button", { name: "X" }));
    expect(onValueChange).toHaveBeenLastCalledWith(["y"]);
    expect(screen.getByRole("button", { name: "X" }).getAttribute("aria-pressed")).toBe("false");
  });

  it("disabled do grupo desabilita os itens", () => {
    render(
      <ToggleGroup type="single" disabled>
        <ToggleGroupItem value="a">A</ToggleGroupItem>
      </ToggleGroup>,
    );
    expect((screen.getByRole("button", { name: "A" }) as HTMLButtonElement).disabled).toBe(true);
  });

  it("item fora do grupo acusa erro", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<ToggleGroupItem value="a">A</ToggleGroupItem>)).toThrow(/ToggleGroup.Item/);
    spy.mockRestore();
  });
});

describe("ButtonGroup", () => {
  it("é um grupo com partes e repassa className", () => {
    const { container } = render(
      <ButtonGroup aria-label="Zoom" className="extra" data-x="1">
        <button type="button">−</button>
        <ButtonGroupText>100%</ButtonGroupText>
        <ButtonGroupSeparator />
        <button type="button">+</button>
      </ButtonGroup>,
    );
    const root = screen.getByRole("group", { name: "Zoom" });
    expect(root.getAttribute("data-slot")).toBe("button-group");
    expect(root.getAttribute("data-x")).toBe("1");
    expect(root.classList.contains("extra")).toBe(true);
    expect(container.querySelector('[data-slot="button-group-text"]')?.textContent).toBe("100%");
    expect(screen.getByRole("separator").getAttribute("data-slot")).toBe("button-group-separator");
  });

  it("orientation vertical marca a classe", () => {
    render(<ButtonGroup aria-label="v" orientation="vertical" />);
    expect(screen.getByRole("group", { name: "v" }).classList.contains("sn-button-group--vertical")).toBe(true);
  });
});

describe("AlertDialog", () => {
  function Confirm({ onConfirm, onOpenChange }: { onConfirm: () => void; onOpenChange?: (o: boolean) => void }) {
    const [open, setOpen] = useState(true);
    return (
      <AlertDialog
        open={open}
        onOpenChange={(v) => {
          setOpen(v);
          onOpenChange?.(v);
        }}
      >
        <AlertDialogContent>
          <AlertDialogTitle>Excluir?</AlertDialogTitle>
          <AlertDialogCancel>Cancelar</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm}>Excluir</AlertDialogAction>
        </AlertDialogContent>
      </AlertDialog>
    );
  }

  it("usa role alertdialog, ligado ao título", () => {
    render(<Confirm onConfirm={() => {}} />);
    const dlg = screen.getByRole("alertdialog", { name: "Excluir?" });
    expect(dlg.tagName).toBe("DIALOG");
    expect(dlg.getAttribute("data-slot")).toBe("alert-dialog-content");
  });

  it("foco inicial vai para Cancelar", () => {
    render(<Confirm onConfirm={() => {}} />);
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Cancelar" }));
  });

  it("Ação chama onClick e fecha", () => {
    const onConfirm = vi.fn();
    const onOpenChange = vi.fn();
    render(<Confirm onConfirm={onConfirm} onOpenChange={onOpenChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Excluir" }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
  });

  it("Cancelar fecha sem chamar a ação", () => {
    const onConfirm = vi.fn();
    const onOpenChange = vi.fn();
    render(<Confirm onConfirm={onConfirm} onOpenChange={onOpenChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Cancelar" }));
    expect(onConfirm).not.toHaveBeenCalled();
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
  });

  it("Esc (evento cancel) fecha, e clique no fundo não fecha", () => {
    const onOpenChange = vi.fn();
    render(<Confirm onConfirm={() => {}} onOpenChange={onOpenChange} />);
    const dlg = screen.getByRole("alertdialog");
    fireEvent.click(dlg);
    expect(onOpenChange).not.toHaveBeenCalled();
    fireEvent(dlg, new Event("cancel", { cancelable: true }));
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
  });

  it("fora do AlertDialog acusa erro", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<AlertDialogCancel>x</AlertDialogCancel>)).toThrow(/AlertDialog.Cancel/);
    spy.mockRestore();
  });
});

describe("Dialog centralizado", () => {
  it("o .sn-dialog base tem margin: auto (preflight do Tailwind zera margin)", () => {
    const css = readFileSync(join(import.meta.dirname, "../components/Dialog/Dialog.css"), "utf8");
    const base = css.match(/^\.sn-dialog \{([^}]*)\}/m)?.[1] ?? "";
    expect(base).toMatch(/margin:\s*auto;/);
  });
});

describe("ToggleGroup teclado (roving tabindex)", () => {
  function Abc({
    value,
    dir,
    disabledB,
    onValueChange,
  }: {
    value?: string;
    dir?: "ltr" | "rtl";
    disabledB?: boolean;
    onValueChange?: (v: string) => void;
  }) {
    return (
      <div dir={dir}>
        <ToggleGroup type="single" value={value} onValueChange={onValueChange} aria-label="Eixo">
          <ToggleGroupItem value="a">A</ToggleGroupItem>
          <ToggleGroupItem value="b" disabled={disabledB}>
            B
          </ToggleGroupItem>
          <ToggleGroupItem value="c">C</ToggleGroupItem>
        </ToggleGroup>
      </div>
    );
  }
  const btn = (name: string) => screen.getByRole("button", { name });
  const tabStops = () => screen.getAllByRole("button").map((b) => b.getAttribute("tabindex"));

  it("só um item fica no Tab: o primeiro quando nada está ligado", () => {
    render(<Abc />);
    expect(tabStops()).toEqual(["0", "-1", "-1"]);
  });

  it("o item ligado é o que recebe Tab", () => {
    render(<Abc value="c" />);
    expect(tabStops()).toEqual(["-1", "-1", "0"]);
  });

  it("setas direita e esquerda movem o foco com volta e atualizam o Tab", () => {
    render(<Abc />);
    btn("A").focus();
    fireEvent.keyDown(btn("A"), { key: "ArrowRight" });
    expect(document.activeElement).toBe(btn("B"));
    fireEvent.keyDown(btn("B"), { key: "ArrowRight" });
    expect(document.activeElement).toBe(btn("C"));
    expect(tabStops()).toEqual(["-1", "-1", "0"]);
    fireEvent.keyDown(btn("C"), { key: "ArrowRight" });
    expect(document.activeElement).toBe(btn("A"));
    fireEvent.keyDown(btn("A"), { key: "ArrowLeft" });
    expect(document.activeElement).toBe(btn("C"));
  });

  it("setas cima e baixo também movem", () => {
    render(<Abc />);
    fireEvent.keyDown(btn("A"), { key: "ArrowDown" });
    expect(document.activeElement).toBe(btn("B"));
    fireEvent.keyDown(btn("B"), { key: "ArrowUp" });
    expect(document.activeElement).toBe(btn("A"));
  });

  it("pula itens desabilitados", () => {
    render(<Abc disabledB />);
    fireEvent.keyDown(btn("A"), { key: "ArrowRight" });
    expect(document.activeElement).toBe(btn("C"));
    expect(tabStops()).toEqual(["-1", "-1", "0"]);
  });

  it("Home e End vão ao primeiro e ao último habilitado", () => {
    render(<Abc disabledB />);
    fireEvent.keyDown(btn("A"), { key: "End" });
    expect(document.activeElement).toBe(btn("C"));
    fireEvent.keyDown(btn("C"), { key: "Home" });
    expect(document.activeElement).toBe(btn("A"));
  });

  it("em dir rtl, esquerda avança e direita volta", () => {
    render(<Abc dir="rtl" />);
    fireEvent.keyDown(btn("A"), { key: "ArrowLeft" });
    expect(document.activeElement).toBe(btn("B"));
    fireEvent.keyDown(btn("B"), { key: "ArrowRight" });
    expect(document.activeElement).toBe(btn("A"));
  });

  it("navegar pelo teclado não liga nem desliga itens", () => {
    const onValueChange = vi.fn();
    render(<Abc onValueChange={onValueChange} />);
    fireEvent.keyDown(btn("A"), { key: "ArrowRight" });
    expect(onValueChange).not.toHaveBeenCalled();
    expect(btn("A").getAttribute("aria-pressed")).toBe("false");
  });
});

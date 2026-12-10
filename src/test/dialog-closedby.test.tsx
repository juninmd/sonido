import { act, render, screen } from "@testing-library/react";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { AlertDialog, AlertDialogContent, AlertDialogTitle, Dialog, Drawer } from "..";

// jsdom não implementa showModal/close: dublê mínimo via atributo open (como nos demais testes).
beforeAll(() => {
  const proto = HTMLDialogElement.prototype as HTMLDialogElement & {
    showModal?: () => void;
    close?: () => void;
  };
  proto.showModal ??= function showModal(this: HTMLDialogElement) {
    this.setAttribute("open", "");
  };
  proto.close ??= function close(this: HTMLDialogElement) {
    this.removeAttribute("open");
    this.dispatchEvent(new Event("close"));
  };
});

describe("dialog fechável pelo navegador (closedby)", () => {
  it("Dialog declara closedby=any e o evento close sincroniza o estado", () => {
    const onOpenChange = vi.fn();
    const { container } = render(
      <Dialog title="Exportar" open onOpenChange={onOpenChange}>
        conteúdo
      </Dialog>,
    );
    const dialog = container.querySelector("dialog")!;
    expect(dialog.getAttribute("closedby")).toBe("any");
    act(() => {
      dialog.dispatchEvent(new Event("close"));
    });
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("AlertDialog declara closedby=closerequest (Esc sim, clique fora não)", () => {
    render(
      <AlertDialog open>
        <AlertDialogContent>
          <AlertDialogTitle>Tem certeza?</AlertDialogTitle>
        </AlertDialogContent>
      </AlertDialog>,
    );
    const dialog = screen.getByRole("alertdialog");
    expect(dialog.getAttribute("closedby")).toBe("closerequest");
  });

  it("Drawer declara closedby=any", () => {
    const { container } = render(
      <Drawer open>
        <Drawer.Content>
          <Drawer.Title>Menu</Drawer.Title>
        </Drawer.Content>
      </Drawer>,
    );
    expect(container.querySelector("dialog")?.getAttribute("closedby")).toBe("any");
  });
});

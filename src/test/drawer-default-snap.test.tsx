import { fireEvent, render } from "@testing-library/react";
import { beforeAll, describe, expect, it } from "vitest";
import { Drawer } from "../components/Drawer";

// jsdom não implementa <dialog>.showModal/close: simulamos o atributo `open`.
beforeAll(() => {
  const proto = HTMLDialogElement.prototype as HTMLDialogElement & { showModal?: () => void; close?: () => void };
  proto.showModal ??= function showModal(this: HTMLDialogElement) {
    this.setAttribute("open", "");
  };
  proto.close ??= function close(this: HTMLDialogElement) {
    this.removeAttribute("open");
  };
});

function Gaveta({ open }: { open: boolean }) {
  return (
    <Drawer open={open} defaultSnap={0} snapPoints={[0.5, 0.92]}>
      <Drawer.Content>
        <Drawer.Handle />
        <Drawer.Title>Filtros</Drawer.Title>
      </Drawer.Content>
    </Drawer>
  );
}

describe("Drawer defaultSnap com open controlado", () => {
  it("reabre na parada padrão, não na última parada usada", () => {
    const { rerender, container } = render(<Gaveta open />);
    const panel = () => container.ownerDocument.querySelector<HTMLElement>(".sn-drawer__panel") as HTMLElement;
    const offsetParada0 = `${(0.92 - 0.5) * window.innerHeight}px`;

    expect(panel().style.getPropertyValue("--sn-drawer-y")).toBe(offsetParada0);

    // Usuário muda para a parada 1 (o alça avança para a próxima).
    fireEvent.click(document.querySelector("[data-slot='drawer-handle']") as HTMLElement);
    expect(panel().style.getPropertyValue("--sn-drawer-y")).toBe("0px");

    // O pai fecha e reabre pelo próprio estado, sem passar por Drawer.Trigger.
    rerender(<Gaveta open={false} />);
    rerender(<Gaveta open />);

    expect(panel().style.getPropertyValue("--sn-drawer-y")).toBe(offsetParada0);
  });
});

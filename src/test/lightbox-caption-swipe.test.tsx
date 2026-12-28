import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Lightbox } from "..";

const images = [
  { url: "/a.jpg", alt: "A", credit: "Sonido" },
  { url: "/b.jpg", alt: "B", credit: "Sonido" },
  { url: "/c.jpg", alt: "C", credit: "Sonido" },
  { url: "/d.jpg", alt: "D", credit: "Sonido" },
];

function setup(props: { start?: number } = {}) {
  const onClose = vi.fn();
  render(<Lightbox images={images} label="Galeria" onClose={onClose} {...props} />);
  return { onClose, dialog: screen.getByRole("dialog", { name: "Galeria" }) };
}

describe("Lightbox: legenda, barra e deslize não fecham", () => {
  it("clicar na legenda não fecha", () => {
    const { onClose } = setup();
    fireEvent.click(screen.getByText("A · Sonido"));
    expect(onClose).not.toHaveBeenCalled();
  });

  it("clicar no contador da barra superior não fecha", () => {
    const { onClose } = setup();
    fireEvent.click(screen.getByText("1 / 4"));
    expect(onClose).not.toHaveBeenCalled();
  });

  it("clicar na área vazia do palco ainda fecha uma vez", () => {
    const { onClose, dialog } = setup();
    const stage = dialog.querySelector(".sn-lightbox__stage") as HTMLElement;
    fireEvent.click(stage);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("clicar na imagem não fecha", () => {
    const { onClose } = setup();
    fireEvent.click(screen.getByAltText("A"));
    expect(onClose).not.toHaveBeenCalled();
  });

  it("clicar em Fechar fecha exatamente uma vez", () => {
    const { onClose } = setup();
    fireEvent.click(screen.getByRole("button", { name: "Fechar" }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("navegar com Próxima e Anterior não fecha", () => {
    const { onClose } = setup();
    fireEvent.click(screen.getByRole("button", { name: "Próxima imagem" }));
    expect(screen.getByText("2 / 4")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Imagem anterior" }));
    expect(screen.getByText("1 / 4")).toBeInTheDocument();
    expect(onClose).not.toHaveBeenCalled();
  });

  it("deslizar para a próxima avança e o clique posterior não fecha", () => {
    const { onClose, dialog } = setup();
    fireEvent.touchStart(dialog, { touches: [{ clientX: 400 }] });
    fireEvent.touchEnd(dialog, { changedTouches: [{ clientX: 200 }] });
    expect(screen.getByText("2 / 4")).toBeInTheDocument();
    fireEvent.click(dialog.querySelector(".sn-lightbox__stage") as HTMLElement);
    expect(onClose).not.toHaveBeenCalled();
  });

  it("deslizar para a anterior volta e o clique posterior não fecha", () => {
    const { onClose, dialog } = setup({ start: 1 });
    expect(screen.getByText("2 / 4")).toBeInTheDocument();
    fireEvent.touchStart(dialog, { touches: [{ clientX: 200 }] });
    fireEvent.touchEnd(dialog, { changedTouches: [{ clientX: 400 }] });
    expect(screen.getByText("1 / 4")).toBeInTheDocument();
    fireEvent.click(dialog.querySelector(".sn-lightbox__stage") as HTMLElement);
    expect(onClose).not.toHaveBeenCalled();
  });

  it("arrastar curto não engole o clique seguinte e Esc continua fechando", () => {
    const { onClose, dialog } = setup();
    fireEvent.touchStart(dialog, { touches: [{ clientX: 300 }] });
    fireEvent.touchEnd(dialog, { changedTouches: [{ clientX: 320 }] });
    expect(screen.getByText("1 / 4")).toBeInTheDocument();
    fireEvent.click(dialog.querySelector(".sn-lightbox__stage") as HTMLElement);
    expect(onClose).toHaveBeenCalledTimes(1);

    cleanup();
    const second = setup();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(second.onClose).toHaveBeenCalledTimes(1);
  });
});

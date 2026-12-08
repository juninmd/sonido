import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Lightbox } from "..";

const images = [
  { url: "/a.jpg", alt: "A" },
  { url: "/b.jpg", alt: "B" },
];

describe("Lightbox em <dialog>", () => {
  it("é um <dialog> aberto e nomeado", () => {
    render(<Lightbox images={images} label="Galeria" onClose={() => {}} />);
    const d = screen.getByRole("dialog", { name: "Galeria" });
    expect(d.tagName).toBe("DIALOG");
    expect(d).toHaveAttribute("open");
  });

  it("usa showModal quando existe (fundo inerte e foco preso pelo navegador)", () => {
    const showModal = vi.fn(function (this: HTMLDialogElement) {
      this.setAttribute("open", "");
    });
    const proto = HTMLDialogElement.prototype as HTMLDialogElement & { showModal?: () => void };
    const prev = proto.showModal;
    proto.showModal = showModal;
    try {
      render(<Lightbox images={images} label="Galeria" onClose={() => {}} />);
      expect(showModal).toHaveBeenCalledTimes(1);
    } finally {
      proto.showModal = prev;
    }
  });

  it("o evento cancel do navegador chama onClose sem fechar sozinho", () => {
    const onClose = vi.fn();
    render(<Lightbox images={images} label="Galeria" onClose={onClose} />);
    const d = screen.getByRole("dialog");
    const notPrevented = fireEvent(d, new Event("cancel", { cancelable: true }));
    expect(notPrevented).toBe(false);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("setas navegam e Esc fecha", () => {
    const onClose = vi.fn();
    render(<Lightbox images={images} label="Galeria" onClose={onClose} />);
    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(screen.getByText("2 / 2")).toBeInTheDocument();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

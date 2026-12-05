import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Avatar } from "..";

describe("Avatar após erro de imagem", () => {
  it("volta a mostrar a foto quando o src muda para uma URL válida", () => {
    const { container, rerender } = render(<Avatar name="Ana Lima" src="/quebrada.jpg" />);
    fireEvent.error(container.querySelector("img") as HTMLImageElement);
    expect(container.querySelector("img")).toBeNull();
    expect(screen.getByRole("img", { name: "Ana Lima" }).textContent).toBe("AL");

    rerender(<Avatar name="Ana Lima" src="/valida.jpg" />);
    expect(container.querySelector("img")).toHaveAttribute("src", "/valida.jpg");
  });
});

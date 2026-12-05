import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Lens } from "../index";

describe("Lens inert", () => {
  it("aplica inert como atributo no DOM, para a cópia ampliada não receber foco", () => {
    const { container } = render(
      <Lens>
        <p>Gráfico</p>
      </Lens>,
    );
    const frame = container.querySelector(".sn-lens__frame") as HTMLElement;
    expect(frame.getAttribute("aria-hidden")).toBe("true");
    expect(frame.hasAttribute("inert")).toBe(true);
  });
});

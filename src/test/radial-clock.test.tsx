import { fireEvent, render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { RadialClock } from "..";

const hist = Array.from({ length: 24 }, (_, h) => h * 2);

describe("RadialClock: anúncio da hora ativa", () => {
  it("setas mudam a hora ativa e a região aria-live anuncia hora e valor", () => {
    const { container } = render(<RadialClock hist={hist} label="Atividade por hora" />);
    const svg = container.querySelector("svg") as SVGSVGElement;
    const live = container.querySelector('[aria-live="polite"]') as HTMLElement;
    expect(live).toHaveClass("sn-visually-hidden");
    expect(live.textContent).toBe("");
    fireEvent.keyDown(svg, { key: "ArrowRight" });
    expect(live.textContent).toBe("00h: 0");
    fireEvent.keyDown(svg, { key: "ArrowRight" });
    expect(live.textContent).toBe("01h: 2");
    fireEvent.keyDown(svg, { key: "ArrowLeft" });
    fireEvent.keyDown(svg, { key: "ArrowLeft" });
    expect(live.textContent).toBe("23h: 46");
    fireEvent.keyDown(svg, { key: "Escape" });
    expect(live.textContent).toBe("");
  });

  it("o svg continua com o rótulo fixo", () => {
    const { container } = render(<RadialClock hist={hist} label="Atividade por hora" />);
    expect(container.querySelector("svg")).toHaveAttribute("aria-label", "Atividade por hora");
  });
});

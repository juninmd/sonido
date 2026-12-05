import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Stat } from "../components/Stat";

const deltaDe = (container: HTMLElement) => container.querySelector(".sn-stat__delta") as HTMLElement;

describe("Stat com variação", () => {
  it("trata delta=0 como neutro: sem seta e sem 'de alta'", () => {
    const { container } = render(<Stat label="Vendas" value={10} delta={0} />);
    const delta = deltaDe(container);

    expect(delta).toBeTruthy();
    expect(delta.textContent).not.toContain("▲");
    expect(delta.textContent).not.toContain("▼");
    expect(delta.textContent).not.toContain("de alta");
    expect(delta.textContent).not.toContain("de queda");
    expect(delta.classList.contains("sn-stat__delta--neutral")).toBe(true);
    expect(delta.classList.contains("sn-stat__delta--up")).toBe(false);
    expect(delta.classList.contains("sn-stat__delta--down")).toBe(false);
  });

  it("mantém alta para delta positivo", () => {
    const { container } = render(<Stat label="Vendas" value={10} delta={12.5} />);
    const delta = deltaDe(container);

    expect(delta.textContent).toContain("▲");
    expect(delta.textContent).toContain("de alta");
    expect(delta.classList.contains("sn-stat__delta--up")).toBe(true);
  });

  it("mantém queda para delta negativo", () => {
    const { container } = render(<Stat label="Vendas" value={10} delta={-3} />);
    const delta = deltaDe(container);

    expect(delta.textContent).toContain("▼");
    expect(delta.textContent).toContain("de queda");
    expect(delta.classList.contains("sn-stat__delta--down")).toBe(true);
  });
});

import { fireEvent, render, screen } from "@testing-library/react";
import type { CSSProperties } from "react";
import { describe, expect, it, vi } from "vitest";
import { WeekStrip } from "..";

const props = { value: null, onChange: () => {}, label: "Próximos dias", start: "2026-12-04", today: "2026-12-04" };

describe("WeekStrip: handlers e style do consumidor", () => {
  it("chama o onKeyDown do consumidor e mantém a navegação por setas", () => {
    const onKeyDown = vi.fn();
    render(<WeekStrip {...props} onKeyDown={onKeyDown} />);
    const group = screen.getByRole("group", { name: "Próximos dias" });
    fireEvent.keyDown(group, { key: "ArrowRight" });
    expect(onKeyDown).toHaveBeenCalledTimes(1);
    expect(document.activeElement).toBe(group.querySelectorAll("button")[1]);
  });

  it("não move o foco quando o consumidor chama preventDefault no onKeyDown", () => {
    render(<WeekStrip {...props} onKeyDown={(e) => e.preventDefault()} />);
    const group = screen.getByRole("group", { name: "Próximos dias" });
    const first = group.querySelectorAll("button")[0];
    first.focus();
    fireEvent.keyDown(group, { key: "ArrowRight" });
    expect(document.activeElement).toBe(first);
  });

  it("mescla o style do consumidor com a variável de colunas", () => {
    render(<WeekStrip {...props} style={{ color: "rgb(255, 0, 0)", "--sn-week-gap": "9px" } as CSSProperties} />);
    const group = screen.getByRole("group", { name: "Próximos dias" });
    expect(group.style.color).toBe("rgb(255, 0, 0)");
    expect(group.style.getPropertyValue("--sn-week-gap")).toBe("9px");
    expect(group.style.getPropertyValue("--sn-week-days")).toBe("7");
  });
});

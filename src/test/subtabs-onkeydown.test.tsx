import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SubTabs } from "..";

const items = [
  { key: "a", label: "Alfa" },
  { key: "b", label: "Beta" },
  { key: "c", label: "Gama" },
];

describe("SubTabs: onKeyDown do consumidor", () => {
  it("chama o onKeyDown do consumidor e mantém a troca por setas", () => {
    const onKeyDown = vi.fn();
    const onChange = vi.fn();
    render(<SubTabs label="Seções" items={items} value="a" onChange={onChange} onKeyDown={onKeyDown} />);
    fireEvent.keyDown(screen.getByRole("tablist", { name: "Seções" }), { key: "ArrowRight" });
    expect(onKeyDown).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith("b");
  });

  it("não navega quando o consumidor chama preventDefault no onKeyDown", () => {
    const onChange = vi.fn();
    render(
      <SubTabs label="Seções" items={items} value="a" onChange={onChange} onKeyDown={(e) => e.preventDefault()} />,
    );
    fireEvent.keyDown(screen.getByRole("tablist", { name: "Seções" }), { key: "ArrowRight" });
    expect(onChange).not.toHaveBeenCalled();
  });
});

import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SegmentedControl } from "..";

const options = [
  { value: "a", label: "Um" },
  { value: "b", label: "Dois" },
  { value: "c", label: "Três" },
];

describe("SegmentedControl", () => {
  it("chama o onKeyDown do consumidor e também a navegação interna", () => {
    const onKeyDown = vi.fn();
    const onChange = vi.fn();
    render(<SegmentedControl label="Modo" options={options} value="a" onChange={onChange} onKeyDown={onKeyDown} />);
    fireEvent.keyDown(screen.getByRole("radiogroup"), { key: "ArrowRight" });
    expect(onKeyDown).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith("b");
  });

  it("chama o onPointerDown do consumidor além do interno", () => {
    const onPointerDown = vi.fn();
    render(
      <SegmentedControl label="Modo" options={options} value="a" onChange={() => {}} onPointerDown={onPointerDown} />,
    );
    fireEvent.pointerDown(screen.getByRole("radiogroup"), { clientX: 10, pointerId: 1 });
    expect(onPointerDown).toHaveBeenCalledTimes(1);
  });
});

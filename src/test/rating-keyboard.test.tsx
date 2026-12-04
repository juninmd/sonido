import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Rating } from "../index";

describe("Rating com valor fracionário", () => {
  it("o único radio focável é o de Math.ceil(value)", () => {
    render(<Rating value={3.5} label="Nota" onChange={() => {}} />);
    const radios = screen.getAllByRole("radio");
    expect(radios.map((r) => r.getAttribute("tabindex"))).toEqual(["-1", "-1", "-1", "0", "-1"]);
  });

  it("com valor 0, o primeiro radio é focável", () => {
    render(<Rating value={0} label="Nota" onChange={() => {}} />);
    const radios = screen.getAllByRole("radio");
    expect(radios[0]).toHaveAttribute("tabindex", "0");
    expect(radios.slice(1).every((r) => r.getAttribute("tabindex") === "-1")).toBe(true);
  });

  it("ArrowRight parte de Math.round(value)", () => {
    const onChange = vi.fn();
    render(<Rating value={3.5} label="Nota" onChange={onChange} />);
    fireEvent.keyDown(screen.getAllByRole("radio")[3], { key: "ArrowRight" });
    expect(onChange).toHaveBeenLastCalledWith(5);
  });

  it("ArrowLeft parte de Math.round(value) e fica dentro de [1, max]", () => {
    const onChange = vi.fn();
    render(<Rating value={3.2} label="Nota" onChange={onChange} />);
    fireEvent.keyDown(screen.getAllByRole("radio")[3], { key: "ArrowLeft" });
    expect(onChange).toHaveBeenLastCalledWith(2);
  });
});

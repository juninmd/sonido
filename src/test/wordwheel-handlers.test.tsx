import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { WordWheel } from "..";

const items = [
  { id: "a", label: "alfa", score: 9 },
  { id: "b", label: "beta", score: 5 },
];

describe("WordWheel handlers do consumidor", () => {
  beforeEach(() =>
    vi.stubGlobal("matchMedia", () => ({ matches: true, addEventListener() {}, removeEventListener() {} })),
  );
  afterEach(() => vi.unstubAllGlobals());

  it("chama o onKeyDown do consumidor e também o interno (Enter ativa)", () => {
    const onKeyDown = vi.fn();
    const onActivate = vi.fn();
    render(<WordWheel items={items} onKeyDown={onKeyDown} onActivate={onActivate} />);
    fireEvent.keyDown(screen.getByRole("listbox"), { key: "Enter" });
    expect(onKeyDown).toHaveBeenCalledTimes(1);
    expect(onActivate).toHaveBeenCalledTimes(1);
  });

  it("chama o onPointerDown do consumidor além do interno", () => {
    const onPointerDown = vi.fn();
    render(<WordWheel items={items} onPointerDown={onPointerDown} />);
    fireEvent.pointerDown(screen.getByRole("listbox"), { clientX: 10, pointerId: 1 });
    expect(onPointerDown).toHaveBeenCalledTimes(1);
  });
});

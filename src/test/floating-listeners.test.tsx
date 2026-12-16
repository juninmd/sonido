import { act, render } from "@testing-library/react";
import { useRef, useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useFloating } from "../components/DropdownMenu/menu-state";

/** Conta assinaturas de scroll/resize na janela e leituras de layout feitas pelo posicionamento. */
function spyWindow() {
  const add = vi.spyOn(window, "addEventListener");
  const rect = vi.spyOn(HTMLElement.prototype, "getBoundingClientRect");
  const subs = () => add.mock.calls.filter(([t]) => t === "scroll" || t === "resize").length;
  return { add, rect, subs };
}

let bump: () => void = () => {};
function Layer() {
  const ref = useRef<HTMLDivElement>(null);
  const [, set] = useState(0);
  bump = () => set((n) => n + 1);
  // Âncora nova a cada render, como em `scope.source` e no HoverCard.
  const pos = useFloating(ref, () => ({ top: 10, left: 10, right: 20, bottom: 20 }), "below-start");
  return <div ref={ref} style={{ top: pos.top, left: pos.left }} />;
}

afterEach(() => vi.restoreAllMocks());

describe("useFloating", () => {
  it("assina scroll e resize uma vez, não a cada render", () => {
    const s = spyWindow();
    render(<Layer />);
    const first = s.subs();
    for (let i = 0; i < 50; i++) act(() => bump());
    expect(first).toBe(2);
    expect(s.subs()).toBe(first);
  });

  it("junta uma rajada de scroll em uma medição por quadro", () => {
    vi.useFakeTimers({ toFake: ["requestAnimationFrame", "cancelAnimationFrame"] });
    render(<Layer />);
    const s = spyWindow();
    for (let i = 0; i < 500; i++) window.dispatchEvent(new Event("scroll"));
    const syncReads = s.rect.mock.calls.length;
    act(() => {
      vi.advanceTimersToNextFrame();
    });
    expect(syncReads).toBe(0);
    expect(s.rect.mock.calls.length).toBe(1);
    vi.useRealTimers();
  });
});

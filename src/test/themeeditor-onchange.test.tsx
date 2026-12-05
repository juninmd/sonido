import { fireEvent, render } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { ThemeEditor } from "../components/ThemeEditor";

describe("ThemeEditor onChange", () => {
  it("não dispara de novo quando o pai re-renderiza com callback inline novo", () => {
    let calls = 0;
    const { rerender } = render(<ThemeEditor onChange={() => calls++} />);
    expect(calls).toBe(1);
    rerender(<ThemeEditor onChange={() => calls++} />);
    rerender(<ThemeEditor onChange={() => calls++} />);
    expect(calls).toBe(1);
  });

  it("não entra em laço quando o pai faz setState dentro do callback", () => {
    let calls = 0;
    function Parent() {
      const [, setTick] = useState(0);
      // Guarda só para o teste terminar se o laço existir; sem laço, chama uma vez.
      return (
        <ThemeEditor
          onChange={() => {
            calls++;
            if (calls < 20) setTick((n) => n + 1);
          }}
        />
      );
    }
    render(<Parent />);
    expect(calls).toBe(1);
  });

  it("dispara quando a base muda", () => {
    let calls = 0;
    const { container } = render(<ThemeEditor onChange={() => calls++} />);
    expect(calls).toBe(1);
    const other = container.querySelectorAll<HTMLButtonElement>(".sn-themeed__base")[1];
    fireEvent.click(other);
    expect(calls).toBe(2);
  });
});

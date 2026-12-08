import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ThemeSwitcher } from "..";

afterEach(() => {
  delete (document as unknown as Record<string, unknown>).startViewTransition;
  document.documentElement.removeAttribute("data-theme");
});

describe("ThemeSwitcher com View Transitions", () => {
  it("troca o tema dentro de document.startViewTransition quando existe", () => {
    const start = vi.fn((cb: () => void) => {
      cb();
      return { ready: Promise.resolve(), finished: Promise.resolve() };
    });
    (document as unknown as Record<string, unknown>).startViewTransition = start;
    const onChange = vi.fn();
    render(<ThemeSwitcher value="dark" onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: /Tema/ }));
    fireEvent.click(screen.getByRole("menuitem", { name: /Alvorada/ }));
    expect(start).toHaveBeenCalledTimes(1);
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
    expect(onChange).toHaveBeenCalledWith("light");
  });

  it("sem View Transitions, aplica o tema e usa a camada de lavada", () => {
    render(<ThemeSwitcher value="dark" onChange={() => {}} />);
    fireEvent.click(screen.getByRole("button", { name: /Tema/ }));
    fireEvent.click(screen.getByRole("menuitem", { name: /Drácula/ }));
    expect(document.documentElement.getAttribute("data-theme")).toBe("dracula");
  });
});

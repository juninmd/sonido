import { afterEach, describe, expect, it, vi } from "vitest";
import { followSystemTheme, systemTheme } from "..";

type Listener = () => void;
function mockScheme(light: boolean) {
  const listeners = new Set<Listener>();
  const mq = {
    matches: light,
    addEventListener: (_: string, fn: Listener) => listeners.add(fn),
    removeEventListener: (_: string, fn: Listener) => listeners.delete(fn),
  };
  vi.spyOn(window, "matchMedia").mockImplementation(() => mq as unknown as MediaQueryList);
  return {
    set(v: boolean) {
      mq.matches = v;
      for (const fn of listeners) fn();
    },
    listeners,
  };
}

describe("tema do sistema", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    document.documentElement.removeAttribute("data-theme");
  });

  it("escolhe o tema pela preferência do sistema", () => {
    mockScheme(true);
    expect(systemTheme()).toBe("light");
    expect(systemTheme({ light: "canto-claro" })).toBe("canto-claro");
  });

  it("acompanha a troca e para quando pedido", () => {
    const scheme = mockScheme(false);
    const stop = followSystemTheme({ dark: "dracula" });
    expect(document.documentElement.dataset.theme).toBe("dracula");
    scheme.set(true);
    expect(document.documentElement.dataset.theme).toBe("light");
    stop();
    expect(scheme.listeners.size).toBe(0);
    scheme.set(false);
    expect(document.documentElement.dataset.theme).toBe("light");
  });
});

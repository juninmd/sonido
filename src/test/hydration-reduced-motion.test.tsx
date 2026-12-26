import { act } from "@testing-library/react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CountUp, SonidoProvider, TextReveal } from "..";

// Regressão: com prefers-reduced-motion, o CountUp inicializava o estado no valor final só no
// cliente, enquanto o servidor renderizava 0; a hidratação quebrava (React #418).
describe("hidratação com movimento reduzido", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("CountUp renderiza 0 no servidor e hidrata sem erro mesmo com reduce ligado", async () => {
    const errors = vi.spyOn(console, "error").mockImplementation(() => {});
    const tree = (
      <SonidoProvider>
        <CountUp value={1234} format={(n) => `R$ ${n}`} />
      </SonidoProvider>
    );
    const html = renderToString(tree);
    expect(html).toContain("R$ 0");

    const original = window.matchMedia;
    window.matchMedia = ((query: string) =>
      ({
        matches: query.includes("prefers-reduced-motion"),
        media: query,
        onchange: null,
        addEventListener: () => {},
        removeEventListener: () => {},
        addListener: () => {},
        removeListener: () => {},
        dispatchEvent: () => false,
      }) as MediaQueryList) as typeof window.matchMedia;

    const host = document.createElement("div");
    host.innerHTML = html;
    document.body.append(host);
    let root: ReturnType<typeof hydrateRoot> | undefined;
    try {
      await act(async () => {
        root = hydrateRoot(host, tree);
      });
      expect(host.textContent).toBe("R$ 1234");
    } finally {
      act(() => root?.unmount());
      host.remove();
      window.matchMedia = original;
    }
    expect(errors).not.toHaveBeenCalled();
  });

  it("TextReveal hidrata com reduced-motion sem trocar o texto do servidor no primeiro render", async () => {
    const errors = vi.spyOn(console, "error").mockImplementation(() => {});
    const tree = (
      <SonidoProvider>
        <TextReveal text="Olá mundo" />
      </SonidoProvider>
    );
    const html = renderToString(tree);
    expect(html).toContain("sn-reveal__word");

    const original = window.matchMedia;
    window.matchMedia = ((query: string) =>
      ({
        matches: query.includes("prefers-reduced-motion"),
        media: query,
        onchange: null,
        addEventListener: () => {},
        removeEventListener: () => {},
        addListener: () => {},
        removeListener: () => {},
        dispatchEvent: () => false,
      }) as MediaQueryList) as typeof window.matchMedia;

    const host = document.createElement("div");
    host.innerHTML = html;
    document.body.append(host);
    let root: ReturnType<typeof hydrateRoot> | undefined;
    try {
      await act(async () => {
        root = hydrateRoot(host, tree);
      });
      expect(host.textContent).toBe("Olá mundo");
    } finally {
      act(() => root?.unmount());
      host.remove();
      window.matchMedia = original;
    }
    expect(errors).not.toHaveBeenCalled();
  });
});

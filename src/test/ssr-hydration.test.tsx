import { act } from "@testing-library/react";
import * as React from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { transform } from "sucrase";
import { afterEach, describe, expect, it, vi } from "vitest";
import { z } from "zod";
import * as Sonido from "..";

// Todo exemplo da documentação precisa (1) renderizar no servidor, sem window nem document,
// e (2) hidratar no cliente sem aviso: é o que quem usa Next.js ou Remix executa.
const stories = import.meta.glob<{ default: { parameters?: { sonido?: { code: string } } } }>(
  "../stories/*.stories.tsx",
  { eager: true },
);

const pick = (o: object) => Object.entries(o).filter(([k]) => /^[A-Za-z_$][\w$]*$/.test(k) && k !== "default");
const scope = Object.fromEntries([["React", React], ...pick(React), ...pick(Sonido), ["Icon", () => null], ["z", z]]);

function toElement(code: string): React.ReactElement {
  let element: React.ReactElement | null = null;
  const js = transform(code, { transforms: ["jsx"], production: true }).code;
  new Function(...Object.keys(scope), "render", js)(...Object.values(scope), (el: React.ReactElement) => {
    element = el;
  });
  if (!element) throw new Error("o exemplo não chamou render()");
  return element;
}

/** Roda `fn` como num servidor Node: sem window, document nem navigator. */
function onServer<T>(fn: () => T): T {
  const saved = { window: globalThis.window, document: globalThis.document, navigator: globalThis.navigator };
  for (const k of Object.keys(saved)) Object.defineProperty(globalThis, k, { value: undefined, configurable: true });
  try {
    return fn();
  } finally {
    for (const [k, value] of Object.entries(saved)) Object.defineProperty(globalThis, k, { value, configurable: true });
  }
}

// O exemplo do ErrorBoundary lança de propósito no render; no servidor não existe fronteira de erro.
const THROWS_ON_PURPOSE = new Set(["ErrorBoundary"]);

describe("SSR e hidratação dos exemplos", () => {
  afterEach(() => vi.restoreAllMocks());
  const entries = Object.entries(stories);
  it("varre todos os exemplos", () => expect(entries.length).toBeGreaterThanOrEqual(67));

  for (const [file, mod] of entries) {
    const code = mod.default.parameters?.sonido?.code;
    const name = file.replace(/^.*\//, "").replace(".stories.tsx", "");
    if (!code || THROWS_ON_PURPOSE.has(name)) continue;
    it(`${name} renderiza no servidor e hidrata sem aviso`, async () => {
      vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(() => null);
      const errors = vi.spyOn(console, "error").mockImplementation(() => {});
      const html = onServer(() => renderToString(toElement(code)));
      const host = document.createElement("div");
      host.innerHTML = html;
      document.body.append(host);
      let root: ReturnType<typeof hydrateRoot> | undefined;
      await act(async () => {
        root = hydrateRoot(host, toElement(code));
      });
      const problems = errors.mock.calls.map((c) => String(c[0]).slice(0, 200));
      // Desmonta antes de sair: sem isso o React agenda trabalho que roda depois que o jsdom já foi desmontado.
      act(() => root?.unmount());
      host.remove();
      expect(problems).toEqual([]);
    });
  }
});

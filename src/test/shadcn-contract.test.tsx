import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { render } from "@testing-library/react";
import type { ReactElement } from "react";
import ts from "typescript";
import { describe, expect, it } from "vitest";
import { Badge, Card, EmptyState, Kbd, Pagination, ProgressBar, Skeleton, Spinner, Stat } from "../index";

// Contrato estilo shadcn: todo componente expõe `data-slot` na raiz, aceita `className` e repassa
// atributos HTML (id, data-*, aria-*, handlers) ao elemento raiz.
const COMP = join(import.meta.dirname, "../components");
// Sem DOM próprio: provedores de contexto.
// Sheet só repassa ao Dialog, que já declara data-slot.
const NO_DOM = new Set(["SonidoProvider", "ErrorBoundary", "Sheet"]);
// Delegam a outro componente que já declara o slot.
const DELEGATES = new Set(["MediaShelf"]);

describe("contrato data-slot", () => {
  it("todo componente com DOM declara data-slot", () => {
    const missing: string[] = [];
    for (const dir of readdirSync(COMP)) {
      if (NO_DOM.has(dir) || DELEGATES.has(dir)) continue;
      const files = readdirSync(join(COMP, dir)).filter(
        (f) => f.endsWith(".tsx") && !/\.(test|stories)\.|^icons/.test(f),
      );
      if (files.length && !files.some((f) => readFileSync(join(COMP, dir, f), "utf8").includes("data-slot")))
        missing.push(dir);
    }
    expect(missing).toEqual([]);
  });

  it("slots seguem kebab-case", () => {
    for (const dir of readdirSync(COMP)) {
      for (const f of readdirSync(join(COMP, dir)).filter((x) => x.endsWith(".tsx") && !/\.(test|stories)\./.test(x))) {
        const src = readFileSync(join(COMP, dir, f), "utf8");
        for (const m of src.matchAll(/data-slot="([^"]+)"/g)) expect(m[1]).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      }
    }
  });
});

describe("style de quem usa", () => {
  // `{...rest}` seguido de `style={{ ... }}` sem `rest.style` descarta calado o style do app.
  it("nenhum componente descarta o style recebido em rest", () => {
    const lost: string[] = [];
    const visit = (node: ts.Node, file: string, src: ts.SourceFile): void => {
      if (ts.isJsxAttributes(node)) {
        const spread = node.properties.findIndex(
          (p) => ts.isJsxSpreadAttribute(p) && /^rest$/.test(p.expression.getText(src)),
        );
        const style = node.properties.findIndex((p) => p.name?.getText(src) === "style");
        if (spread >= 0 && style > spread && !/\bstyle/.test(node.properties[style].getText(src).slice("style".length)))
          lost.push(`${file}:${src.getLineAndCharacterOfPosition(node.getStart(src)).line + 1}`);
      }
      ts.forEachChild(node, (child) => visit(child, file, src));
    };
    for (const dir of readdirSync(COMP))
      for (const f of readdirSync(join(COMP, dir)).filter((x) => x.endsWith(".tsx"))) {
        const text = readFileSync(join(COMP, dir, f), "utf8");
        const src = ts.createSourceFile(f, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
        visit(src, `${dir}/${f}`, src);
      }
    expect(lost).toEqual([]);
  });
});

describe("raiz repassa className e atributos", () => {
  const cases: Array<[string, ReactElement, string]> = [
    [
      "badge",
      <Badge key="a" data-x="1" className="extra">
        a
      </Badge>,
      "badge",
    ],
    [
      "card",
      <Card key="b" data-x="1" className="extra">
        a
      </Card>,
      "card",
    ],
    [
      "kbd",
      <Kbd key="c" data-x="1" className="extra">
        K
      </Kbd>,
      "kbd",
    ],
    ["skeleton", <Skeleton key="d" data-x="1" className="extra" />, "skeleton"],
    ["spinner", <Spinner key="e" data-x="1" className="extra" />, "spinner"],
    ["progress-bar", <ProgressBar key="f" value={40} label="p" data-x="1" className="extra" />, "progress-bar"],
    ["empty-state", <EmptyState key="g" title="t" data-x="1" className="extra" />, "empty-state"],
    ["stat", <Stat key="h" label="l" value={1} data-x="1" className="extra" />, "stat"],
    [
      "pagination",
      <Pagination key="i" page={1} pages={3} onChange={() => {}} data-x="1" className="extra" />,
      "pagination",
    ],
  ];
  it.each(cases)("%s", (_n, el, slot) => {
    const { container } = render(el);
    const root = container.querySelector(`[data-slot="${slot}"]`);
    expect(root).not.toBeNull();
    expect(root?.getAttribute("data-x")).toBe("1");
    expect(root?.classList.contains("extra")).toBe(true);
  });
});

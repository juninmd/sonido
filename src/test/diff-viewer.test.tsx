import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DiffViewer, diffTotals, parseUnifiedDiff, SonidoProvider } from "..";

const sample = `diff --git a/src/utils/prazo.ts b/src/utils/prazo.ts
index 3f2a1c0..8e4b7d2 100644
--- a/src/utils/prazo.ts
+++ b/src/utils/prazo.ts
@@ -1,4 +1,3 @@
 export function diasUteis(inicio: Date, fim: Date): number {
-  const dias = Math.round((fim.getTime() - inicio.getTime()) / 86400000);
-  return dias;
+  return Math.max(0, Math.round((fim.getTime() - inicio.getTime()) / 86400000));
 }
diff --git a/src/test/prazo.test.ts b/src/test/prazo.test.ts
new file mode 100644
--- /dev/null
+++ b/src/test/prazo.test.ts
@@ -0,0 +1,2 @@
+import { diasUteis } from "../utils/prazo";
+export const total = diasUteis(new Date(), new Date());
`;

describe("parseUnifiedDiff", () => {
  it("interpreta arquivos, hunks, numeração e contagens", () => {
    const files = parseUnifiedDiff(sample);
    expect(files).toHaveLength(2);
    expect(files[0].path).toBe("src/utils/prazo.ts");
    expect(files[0].oldPath).toBe("src/utils/prazo.ts");
    expect(files[0].newPath).toBe("src/utils/prazo.ts");
    expect(files[0].additions).toBe(1);
    expect(files[0].deletions).toBe(2);
    expect(files[0].hunks[0].header).toBe("@@ -1,4 +1,3 @@");
    expect(files[0].hunks[0].lines.map((l) => [l.kind, l.oldNumber, l.newNumber])).toEqual([
      ["context", 1, 1],
      ["del", 2, undefined],
      ["del", 3, undefined],
      ["add", undefined, 2],
      ["context", 4, 3],
    ]);
    expect(files[1].path).toBe("src/test/prazo.test.ts");
    expect(files[1].oldPath).toBeUndefined();
    expect(files[1].newPath).toBe("src/test/prazo.test.ts");
    expect(files[1].additions).toBe(2);
    expect(files[1].deletions).toBe(0);
    expect(diffTotals(files)).toEqual({ additions: 3, deletions: 2, files: 2 });
  });

  it("lida com CRLF, contagem omitida, newline final e arquivo removido", () => {
    const removed = [
      "--- a/velho.txt",
      "+++ /dev/null",
      "@@ -1 +0,0 @@",
      "-adeus",
      "\\ No newline at end of file",
      "",
    ].join("\r\n");
    const files = parseUnifiedDiff(removed);
    expect(files).toHaveLength(1);
    expect(files[0].path).toBe("velho.txt");
    expect(files[0].newPath).toBeUndefined();
    expect(files[0].deletions).toBe(1);
    expect(files[0].hunks[0].lines.map((l) => l.kind)).toEqual(["del", "meta"]);
    expect(files[0].hunks[0].lines[1].content).toBe("No newline at end of file");
  });

  it("marca binários e devolve lista vazia para entrada vazia", () => {
    expect(parseUnifiedDiff("")).toEqual([]);
    const files = parseUnifiedDiff("diff --git a/img.png b/img.png\nBinary files a/img.png and b/img.png differ\n");
    expect(files).toHaveLength(1);
    expect(files[0].path).toBe("img.png");
    expect(files[0].binary).toBe(true);
    expect(files[0].hunks).toEqual([]);
  });

  it("não confunde linha removida que começa com -- com novo cabeçalho", () => {
    const files = parseUnifiedDiff(
      ["--- a/a.sql", "+++ b/a.sql", "@@ -1,2 +1,1 @@", "--- comentário removido", " SELECT 1;"].join("\n"),
    );
    expect(files).toHaveLength(1);
    expect(files[0].deletions).toBe(1);
    expect(files[0].hunks[0].lines[0]).toMatchObject({ kind: "del", content: "-- comentário removido" });
  });
});

describe("DiffViewer", () => {
  it("mostra resumo, caminhos, estatísticas e linhas", () => {
    const { container } = render(<DiffViewer diff={sample} />);
    const root = screen.getByRole("group", { name: "Diferenças" });
    expect(root).toHaveAttribute("data-slot", "diff-viewer");
    expect(screen.getByText("2 arquivos alterados")).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "src/utils/prazo.ts" })).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "src/test/prazo.test.ts" })).toBeInTheDocument();
    expect(screen.getAllByText("3 adições").length).toBeGreaterThan(0);
    expect(screen.getAllByText("2 remoções").length).toBeGreaterThan(0);
    expect(container.querySelectorAll(".sn-diff__line--add")).toHaveLength(3);
    expect(container.querySelectorAll(".sn-diff__line--del")).toHaveLength(2);
    expect(container.querySelectorAll(".sn-diff__line--context")).toHaveLength(2);
    expect(screen.getAllByText("@@ -1,4 +1,3 @@").length).toBe(1);
    expect(
      screen.getByText("return Math.max(0, Math.round((fim.getTime() - inicio.getTime()) / 86400000));"),
    ).toBeInTheDocument();
  });

  it("renderiza diff como texto, sem interpretar HTML", () => {
    const diff = ["--- a/x.html", "+++ b/x.html", "@@ -1 +1 @@", "-<b>antes</b>", "+<script>alert(1)</script>"].join(
      "\n",
    );
    const { container } = render(<DiffViewer diff={diff} />);
    expect(container.querySelector("script")).toBeNull();
    expect(screen.getByText("<script>alert(1)</script>")).toBeInTheDocument();
  });

  it("mostra estados vazio, binário e repassa atributos", () => {
    const { rerender } = render(<DiffViewer diff="" label="Mudanças" className="extra" data-x="1" />);
    const root = screen.getByRole("group", { name: "Mudanças" });
    expect(root).toHaveClass("extra");
    expect(root).toHaveAttribute("data-x", "1");
    expect(screen.getByText("Sem diferenças para mostrar")).toBeInTheDocument();

    rerender(<DiffViewer diff={"diff --git a/a.png b/a.png\nBinary files a/a.png and b/a.png differ\n"} />);
    expect(screen.getByText("Arquivo binário alterado")).toBeInTheDocument();

    rerender(<DiffViewer diff={"diff --git a/novo.ts b/novo.ts\nnew file mode 100644\n"} />);
    expect(screen.getByText("Sem diferenças para mostrar")).toBeInTheDocument();
  });

  it("segue o idioma do provider", () => {
    render(
      <SonidoProvider locale="en-US">
        <DiffViewer diff={sample} />
      </SonidoProvider>,
    );
    expect(screen.getByRole("group", { name: "Differences" })).toBeInTheDocument();
    expect(screen.getByText("2 changed files")).toBeInTheDocument();
    expect(screen.getAllByText("3 additions").length).toBeGreaterThan(0);
    expect(screen.getAllByText("2 deletions").length).toBeGreaterThan(0);
  });
});

import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ForceGraph } from "..";

describe("ForceGraph: alternativa em texto", () => {
  it("lista cada nó com grupo e vizinhos quando não há onNodeClick", () => {
    render(
      <ForceGraph
        label="Correlações"
        nodes={[
          { id: "a", label: "Alfa", group: "G1" },
          { id: "b", label: "Beta", group: "G2" },
          { id: "c", label: "Gama" },
        ]}
        edges={[{ source: "a", target: "b", weight: 0.9 }]}
      />,
    );
    const items = screen.getAllByRole("listitem").map((li) => li.textContent);
    expect(items).toContain("Alfa (G1): Beta");
    expect(items).toContain("Beta (G2): Alfa");
    expect(items).toContain("Gama");
  });
});

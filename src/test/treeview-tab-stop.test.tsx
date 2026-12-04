import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TreeView, type TreeViewItem } from "../components/TreeView";

const items: TreeViewItem[] = [
  { id: "a", label: "Alfa", children: [{ id: "a1", label: "Um" }] },
  { id: "b", label: "Beta" },
];

function tabStops(container: HTMLElement) {
  return [...container.querySelectorAll<HTMLElement>("[role='treeitem']")].filter((el) => el.tabIndex === 0);
}

describe("TreeView ponto de tabulação", () => {
  it("com selected em pai fechado, o primeiro item visível fica no Tab", () => {
    const { container } = render(<TreeView label="Árvore" items={items} selected="a1" />);
    const stops = tabStops(container);
    expect(stops).toHaveLength(1);
    expect(stops[0]).toHaveTextContent("Alfa");
  });

  it("se o item focado some da lista, o primeiro visível assume o Tab", () => {
    const { container, rerender } = render(<TreeView label="Árvore" items={items} selected="b" />);
    expect(tabStops(container)[0]).toHaveTextContent("Beta");
    rerender(<TreeView label="Árvore" items={[items[0]]} selected="b" />);
    const stops = tabStops(container);
    expect(stops).toHaveLength(1);
    expect(stops[0]).toHaveTextContent("Alfa");
  });
});

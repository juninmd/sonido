import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Pagination, pageRange } from "../components/Pagination/Pagination";

describe("pageRange", () => {
  it("mostra a página escondida em vez de reticências que cobrem uma só página", () => {
    expect(pageRange(4, 20)).toEqual([1, 2, 3, 4, 5, "…", 20]);
    expect(pageRange(17, 20)).toEqual([1, "…", 16, 17, 18, 19, 20]);
  });

  it("mantém reticências quando escondem duas páginas ou mais", () => {
    expect(pageRange(6, 20)).toEqual([1, "…", 5, 6, 7, "…", 20]);
    expect(pageRange(1, 20)).toEqual([1, 2, "…", 20]);
  });

  it("cobre poucas páginas sem reticências", () => {
    expect(pageRange(1, 1)).toEqual([1]);
    expect(pageRange(2, 3)).toEqual([1, 2, 3]);
    expect(pageRange(3, 5)).toEqual([1, 2, 3, 4, 5]);
  });

  it("não inventa a página 1 quando não há páginas", () => {
    expect(pageRange(1, 0)).toEqual([]);
  });

  it("lista vazia ou de uma página não renderiza controles", () => {
    const { container, rerender } = render(<Pagination page={1} pages={0} onChange={() => {}} />);
    expect(container.querySelector('[data-slot="pagination"]')).toBeNull();
    rerender(<Pagination page={1} pages={1} onChange={() => {}} />);
    expect(container.querySelector('[data-slot="pagination"]')).toBeNull();
    expect(screen.queryByRole("button")).toBeNull();
  });
});

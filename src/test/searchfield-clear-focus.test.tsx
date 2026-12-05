import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { SearchField } from "../components/SearchField";

function Busca() {
  const [q, setQ] = useState("alfa");
  return <SearchField label="Buscar" value={q} onChange={setQ} />;
}

describe("SearchField limpar", () => {
  it("o botão limpar devolve o foco ao campo", () => {
    render(<Busca />);
    const campo = screen.getByRole("searchbox", { name: "Buscar" });
    const limpar = screen.getByRole("button", { name: "Limpar busca" });
    limpar.focus();
    fireEvent.click(limpar);
    expect(screen.queryByRole("button", { name: "Limpar busca" })).toBeNull();
    expect(campo).toHaveValue("");
    expect(document.activeElement).toBe(campo);
  });
});

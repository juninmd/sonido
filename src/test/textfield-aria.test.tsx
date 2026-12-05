import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TextField } from "../components/TextField";

describe("TextField aria do consumidor", () => {
  it("preserva aria-describedby do consumidor junto com a dica", () => {
    render(<TextField label="Nome" hint="Como aparece no recibo" aria-describedby="ajuda-externa" />);
    const campo = screen.getByRole("textbox", { name: "Nome" });
    const ids = (campo.getAttribute("aria-describedby") ?? "").split(" ");
    expect(ids).toContain("ajuda-externa");
    expect(ids).toHaveLength(2);
    const msg = document.getElementById(ids.find((i) => i !== "ajuda-externa") as string);
    expect(msg).toHaveTextContent("Como aparece no recibo");
  });

  it("erro marca aria-invalid e o consumidor pode sobrescrever", () => {
    const { unmount } = render(<TextField label="Nome" error="Obrigatório" />);
    expect(screen.getByRole("textbox", { name: "Nome" })).toHaveAttribute("aria-invalid", "true");
    unmount();
    render(<TextField label="Nome" error="Obrigatório" aria-invalid={false} />);
    expect(screen.getByRole("textbox", { name: "Nome" })).toHaveAttribute("aria-invalid", "false");
  });
});

import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SkipLink, SonidoProvider } from "..";

describe("SkipLink", () => {
  it("por padrão aponta para #conteudo com o texto do idioma", () => {
    render(<SkipLink />);
    const link = screen.getByRole("link", { name: "Pular para o conteúdo" });
    expect(link.getAttribute("href")).toBe("#conteudo");
    expect(link.classList.contains("sn-skip-link")).toBe(true);
  });

  it("aceita destino e texto próprios", () => {
    render(<SkipLink href="#principal">Ir ao miolo</SkipLink>);
    const link = screen.getByRole("link", { name: "Ir ao miolo" });
    expect(link.getAttribute("href")).toBe("#principal");
  });

  it("segue o locale do provedor", () => {
    render(
      <SonidoProvider locale="en-US">
        <SkipLink />
      </SonidoProvider>,
    );
    expect(screen.getByRole("link", { name: "Skip to content" })).toBeTruthy();
  });
});

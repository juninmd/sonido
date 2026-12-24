import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ErrorSummary, SonidoProvider } from "..";

const errors = [
  { fieldId: "nome", label: "Nome", message: "Informe seu nome." },
  { fieldId: "email", message: "Digite um e-mail válido." },
];

describe("ErrorSummary", () => {
  it("não renderiza nada sem erros", () => {
    const { container } = render(<ErrorSummary errors={[]} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("lista os erros com título no singular e no plural", () => {
    const { rerender } = render(<ErrorSummary errors={[errors[0]]} />);
    expect(screen.getByRole("alert", { name: "Há 1 campo com erro" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Nome: Informe seu nome." })).toHaveAttribute("href", "#nome");
    expect(screen.getByRole("link", { name: "Nome: Informe seu nome." })).toHaveTextContent("Nome: Informe seu nome.");

    rerender(<ErrorSummary errors={errors} />);
    const summary = screen.getByRole("alert", { name: "Há 2 campos com erro" });
    expect(summary).toHaveAttribute("data-slot", "error-summary");
    expect(summary).toHaveAttribute("tabindex", "-1");
    expect(screen.getByRole("link", { name: "Digite um e-mail válido." })).toHaveAttribute("href", "#email");
  });

  it("foca o resumo ao aparecer com erros sem roubar o foco depois", () => {
    const { rerender, container } = render(<ErrorSummary errors={[]} />);
    const button = document.createElement("button");
    container.append(button);
    button.focus();
    expect(button).toHaveFocus();

    rerender(<ErrorSummary errors={[errors[0]]} />);
    const summary = screen.getByRole("alert");
    expect(summary).toHaveFocus();

    button.focus();
    rerender(<ErrorSummary errors={errors} />);
    expect(button).toHaveFocus();
  });

  it("leva o foco ao campo clicado e avisa com o item", () => {
    const onFieldFocus = vi.fn();
    render(
      <>
        <ErrorSummary errors={errors} onFieldFocus={onFieldFocus} />
        <input id="email" aria-label="E-mail" />
      </>,
    );
    const link = screen.getByRole("link", { name: "Digite um e-mail válido." });
    fireEvent.click(link);
    expect(screen.getByLabelText("E-mail")).toHaveFocus();
    expect(onFieldFocus).toHaveBeenCalledWith(errors[1]);
  });

  it("segue o idioma do provider e aceita título e classe próprios", () => {
    const { rerender } = render(
      <SonidoProvider locale="en-US">
        <ErrorSummary errors={errors} className="extra" />
      </SonidoProvider>,
    );
    expect(screen.getByRole("alert", { name: "There are 2 fields with an error" })).toHaveClass("extra");

    rerender(
      <SonidoProvider locale="es-AR">
        <ErrorSummary errors={errors} title="Revisa el formulario" />
      </SonidoProvider>,
    );
    expect(screen.getByRole("alert", { name: "Revisa el formulario" })).toBeInTheDocument();
  });
});

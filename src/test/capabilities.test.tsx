import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Alert, Badge, Checkbox, Switch, TextField } from "../index";

describe("capacidades novas (sem quebrar a API)", () => {
  it("Alert com onDismiss mostra botão Fechar acessível e chama o pai", () => {
    const onDismiss = vi.fn();
    render(<Alert title="Salvo" onDismiss={onDismiss} />);
    fireEvent.click(screen.getByRole("button", { name: "Fechar" }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Fechar" }).getAttribute("type")).toBe("button");
  });

  it("Alert sem onDismiss não renderiza botão", () => {
    render(<Alert title="Salvo" />);
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("Alert aceita icon no lugar do ícone padrão", () => {
    render(<Alert title="Ok" icon={<span data-testid="ico" />} />);
    expect(screen.getByTestId("ico")).toBeTruthy();
  });

  it("Badge aceita icon antes do texto", () => {
    render(<Badge icon={<span data-testid="bi" />}>4.8</Badge>);
    expect(screen.getByTestId("bi")).toBeTruthy();
    expect(screen.getByText("4.8")).toBeTruthy();
  });

  it("TextField aceita iconEnd decorativo", () => {
    const { container } = render(<TextField label="Nome" iconEnd={<span data-testid="ie" />} />);
    expect(screen.getByTestId("ie").closest(".sn-field__icon--end")?.getAttribute("aria-hidden")).toBe("true");
    expect(container.querySelector("input")).toBeTruthy();
  });

  it("Switch sem checked mantém estado interno (não controlado)", () => {
    const onChange = vi.fn();
    render(<Switch defaultChecked label="Som" onChange={onChange} />);
    const sw = screen.getByRole("switch", { name: "Som" });
    expect(sw.getAttribute("aria-checked")).toBe("true");
    fireEvent.click(sw);
    expect(sw.getAttribute("aria-checked")).toBe("false");
    expect(onChange).toHaveBeenCalledWith(false);
  });

  it("Switch controlado ignora o clique interno", () => {
    render(<Switch checked={false} onChange={() => {}} label="Som" />);
    const sw = screen.getByRole("switch", { name: "Som" });
    fireEvent.click(sw);
    expect(sw.getAttribute("aria-checked")).toBe("false");
  });

  it("Checkbox sem checked alterna sozinho", () => {
    render(<Checkbox label="Aceito" />);
    const cb = screen.getByRole("checkbox", { name: "Aceito" }) as HTMLInputElement;
    expect(cb.checked).toBe(false);
    fireEvent.click(cb);
    expect(cb.checked).toBe(true);
  });
});

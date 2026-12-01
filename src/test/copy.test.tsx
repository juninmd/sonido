import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { PixCard, ThemeGenerator } from "..";

const clipboard = (writeText: () => Promise<void>) => {
  Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: vi.fn(writeText) } });
};

const pix = { pixKey: "financeiro@loja.com.br", name: "Loja do Antonio", city: "SAO PAULO" };

afterEach(() => {
  Object.defineProperty(navigator, "clipboard", { configurable: true, value: undefined });
});

describe("cópia para a área de transferência", () => {
  it("só confirma depois que a escrita termina", async () => {
    clipboard(() => Promise.resolve());
    const onCopy = vi.fn();
    render(<PixCard {...pix} onCopy={onCopy} />);
    fireEvent.click(screen.getByRole("button", { name: "Copiar" }));
    expect(await screen.findByRole("button", { name: "Copiado" })).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Copiado");
    expect(onCopy).toHaveBeenCalledOnce();
  });

  it("avisa a falha e não chama onCopy quando a área de transferência recusa", async () => {
    clipboard(() => Promise.reject(new Error("permissão negada")));
    const onCopy = vi.fn();
    render(<PixCard {...pix} onCopy={onCopy} />);
    fireEvent.click(screen.getByRole("button", { name: "Copiar" }));
    await waitFor(() => expect(screen.getByText("Não foi possível copiar")).toBeInTheDocument());
    expect(screen.getByRole("button", { name: "Copiar" })).toBeInTheDocument();
    expect(onCopy).not.toHaveBeenCalled();
  });

  it("o gerador de tema usa o mesmo estado real", async () => {
    clipboard(() => Promise.reject(new Error("sem permissão")));
    render(<ThemeGenerator />);
    fireEvent.click(screen.getByRole("button", { name: "Copiar" }));
    await waitFor(() => expect(screen.getByText("Não foi possível copiar")).toBeInTheDocument());
    expect(screen.getByRole("button", { name: "Copiar" })).toBeInTheDocument();
  });
});

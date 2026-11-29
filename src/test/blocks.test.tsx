/// <reference types="node" />

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CheckoutPix, Dashboard, Login, Settings } from "../../blocks";
import manifest from "../../blocks/blocks.json";

describe("blocos", () => {
  it("o manifesto lista cada bloco, e cada arquivo exporta o componente certo", () => {
    for (const b of manifest.blocks) {
      const src = readFileSync(join(import.meta.dirname, "../../blocks", b.file), "utf8");
      expect(src).toContain(`export function ${b.export}(`);
      // Bloco copiável: só importa do pacote público, do React e dos arquivos compartilhados.
      const from = [...src.matchAll(/from "([^"]+)"/g)].map((m) => m[1]);
      for (const f of from) expect(["@juninmd/sonido", "react", "./icons"]).toContain(f);
    }
  });

  it("Painel mostra indicadores e os pedidos", () => {
    render(<Dashboard />);
    expect(screen.getByRole("heading", { level: 1, name: "Vendas da semana" })).toBeInTheDocument();
    expect(screen.getByText("Ana Souza")).toBeInTheDocument();
    expect(screen.getByText("Receita")).toBeInTheDocument();
  });

  it("Entrar valida no envio e só chama onSubmit com dados válidos", async () => {
    const onSubmit = vi.fn();
    render(<Login onSubmit={onSubmit} />);
    fireEvent.click(screen.getByRole("button", { name: "Entrar" }));
    expect(await screen.findByText("Digite um e-mail válido.")).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
    fireEvent.change(screen.getByLabelText("E-mail"), { target: { value: "ana@exemplo.com" } });
    fireEvent.change(screen.getByLabelText("Senha"), { target: { value: "segredo123" } });
    fireEvent.click(screen.getByRole("button", { name: "Entrar" }));
    await waitFor(() =>
      expect(onSubmit).toHaveBeenCalledWith({ email: "ana@exemplo.com", password: "segredo123", remember: true }),
    );
  });

  it("Checkout bloqueia CPF inválido e gera o Pix com o total", () => {
    const onPaid = vi.fn();
    render(<CheckoutPix onPaid={onPaid} />);
    fireEvent.change(screen.getByLabelText("Nome completo"), { target: { value: "Ana Souza" } });
    fireEvent.change(screen.getByLabelText("CPF"), { target: { value: "11111111111" } });
    fireEvent.click(screen.getByRole("button", { name: "Continuar para o Pix" }));
    expect(screen.getByText("CPF inválido.")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("CPF"), { target: { value: "12345678909" } });
    fireEvent.click(screen.getByRole("button", { name: "Continuar para o Pix" }));
    // 2 × 89,90 + 49,90 + 19,90 = 249,60, no campo 54 do BR Code.
    expect(document.body.textContent).toContain("5406249.60");
    fireEvent.click(screen.getByRole("button", { name: "Já paguei" }));
    expect(onPaid).toHaveBeenCalledWith({ name: "Ana Souza", cpf: "12345678909" });
    expect(screen.getByText("Pagamento confirmado")).toBeInTheDocument();
  });

  it("Configurações troca de aba e salva o perfil", () => {
    const onSave = vi.fn();
    render(<Settings onSave={onSave} />);
    fireEvent.click(screen.getByRole("button", { name: "Salvar perfil" }));
    expect(onSave).toHaveBeenCalledWith({ name: "Antonia Lima", email: "antonia@exemplo.com", language: "pt-BR" });
    fireEvent.click(screen.getByRole("tab", { name: "Notificações" }));
    expect(screen.getByRole("switch", { name: /Push no celular/ })).toBeInTheDocument();
  });
});

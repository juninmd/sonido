/// <reference types="node" />

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  AppShell,
  CheckoutPix,
  Customers,
  Dashboard,
  DataTableRecipe,
  Login,
  NotFound,
  Pricing,
  Settings,
} from "../../blocks";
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
    expect(screen.getByText("Receita da semana")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Sábado foi o melhor dia" })).toBeInTheDocument();
  });

  it("Casca do app marca o link atual, navega no cliente e tem um só <main>", () => {
    const onNavigate = vi.fn();
    render(
      <AppShell
        brand="Loja"
        current="/clientes/42"
        onNavigate={onNavigate}
        links={[
          { href: "/", label: "Início" },
          { href: "/clientes", label: "Clientes" },
        ]}
      >
        <Dashboard nav={false} />
        <NotFound embedded />
      </AppShell>,
    );
    const nav = screen.getByRole("complementary", { name: "Navegação principal" });
    expect(within(nav).getByRole("link", { name: "Clientes" })).toHaveAttribute("aria-current", "page");
    expect(within(nav).getByRole("link", { name: "Início" })).not.toHaveAttribute("aria-current");
    fireEvent.click(within(nav).getByRole("link", { name: "Início" }));
    expect(onNavigate).toHaveBeenCalledWith("/");
    // Ctrl+clique abre em nova aba: não passa pelo roteador.
    fireEvent.click(within(nav).getByRole("link", { name: "Início" }), { ctrlKey: true });
    expect(onNavigate).toHaveBeenCalledTimes(1);
    expect(screen.getAllByRole("main")).toHaveLength(1);
    // Dentro da casca, o painel não traz a navegação própria.
    expect(screen.queryByRole("navigation", { name: "Navegação principal" })).toBeNull();
  });

  it("Painel mostra o erro dos pedidos e tenta de novo", () => {
    const onRetry = vi.fn();
    render(<Dashboard status="error" onRetry={onRetry} />);
    fireEvent.click(screen.getByRole("button", { name: "Tentar de novo" }));
    expect(onRetry).toHaveBeenCalled();
  });

  it("Clientes mostra o erro da carga", () => {
    render(<Customers status="error" />);
    expect(screen.getByText(/A lista de clientes não carregou/)).toBeInTheDocument();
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

  it("Painel tem barra de navegação inferior que marca a página atual", () => {
    render(<Dashboard />);
    const nav = screen.getByRole("navigation", { name: "Navegação principal" });
    const orders = within(nav).getByRole("button", { name: "Pedidos" });
    fireEvent.click(orders);
    expect(orders).toHaveAttribute("aria-current", "page");
  });

  it("Clientes busca sem acento, filtra por plano, pagina e mostra o estado vazio", () => {
    render(<Customers />);
    expect(screen.getByText("1–6 de 14")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Página 2" }));
    expect(screen.getByText("7–12 de 14")).toBeInTheDocument();
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "fabio" } });
    expect(screen.getByText("Fábio Nunes")).toBeInTheDocument();
    expect(screen.getByText("1–1 de 1")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /^Empresa/ }));
    expect(screen.getByRole("heading", { name: "Nenhum cliente encontrado" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Limpar filtros" }));
    expect(screen.getByText("1–6 de 14")).toBeInTheDocument();
  });

  it("Preços troca para anual com desconto e informa o plano escolhido", () => {
    const onChoose = vi.fn();
    render(<Pricing onChoose={onChoose} />);
    expect(screen.getByText("R$ 49,90")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("tab", { name: /Anual/ }));
    expect(screen.getByText("R$ 39,92")).toBeInTheDocument();
    expect(screen.getByText("R$ 479,04 cobrados por ano")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Assinar o Pro" }));
    expect(onChoose).toHaveBeenCalledWith(expect.objectContaining({ name: "Pro" }), "yearly");
  });

  it("404 mostra o endereço e os caminhos de volta", () => {
    const onBack = vi.fn();
    render(<NotFound path="/x" onBack={onBack} />);
    expect(screen.getByRole("heading", { level: 1, name: "Esta página não existe" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Ir para o início" })).toHaveAttribute("href", "/");
    fireEvent.click(screen.getByRole("button", { name: "Voltar" }));
    expect(onBack).toHaveBeenCalled();
  });

  it("Clientes sem dados distingue estado vazio real de busca sem resultado", () => {
    const onAdd = vi.fn();
    render(<Customers customers={[]} onAdd={onAdd} />);
    expect(screen.getByRole("heading", { name: "Nenhum cliente cadastrado" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Limpar filtros" })).not.toBeInTheDocument();
    fireEvent.click(screen.getAllByRole("button", { name: "Novo cliente" })[1]);
    expect(onAdd).toHaveBeenCalled();
  });

  it("DataTableRecipe suporta vazio sem dados, carregando e erro com tentar de novo", () => {
    const { rerender } = render(<DataTableRecipe rows={[]} />);
    expect(screen.getByText("Nenhum componente cadastrado.")).toBeInTheDocument();
    expect(screen.queryByText(/Nada com “”/)).not.toBeInTheDocument();

    rerender(<DataTableRecipe status="loading" />);
    expect(screen.getByRole("status")).toBeInTheDocument();

    const onRetry = vi.fn();
    rerender(<DataTableRecipe status="error" onRetry={onRetry} />);
    fireEvent.click(screen.getByRole("button", { name: "Tentar de novo" }));
    expect(onRetry).toHaveBeenCalled();
  });

  it("Painel trata semana e pedidos vazios sem título quebrado ou variação falsa", () => {
    render(<Dashboard week={[]} orders={[]} />);
    expect(screen.queryByText(/foi o melhor dia/)).not.toBeInTheDocument();
    expect(screen.getByText("Sem dados na semana")).toBeInTheDocument();
    expect(screen.getByText("Sem vendas registradas")).toBeInTheDocument();
    expect(screen.getByText("Nenhum pedido nesta semana")).toBeInTheDocument();
  });
});

describe("Painel: variação e erro sem texto fixo", () => {
  it("mostra a variação da receita contra a semana anterior, para cima e para baixo", () => {
    const { unmount } = render(
      <Dashboard week={[{ label: "Seg", value: 1200 }]} previousWeek={[{ label: "Seg", value: 1000 }]} />,
    );
    expect(screen.getByText("20% acima da semana passada")).toBeInTheDocument();
    unmount();
    render(<Dashboard week={[{ label: "Seg", value: 800 }]} previousWeek={[{ label: "Seg", value: 1000 }]} />);
    expect(screen.getByText("20% abaixo da semana passada")).toBeInTheDocument();
    expect(screen.queryByText(/acima da semana passada/)).not.toBeInTheDocument();
  });

  it("sem a semana anterior não inventa variação", () => {
    render(<Dashboard />);
    expect(screen.queryByText(/semana passada/)).not.toBeInTheDocument();
  });

  it("a mensagem de erro não cita horário fixo", () => {
    render(<Dashboard status="error" onRetry={() => {}} />);
    expect(screen.getByText(/A conexão com a loja caiu\./)).toBeInTheDocument();
    expect(screen.queryByText(/14h32/)).not.toBeInTheDocument();
  });
});

describe("Checkout Pix: confirmação do pagamento", () => {
  function goToPix(props: Parameters<typeof CheckoutPix>[0]) {
    render(<CheckoutPix {...props} />);
    fireEvent.change(screen.getByLabelText("Nome completo"), { target: { value: "Ana Souza" } });
    fireEvent.change(screen.getByLabelText("CPF"), { target: { value: "12345678909" } });
    fireEvent.click(screen.getByRole("button", { name: "Continuar para o Pix" }));
  }

  it("com onConfirm, só mostra o sucesso depois de true", async () => {
    let resolve: (v: boolean) => void = () => {};
    const onConfirm = vi.fn(() => new Promise<boolean>((r) => (resolve = r)));
    const onPaid = vi.fn();
    goToPix({ onConfirm, onPaid });
    fireEvent.click(screen.getByRole("button", { name: "Já paguei" }));
    expect(screen.getByText("Aguardando confirmação")).toBeInTheDocument();
    expect(screen.queryByText("Pagamento confirmado")).not.toBeInTheDocument();
    expect(onPaid).not.toHaveBeenCalled();
    resolve(true);
    expect(await screen.findByText("Pagamento confirmado")).toBeInTheDocument();
    expect(onConfirm).toHaveBeenCalledWith({ name: "Ana Souza", cpf: "12345678909" });
    expect(onPaid).toHaveBeenCalledWith({ name: "Ana Souza", cpf: "12345678909" });
  });

  it("com onConfirm que responde false, não mostra sucesso e avisa", async () => {
    const onPaid = vi.fn();
    goToPix({ onConfirm: () => false, onPaid });
    fireEvent.click(screen.getByRole("button", { name: "Já paguei" }));
    expect(await screen.findByText("Ainda não recebemos o Pix")).toBeInTheDocument();
    expect(screen.queryByText("Pagamento confirmado")).not.toBeInTheDocument();
    expect(onPaid).not.toHaveBeenCalled();
  });

  it("com onConfirm que falha, não mostra sucesso", async () => {
    goToPix({
      onConfirm: () => {
        throw new Error("offline");
      },
    });
    fireEvent.click(screen.getByRole("button", { name: "Já paguei" }));
    expect(await screen.findByText("Não conseguimos verificar agora")).toBeInTheDocument();
    expect(screen.queryByText("Pagamento confirmado")).not.toBeInTheDocument();
  });

  it("sem onConfirm, mantém o comportamento anterior (confirma no clique)", () => {
    goToPix({});
    fireEvent.click(screen.getByRole("button", { name: "Já paguei" }));
    expect(screen.getByText("Pagamento confirmado")).toBeInTheDocument();
  });
});

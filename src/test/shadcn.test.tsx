/// <reference types="node" />
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { z } from "zod";
import { DataTableRecipe } from "../../blocks";
import { oklchToHexCss } from "../../scripts/lib/oklch.mjs";
import {
  AreaChart,
  Button,
  Card,
  Checkbox,
  CommandPalette,
  Dialog,
  DonutChart,
  Drawer,
  Form,
  fuzzyMatch,
  GroupedBarChart,
  Sidebar,
  SidebarProvider,
  Slot,
  TextField,
  THEME_BASES,
  ThemeEditor,
  ToastProvider,
  themeEditorCss,
  useForm,
  useSidebar,
  useToast,
} from "..";

HTMLDialogElement.prototype.showModal ??= function (this: HTMLDialogElement) {
  this.setAttribute("open", "");
};
HTMLDialogElement.prototype.close ??= function (this: HTMLDialogElement) {
  this.removeAttribute("open");
};

describe("asChild e Slot", () => {
  it("Button asChild vira o filho, com as classes e o conteúdo do botão", () => {
    render(
      <Button asChild variant="secondary">
        <a href="/docs">Docs</a>
      </Button>,
    );
    const link = screen.getByRole("link", { name: "Docs" });
    expect(link).toHaveClass("sn-button", "sn-button--secondary");
    expect(link).toHaveAttribute("href", "/docs");
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("Slot encadeia handlers (filho primeiro) e soma classes", () => {
    const order: string[] = [];
    render(
      <Slot className="a" onClick={() => order.push("slot")}>
        <button type="button" className="b" onClick={() => order.push("filho")}>
          ok
        </button>
      </Slot>,
    );
    const b = screen.getByRole("button");
    expect(b).toHaveClass("a", "b");
    fireEvent.click(b);
    expect(order).toEqual(["filho", "slot"]);
  });
});

describe("componentes em partes", () => {
  it("Card monta só as partes usadas", () => {
    const { container } = render(
      <Card>
        <Card.Header>
          <Card.Title>Plano Pro</Card.Title>
          <Card.Description>Para quem lança toda semana.</Card.Description>
        </Card.Header>
        <Card.Footer>rodapé</Card.Footer>
      </Card>,
    );
    expect(screen.getByRole("heading", { name: "Plano Pro" })).toBeInTheDocument();
    expect(container.querySelector(".sn-card__desc")).toHaveTextContent("Para quem lança");
    expect(container.querySelector(".sn-card__body")).toBeNull();
  });

  it("Dialog em partes: Trigger asChild abre, Close asChild fecha, título rotula", () => {
    render(
      <Dialog>
        <Dialog.Trigger asChild>
          <Button>Excluir</Button>
        </Dialog.Trigger>
        <Dialog.Content>
          <Dialog.Header>
            <Dialog.Title>Excluir projeto?</Dialog.Title>
          </Dialog.Header>
          <Dialog.Footer>
            <Dialog.Close asChild>
              <Button variant="ghost">Cancelar</Button>
            </Dialog.Close>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog>,
    );
    const trigger = screen.getByRole("button", { name: "Excluir" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    const dlg = document.querySelector("dialog") as HTMLDialogElement;
    expect(dlg).toHaveAttribute("open");
    expect(dlg).toHaveAccessibleName("Excluir projeto?");
    fireEvent.click(within(dlg).getByRole("button", { name: "Cancelar" }));
    expect(dlg).not.toHaveAttribute("open");
  });
});

describe("CommandPalette", () => {
  it("busca difusa acha por iniciais, ordena e destaca as letras", () => {
    expect(fuzzyMatch("tdd", "Tabela de dados")).not.toBeNull();
    expect(fuzzyMatch("xyz", "Tabela de dados")).toBeNull();
    expect(fuzzyMatch("drac", "Tema Drácula")).not.toBeNull();
    const commands = [
      { id: "a", label: "Disparar toast de sucesso", run: () => {} },
      { id: "b", label: "Tema Drácula", run: () => {} },
    ];
    render(<CommandPalette open onClose={() => {}} commands={commands} />);
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "drac" } });
    const opts = screen.getAllByRole("option");
    expect(opts[0]).toHaveTextContent("Tema Drácula");
    expect(opts[0].querySelector("mark")).not.toBeNull();
  });

  it("mostra o atalho do comando", () => {
    render(
      <CommandPalette
        open
        onClose={() => {}}
        commands={[{ id: "s", label: "Sidebar", shortcut: ["Ctrl", "B"], run: () => {} }]}
      />,
    );
    expect(screen.getByRole("option")).toHaveTextContent("CtrlB");
  });
});

describe("Sidebar", () => {
  function State() {
    const s = useSidebar();
    return <output>{s.collapsed ? "recolhida" : "aberta"}</output>;
  }
  it("recolhe com o Trigger e com Ctrl+B; item ativo marca aria-current", () => {
    render(
      <SidebarProvider>
        <Sidebar>
          <Sidebar.Content>
            <Sidebar.Group label="Menu">
              <Sidebar.Item href="#a" active>
                Início
              </Sidebar.Item>
              <Sidebar.Item href="#b" badge={3}>
                Toasts
              </Sidebar.Item>
            </Sidebar.Group>
          </Sidebar.Content>
        </Sidebar>
        <Sidebar.Inset>
          <Sidebar.Trigger />
          <State />
        </Sidebar.Inset>
      </SidebarProvider>,
    );
    expect(screen.getByRole("link", { name: "Início" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("complementary", { name: "Barra lateral" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Mostrar ou recolher a barra lateral" }));
    expect(screen.getByText("recolhida")).toBeInTheDocument();
    fireEvent.keyDown(window, { key: "b", ctrlKey: true });
    expect(screen.getByText("aberta")).toBeInTheDocument();
  });
});

describe("Toasts empilhados", () => {
  function Fire({ fn }: { fn: (t: ReturnType<typeof useToast>) => void }) {
    const t = useToast();
    return (
      <button type="button" onClick={() => fn(t)}>
        disparar
      </button>
    );
  }
  it("esconde além de visibleToasts e abre a pilha no hover", () => {
    render(
      <ToastProvider visibleToasts={2}>
        <Fire
          fn={(t) => {
            t.success("um");
            t.error("dois");
            t.info("três");
          }}
        />
      </ToastProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "disparar" }));
    const region = screen.getByRole("region", { name: "Notificações" });
    const hidden = region.querySelectorAll("[data-hidden]");
    expect(hidden).toHaveLength(1);
    expect(hidden[0]).toHaveTextContent("um");
    fireEvent.mouseEnter(region);
    expect(region).toHaveClass("sn-toasts--open");
    expect(region.querySelectorAll("[data-hidden]")).toHaveLength(0);
  });

  it("toast.promise troca carregando por sucesso", async () => {
    let ok: (v: number) => void = () => {};
    render(
      <ToastProvider>
        <Fire
          fn={(t) => {
            t.promise(new Promise<number>((r) => (ok = r)), {
              loading: "Enviando…",
              success: (n) => `Enviado: ${n}`,
              error: "Falhou",
            });
          }}
        />
      </ToastProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "disparar" }));
    expect(screen.getByText("Enviando…")).toBeInTheDocument();
    await act(async () => ok(97));
    expect(await screen.findByText("Enviado: 97")).toBeInTheDocument();
    expect(screen.queryByText("Enviando…")).toBeNull();
  });
});

describe("Drawer", () => {
  it("abre pelo Trigger, alterna parada pela alça e fecha pelo Close", () => {
    const onSnap = vi.fn();
    render(
      <Drawer onSnapChange={onSnap}>
        <Drawer.Trigger asChild>
          <Button>Opções</Button>
        </Drawer.Trigger>
        <Drawer.Content>
          <Drawer.Handle />
          <Drawer.Header>
            <Drawer.Title>Brasa lenta</Drawer.Title>
          </Drawer.Header>
          <Drawer.Close asChild>
            <Button variant="ghost">Fechar</Button>
          </Drawer.Close>
        </Drawer.Content>
      </Drawer>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Opções" }));
    const dlg = document.querySelector("dialog") as HTMLDialogElement;
    expect(dlg).toHaveAttribute("open");
    expect(dlg).toHaveAccessibleName("Brasa lenta");
    fireEvent.click(within(dlg).getByRole("button", { name: "Arraste para mudar o tamanho" }));
    expect(onSnap).toHaveBeenCalledWith(1);
    fireEvent.click(within(dlg).getByRole("button", { name: "Fechar" }));
    expect(dlg).not.toHaveAttribute("open");
  });

  it("arrastar pela alça muda de parada (a alça é botão, mas o arraste não pode ser bloqueado)", () => {
    const onSnap = vi.fn();
    render(
      <Drawer defaultOpen onSnapChange={onSnap}>
        <Drawer.Content>
          <Drawer.Handle />
          <Drawer.Title>Brasa lenta</Drawer.Title>
        </Drawer.Content>
      </Drawer>,
    );
    const dlg = document.querySelector("dialog") as HTMLDialogElement;
    const handle = within(dlg).getByRole("button", { name: "Arraste para mudar o tamanho" });
    const panel = dlg.querySelector(".sn-drawer__panel") as HTMLElement;
    // Arrastar a alça para cima (400px) passa para a parada seguinte.
    fireEvent.pointerDown(handle, { clientY: 500, pointerId: 1, button: 0 });
    fireEvent.pointerMove(panel, { clientY: 100, pointerId: 1 });
    expect(panel).toHaveClass("sn-drawer__panel--drag");
    fireEvent.pointerUp(panel, { clientY: 100, pointerId: 1 });
    expect(onSnap).toHaveBeenCalledWith(1);
  });

  it("um toque na alça (sem arrastar) ainda alterna a parada", () => {
    const onSnap = vi.fn();
    render(
      <Drawer defaultOpen onSnapChange={onSnap}>
        <Drawer.Content>
          <Drawer.Handle />
        </Drawer.Content>
      </Drawer>,
    );
    const dlg = document.querySelector("dialog") as HTMLDialogElement;
    const handle = within(dlg).getByRole("button", { name: "Arraste para mudar o tamanho" });
    const panel = dlg.querySelector(".sn-drawer__panel") as HTMLElement;
    fireEvent.pointerDown(handle, { clientY: 500, pointerId: 1, button: 0 });
    fireEvent.pointerUp(panel, { clientY: 500, pointerId: 1 });
    expect(onSnap).not.toHaveBeenCalled();
    fireEvent.click(handle);
    expect(onSnap).toHaveBeenCalledWith(1);
  });
});

describe("gráficos", () => {
  it("AreaChart, GroupedBarChart e DonutChart têm tabela acessível", () => {
    render(
      <>
        <AreaChart label="Ouvintes" labels={["1", "2"]} series={[{ name: "Ouvintes", values: [10, 20] }]} />
        <GroupedBarChart
          label="Horas"
          labels={["seg"]}
          series={[
            { name: "Esta", values: [3] },
            { name: "Passada", values: [2] },
          ]}
        />
        <DonutChart
          label="Dispositivos"
          data={[
            { label: "Celular", value: 3 },
            { label: "TV", value: 1 },
          ]}
        />
      </>,
    );
    expect(screen.getByRole("table", { name: "Ouvintes" })).toHaveTextContent("20");
    expect(screen.getByRole("table", { name: "Horas" })).toHaveTextContent("Passada");
    expect(screen.getByRole("table", { name: "Dispositivos" })).toHaveTextContent("75%");
  });
});

describe("Form com zod", () => {
  const schema = z.object({
    nome: z.string().min(3, "O nome precisa de pelo menos 3 letras"),
    termos: z.literal(true, { errorMap: () => ({ message: "Aceite os termos" }) }),
  });
  function Cadastro({ onSubmit }: { onSubmit: (d: unknown) => void }) {
    const form = useForm({ schema, defaultValues: { nome: "", termos: false } });
    return (
      <Form form={form} onSubmit={onSubmit}>
        <Form.Field name="nome">
          <TextField label="Nome" />
        </Form.Field>
        <Form.Field name="termos">
          <Checkbox label="Aceito" checked={false} onChange={() => {}} />
        </Form.Field>
        <Form.Submit>Enviar</Form.Submit>
      </Form>
    );
  }
  it("valida no blur, bloqueia envio inválido e entrega os dados tipados", async () => {
    const onSubmit = vi.fn();
    render(<Cadastro onSubmit={onSubmit} />);
    const nome = screen.getByLabelText("Nome");
    fireEvent.change(nome, { target: { value: "An" } });
    fireEvent.blur(nome);
    expect(await screen.findByText("O nome precisa de pelo menos 3 letras")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Enviar" }));
    expect(await screen.findByText("Aceite os termos")).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
    fireEvent.change(nome, { target: { value: "Antonio" } });
    fireEvent.click(screen.getByLabelText("Aceito"));
    fireEvent.click(screen.getByRole("button", { name: "Enviar" }));
    await waitFor(() => expect(onSubmit).toHaveBeenCalledWith({ nome: "Antonio", termos: true }));
  });
});

describe("receita de tabela de dados", () => {
  it("filtra, pagina, seleciona e mostra a ação em massa", () => {
    render(<DataTableRecipe />);
    expect(screen.getByText("1–8 de 22")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Filtrar componentes"), { target: { value: "chart" } });
    expect(screen.getByText("1–2 de 2")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("checkbox", { name: "Selecionar todas as linhas da página" }));
    expect(screen.getByText("2 selecionadas")).toBeInTheDocument();
  });
});

describe("ThemeEditor", () => {
  it("as bases batem com tokens.css", () => {
    const css = oklchToHexCss(readFileSync(join(import.meta.dirname, "../tokens/tokens.css"), "utf8"));
    for (const [name, base] of Object.entries(THEME_BASES)) {
      const block =
        name === "dark"
          ? (css.match(/:root,\n\.sn-theme-dark \{([\s\S]*?)\n\}/)?.[1] ?? "")
          : (css.match(new RegExp(`\\.sn-theme-${name} \\{([\\s\\S]*?)\\n\\}`))?.[1] ?? "");
      for (const [k, v] of Object.entries(base.colors)) {
        const m = block.match(new RegExp(`--sn-color-${k}:\\s*([^;]+);`));
        if (m) expect(`${name} ${k} ${m[1].trim()}`).toBe(`${name} ${k} ${v}`);
      }
    }
  });

  it("troca a base, mostra contraste e gera o CSS", () => {
    const onApply = vi.fn();
    render(<ThemeEditor onApply={onApply} name="oceano" />);
    fireEvent.click(screen.getByRole("button", { name: "Drácula" }));
    expect(screen.getByRole("button", { name: "Drácula" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText(/:root\[data-theme="oceano"\]/)).toHaveTextContent("--sn-color-accent: #bd93f9;");
    fireEvent.click(screen.getByRole("button", { name: "Aplicar na página" }));
    expect(onApply.mock.calls[0][0]["--sn-color-accent"]).toBe("#bd93f9");
    expect(themeEditorCss({ ...onApply.mock.calls[0][1], radius: 20 })).toContain("--sn-radius: 20px;");
  });
});

describe("CLI: add por componente", () => {
  const CLI = join(import.meta.dirname, "../../cli/sonido.mjs");
  const run = (cwd: string, ...args: string[]) =>
    spawnSync(process.execPath, [CLI, ...args], { cwd, encoding: "utf8" });

  it("init cria o components.json e add copia o componente com dependências e imports do alias", () => {
    const dir = mkdtempSync(join(tmpdir(), "sonido-add-"));
    writeFileSync(join(dir, "package.json"), "{}");
    expect(run(dir, "init").status).toBe(0);
    const cfg = JSON.parse(readFileSync(join(dir, "components.json"), "utf8"));
    expect(cfg.aliases.ui).toBe("@/components/ui");
    const r = run(dir, "add", "dialog");
    expect(r.status).toBe(0);
    expect(r.stdout).toContain("sonido-provider");
    const dialog = readFileSync(join(dir, "src/components/ui/Dialog/Dialog.tsx"), "utf8");
    expect(dialog).toContain('from "@/lib/sonido/Slot"');
    expect(existsSync(join(dir, "src/lib/sonido/cx.ts"))).toBe(true);
    expect(existsSync(join(dir, "src/components/ui/SonidoProvider/messages.ts"))).toBe(true);
  });

  it("respeita aliases.ui e prefix do components.json", () => {
    const dir = mkdtempSync(join(tmpdir(), "sonido-add-"));
    writeFileSync(
      join(dir, "components.json"),
      JSON.stringify({ prefix: "ui-", aliases: { ui: "@/design", utils: "@/design/lib" } }),
    );
    expect(run(dir, "add", "button").status).toBe(0);
    const css = readFileSync(join(dir, "src/design/Button/Button.css"), "utf8");
    expect(css).toContain(".ui-button {");
    expect(css).toContain("var(--sn-radius-control)");
  });

  it("falha com mensagem útil para nome desconhecido", () => {
    const r = run(tmpdir(), "add", "nada-disso");
    expect(r.status).toBe(1);
    expect(r.stderr).toContain("não é bloco nem componente");
  });
});

import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { type ErrorSummaryItem, Form, type SchemaLike, Select, SonidoProvider, TextField, useForm } from "..";

type Dados = { nome: string; email: string; plano: string };
type Termos = Dados & { termos: boolean };

const cadastro: SchemaLike<Dados> = {
  safeParse(value) {
    const v = value as Dados;
    const issues: Array<{ path: PropertyKey[]; message: string }> = [];
    if (v.nome.trim().length < 3) issues.push({ path: ["nome"], message: "O nome precisa de pelo menos 3 letras" });
    if (!v.email.includes("@")) issues.push({ path: ["email"], message: "Digite um e-mail válido" });
    if (!v.plano) issues.push({ path: ["plano"], message: "Escolha um plano" });
    return issues.length ? { success: false as const, error: { issues } } : { success: true as const, data: v };
  },
};

const comTermos: SchemaLike<Termos> = {
  safeParse(value) {
    const v = value as Termos;
    const r = cadastro.safeParse(v);
    if (!r.success) return r;
    if (!v.termos) {
      return { success: false as const, error: { issues: [{ path: ["termos"], message: "Aceite os termos" }] } };
    }
    return { success: true as const, data: v };
  },
};

function Demo({
  summary = true,
  summaryProps = {},
  native = false,
  onSubmit = () => {},
}: {
  summary?: boolean;
  summaryProps?: Partial<Parameters<typeof Form.Summary>[0]>;
  native?: boolean;
  onSubmit?: (data: Dados) => void;
}) {
  const form = useForm({ schema: cadastro, defaultValues: { nome: "", email: "", plano: "" } });
  return (
    <Form form={form} onSubmit={onSubmit} aria-label="Cadastro">
      {summary && <Form.Summary {...summaryProps} />}
      <Form.Field name="nome">
        {native ? <input aria-label="Nome nativo" /> : <TextField label="Nome" autoComplete="name" />}
      </Form.Field>
      <Form.Field name="email">
        <TextField label="E-mail" type="email" autoComplete="email" />
      </Form.Field>
      <Form.Field name="plano">
        <Select
          label="Plano"
          options={[
            { value: "", label: "Selecione" },
            { value: "pro", label: "Pro" },
          ]}
          value=""
          onChange={() => {}}
        />
      </Form.Field>
      <Form.Submit>Criar conta</Form.Submit>
    </Form>
  );
}

const summaryOf = () => document.querySelector<HTMLElement>('[data-slot="error-summary"]');

describe("Form.Summary", () => {
  it("não aparece antes do primeiro envio, mesmo com erro depois do blur", async () => {
    render(<Demo />);
    const email = screen.getByLabelText("E-mail");
    fireEvent.blur(email);
    await waitFor(() => expect(screen.getByText("Digite um e-mail válido")).toBeInTheDocument());
    expect(summaryOf()).toBeNull();
  });

  it("lista todos os erros após envio inválido com contagem localizada e links", async () => {
    render(<Demo />);
    fireEvent.click(screen.getByRole("button", { name: "Criar conta" }));

    const summary = await screen.findByRole("alert", { name: "Há 3 campos com erro" });
    expect(summary).toHaveAttribute("data-slot", "error-summary");
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(3);
    const nome = screen.getByLabelText("Nome");
    const email = screen.getByLabelText("E-mail");
    const plano = screen.getByLabelText("Plano");
    expect(links.map((l) => l.getAttribute("href"))).toEqual([`#${nome.id}`, `#${email.id}`, `#${plano.id}`]);
    expect(links[0]).toHaveTextContent("Nome: O nome precisa de pelo menos 3 letras");
    expect(links[1]).toHaveTextContent("E-mail: Digite um e-mail válido");
    expect(links[2]).toHaveTextContent("Plano: Escolha um plano");
  });

  it("clicar no link foca o controle real e preserva aria-invalid e aria-describedby", async () => {
    render(<Demo />);
    fireEvent.click(screen.getByRole("button", { name: "Criar conta" }));
    await screen.findByRole("alert", { name: "Há 3 campos com erro" });

    const email = screen.getByLabelText("E-mail");
    expect(email).toHaveAttribute("aria-invalid", "true");
    const describedBy = email.getAttribute("aria-describedby");
    expect(describedBy).toBeTruthy();
    expect(document.getElementById(describedBy as string)).toHaveTextContent("Digite um e-mail válido");

    fireEvent.click(screen.getByRole("link", { name: /E-mail/ }));
    expect(email).toHaveFocus();

    const plano = screen.getByLabelText("Plano");
    fireEvent.click(screen.getByRole("link", { name: /Plano/ }));
    expect(plano).toHaveFocus();
  });

  it("o resumo recebe o foco no envio inválido e o primeiro campo não", async () => {
    const frames: FrameRequestCallback[] = [];
    const raf = vi.spyOn(window, "requestAnimationFrame").mockImplementation((cb) => {
      frames.push(cb);
      return frames.length;
    });
    render(<Demo />);
    fireEvent.submit(screen.getByRole("form", { name: "Cadastro" }));
    const summary = await screen.findByRole("alert", { name: "Há 3 campos com erro" });
    act(() => {
      for (const cb of frames.splice(0)) cb(0);
    });
    expect(summary).toHaveFocus();
    expect(screen.getByLabelText("Nome")).not.toHaveFocus();
    raf.mockRestore();
  });

  it("sem Form.Summary, o envio inválido ainda foca o primeiro campo", async () => {
    const frames: FrameRequestCallback[] = [];
    const raf = vi.spyOn(window, "requestAnimationFrame").mockImplementation((cb) => {
      frames.push(cb);
      return frames.length;
    });
    render(<Demo summary={false} />);
    fireEvent.submit(screen.getByRole("form", { name: "Cadastro" }));
    act(() => {
      for (const cb of frames.splice(0)) cb(0);
    });
    expect(screen.getByLabelText("Nome")).toHaveFocus();
    raf.mockRestore();
  });

  it("respeita o id fornecido pelo consumidor no controle", async () => {
    function Custom() {
      const form = useForm({ schema: cadastro, defaultValues: { nome: "", email: "", plano: "" } });
      return (
        <Form form={form} onSubmit={() => {}} aria-label="Custom">
          <Form.Summary />
          <Form.Field name="nome">
            <TextField id="custom" label="Nome" />
          </Form.Field>
        </Form>
      );
    }
    render(<Custom />);
    fireEvent.submit(screen.getByRole("form", { name: "Custom" }));
    const link = await screen.findByRole("link", { name: /Nome:/ });
    expect(link).toHaveAttribute("href", "#custom");
    fireEvent.click(link);
    expect(document.getElementById("custom")).toHaveFocus();
  });

  it("aceita labels próprios, título, className e onFieldFocus", async () => {
    const onFieldFocus = vi.fn<(item: ErrorSummaryItem) => void>();
    render(
      <Demo
        summaryProps={{
          labels: { nome: "Nome completo", email: "Correio" },
          title: "Revise o cadastro",
          className: "extra",
          onFieldFocus,
        }}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Criar conta" }));
    const summary = await screen.findByRole("alert", { name: "Revise o cadastro" });
    expect(summary).toHaveClass("extra");
    const link = screen.getByRole("link", { name: /Nome completo:/ });
    expect(screen.getByRole("link", { name: /Correio:/ })).toBeInTheDocument();
    fireEvent.click(link);
    expect(onFieldFocus).toHaveBeenCalledWith(
      expect.objectContaining({ label: "Nome completo", message: "O nome precisa de pelo menos 3 letras" }),
    );
  });

  it("usa o título do provider em en-US e es-AR e respeita autoFocus={false}", async () => {
    const { unmount } = render(
      <SonidoProvider locale="en-US">
        <Demo summaryProps={{ autoFocus: false }} />
      </SonidoProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Criar conta" }));
    const en = await screen.findByRole("alert", { name: "There are 3 fields with an error" });
    expect(en).not.toHaveFocus();
    unmount();

    render(
      <SonidoProvider locale="es-AR">
        <Demo />
      </SonidoProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Criar conta" }));
    expect(await screen.findByRole("alert", { name: "Hay 3 campos con error" })).toBeInTheDocument();
  });

  it("some ao corrigir os erros, e o envio válido nunca o mostra", async () => {
    const onSubmit = vi.fn();
    render(<Demo onSubmit={onSubmit} />);
    fireEvent.click(screen.getByRole("button", { name: "Criar conta" }));
    await screen.findByRole("alert", { name: "Há 3 campos com erro" });

    fireEvent.change(screen.getByLabelText("Nome"), { target: { value: "Ana Maria" } });
    fireEvent.change(screen.getByLabelText("E-mail"), { target: { value: "ana@exemplo.com" } });
    fireEvent.change(screen.getByLabelText("Plano"), { target: { value: "pro" } });
    await waitFor(() => expect(summaryOf()).toBeNull());

    fireEvent.click(screen.getByRole("button", { name: "Criar conta" }));
    await waitFor(() =>
      expect(onSubmit).toHaveBeenCalledWith({ nome: "Ana Maria", email: "ana@exemplo.com", plano: "pro" }),
    );
    expect(summaryOf()).toBeNull();
  });

  it("mantém aria-invalid e aria-describedby em controles nativos dentro de Form.Field", async () => {
    render(<Demo native />);
    fireEvent.click(screen.getByRole("button", { name: "Criar conta" }));
    await screen.findByRole("alert", { name: "Há 3 campos com erro" });
    const input = screen.getByLabelText("Nome nativo");
    expect(input).toHaveAttribute("aria-invalid", "true");
    const describedBy = input.getAttribute("aria-describedby");
    expect(describedBy).toBeTruthy();
    expect(document.getElementById(describedBy as string)).toHaveTextContent("O nome precisa de pelo menos 3 letras");
  });

  it("sem erros não renderiza o resumo mesmo depois de um envio válido", async () => {
    function Valid() {
      const form = useForm({
        schema: comTermos,
        defaultValues: { nome: "Ana", email: "ana@exemplo.com", plano: "pro", termos: true },
      });
      return (
        <Form form={form} onSubmit={() => {}} aria-label="Válido">
          <Form.Summary />
          <Form.Field name="termos">
            <input type="checkbox" aria-label="Termos" />
          </Form.Field>
          <Form.Submit>Enviar</Form.Submit>
        </Form>
      );
    }
    render(<Valid />);
    fireEvent.click(screen.getByRole("button", { name: "Enviar" }));
    await waitFor(() => expect(screen.getByRole("form", { name: "Válido" })).toBeInTheDocument());
    expect(summaryOf()).toBeNull();
  });
});

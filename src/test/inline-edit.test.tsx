import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { InlineEdit, SonidoProvider } from "..";

function Controlled({ initial = "Portal do cliente", onSave }: { initial?: string; onSave?: (value: string) => void }) {
  const [value, setValue] = useState(initial);
  return (
    <InlineEdit
      label="Nome do projeto"
      value={value}
      onSave={(next) => {
        onSave?.(next);
        setValue(next);
      }}
    />
  );
}

describe("InlineEdit", () => {
  it("mostra o valor e entra em edição pelo botão acessível", async () => {
    const user = userEvent.setup();
    render(<Controlled />);
    const root = document.querySelector('[data-slot="inline-edit"]');
    expect(root).toHaveClass("sn-inline-edit");
    expect(screen.getByText("Portal do cliente")).toBeInTheDocument();

    const edit = screen.getByRole("button", { name: "Editar Nome do projeto" });
    expect(edit).toHaveAttribute("type", "button");
    await user.click(edit);

    const input = screen.getByRole("textbox", { name: "Nome do projeto" });
    expect(input).toHaveValue("Portal do cliente");
    expect(input).toHaveFocus();
    expect(input).toHaveProperty("selectionStart", 0);
    expect(input).toHaveProperty("selectionEnd", "Portal do cliente".length);
  });

  it("salva com Enter, apara espaços e devolve o foco ao lápis", async () => {
    const user = userEvent.setup();
    const onSave = vi.fn();
    render(<Controlled onSave={onSave} />);
    await user.click(screen.getByRole("button", { name: "Editar Nome do projeto" }));
    const input = screen.getByRole("textbox", { name: "Nome do projeto" });
    await user.clear(input);
    await user.type(input, "  Novo portal  ");
    await user.keyboard("{Enter}");

    await waitFor(() => expect(onSave).toHaveBeenCalledWith("Novo portal"));
    expect(screen.getByText("Novo portal")).toBeInTheDocument();
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Editar Nome do projeto" })).toHaveFocus();
  });

  it("cancela com Escape sem chamar onSave", async () => {
    const user = userEvent.setup();
    const onSave = vi.fn();
    render(<Controlled onSave={onSave} />);
    await user.click(screen.getByRole("button", { name: "Editar Nome do projeto" }));
    const input = screen.getByRole("textbox", { name: "Nome do projeto" });
    await user.clear(input);
    await user.type(input, "Outro nome");
    await user.keyboard("{Escape}");

    expect(onSave).not.toHaveBeenCalled();
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
    expect(screen.getByText("Portal do cliente")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Editar Nome do projeto" })).toHaveFocus();
  });

  it("cancela pelo botão Cancelar", async () => {
    const user = userEvent.setup();
    const onSave = vi.fn();
    render(<InlineEdit label="Título" value="Original" onSave={onSave} />);
    await user.click(screen.getByRole("button", { name: "Editar Título" }));
    await user.type(screen.getByRole("textbox", { name: "Título" }), "!");
    await user.click(screen.getByRole("button", { name: "Cancelar" }));
    expect(onSave).not.toHaveBeenCalled();
    expect(screen.getByText("Original")).toBeInTheDocument();
  });

  it("bloqueia vazio quando required e limpa o erro ao digitar", async () => {
    const user = userEvent.setup();
    const onSave = vi.fn();
    render(<InlineEdit label="Nome do projeto" value="Portal" required onSave={onSave} />);
    await user.click(screen.getByRole("button", { name: "Editar Nome do projeto" }));
    const input = screen.getByRole("textbox", { name: "Nome do projeto" });
    await user.clear(input);
    await user.click(screen.getByRole("button", { name: "Salvar" }));

    expect(onSave).not.toHaveBeenCalled();
    expect(input).toHaveAttribute("aria-invalid", "true");
    const alert = screen.getByRole("alert");
    expect(alert).toHaveTextContent("Informe um valor para Nome do projeto.");
    expect(input).toHaveAttribute("aria-describedby", alert.id);
    expect(input).toHaveFocus();

    await user.type(input, "N");
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(input).not.toHaveAttribute("aria-invalid");
  });

  it("usa validate e preenche vazio com emptyText", async () => {
    const user = userEvent.setup();
    const onSave = vi.fn();
    render(
      <InlineEdit
        label="Apelido"
        value=""
        emptyText="Adicionar apelido"
        validate={(next) => (next.length < 3 ? "Use ao menos 3 letras." : undefined)}
        onSave={onSave}
      />,
    );
    expect(screen.getByText("Adicionar apelido")).toHaveAttribute("data-empty");
    await user.click(screen.getByRole("button", { name: "Editar Apelido" }));
    const input = screen.getByRole("textbox", { name: "Apelido" });
    expect(input).toHaveValue("");
    await user.type(input, "ab{Enter}");
    expect(onSave).not.toHaveBeenCalled();
    expect(screen.getByRole("alert")).toHaveTextContent("Use ao menos 3 letras.");
  });

  it("mantém a edição aberta quando onSave rejeita e permite tentar de novo", async () => {
    const user = userEvent.setup();
    const onError = vi.fn();
    const onSave = vi
      .fn<(value: string) => Promise<void>>()
      .mockRejectedValueOnce(new Error("Servidor fora do ar"))
      .mockResolvedValueOnce(undefined);
    render(<InlineEdit label="Nome" value="Ana" onSave={onSave} onError={onError} />);
    await user.click(screen.getByRole("button", { name: "Editar Nome" }));
    const input = screen.getByRole("textbox", { name: "Nome" });
    await user.clear(input);
    await user.type(input, "Bia");
    await user.click(screen.getByRole("button", { name: "Salvar" }));

    await waitFor(() => expect(screen.getByRole("alert")).toHaveTextContent("Servidor fora do ar"));
    expect(onError).toHaveBeenCalledWith(expect.any(Error));
    expect(input).toBeInTheDocument();
    expect(input).toHaveValue("Bia");
    expect(screen.getByRole("button", { name: "Salvar" })).toBeEnabled();

    await user.click(screen.getByRole("button", { name: "Salvar" }));
    await waitFor(() => expect(screen.queryByRole("textbox")).not.toBeInTheDocument());
    expect(onSave).toHaveBeenCalledTimes(2);
  });

  it("devolve o foco ao campo quando o salvamento falha", async () => {
    const user = userEvent.setup();
    render(<InlineEdit label="Nome" value="Ana" onSave={() => Promise.reject(new Error("Sem conexão"))} />);
    await user.click(screen.getByRole("button", { name: "Editar Nome" }));
    await user.click(screen.getByRole("button", { name: "Salvar" }));
    await screen.findByRole("alert");
    expect(screen.getByRole("textbox", { name: "Nome" })).toHaveFocus();
  });

  it("não puxa o foco de quem já foi para outro campo enquanto salvava", async () => {
    let resolve!: () => void;
    const pending = new Promise<void>((r) => {
      resolve = r;
    });
    const user = userEvent.setup();
    render(
      <>
        <InlineEdit label="Nome" value="Ana" onSave={() => pending} />
        <input aria-label="Outro" />
      </>,
    );
    await user.click(screen.getByRole("button", { name: "Editar Nome" }));
    await user.keyboard("{Enter}");
    await user.click(screen.getByRole("textbox", { name: "Outro" }));
    await act(async () => {
      resolve();
      await pending;
    });
    await screen.findByRole("button", { name: "Editar Nome" });
    expect(screen.getByRole("textbox", { name: "Outro" })).toHaveFocus();
  });

  it("Enter que confirma uma composição do teclado não salva", async () => {
    const user = userEvent.setup();
    const onSave = vi.fn();
    render(<InlineEdit label="Nome" value="Ana" onSave={onSave} />);
    await user.click(screen.getByRole("button", { name: "Editar Nome" }));
    fireEvent.keyDown(screen.getByRole("textbox", { name: "Nome" }), { key: "Enter", isComposing: true });
    expect(onSave).not.toHaveBeenCalled();
  });

  it("mostra erro genérico quando a rejeição não é Error", async () => {
    const user = userEvent.setup();
    render(<InlineEdit label="Nome" value="Ana" onSave={() => Promise.reject("falhou")} />);
    await user.click(screen.getByRole("button", { name: "Editar Nome" }));
    await user.click(screen.getByRole("button", { name: "Salvar" }));
    await waitFor(() => expect(screen.getByRole("alert")).toHaveTextContent("Não foi possível salvar. Tente de novo."));
  });

  it("desabilita controles enquanto salva e ignora Escape", async () => {
    let resolve!: () => void;
    const pending = new Promise<void>((r) => {
      resolve = r;
    });
    const onSave = vi.fn(() => pending);
    const user = userEvent.setup();
    render(<InlineEdit label="Nome" value="Ana" onSave={onSave} />);
    await user.click(screen.getByRole("button", { name: "Editar Nome" }));
    await user.click(screen.getByRole("button", { name: "Salvar" }));
    expect(screen.getByRole("button", { name: "Salvar" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Cancelar" })).toBeDisabled();
    expect(screen.getByRole("textbox", { name: "Nome" })).toBeDisabled();
    fireEvent.keyDown(screen.getByRole("textbox", { name: "Nome" }), { key: "Escape" });
    expect(screen.getByRole("textbox", { name: "Nome" })).toBeInTheDocument();

    await act(async () => {
      resolve();
      await pending;
    });
    await waitFor(() => expect(screen.queryByRole("textbox")).not.toBeInTheDocument());
  });

  it("segue o idioma do provider e passa maxLength", async () => {
    const user = userEvent.setup();
    render(
      <SonidoProvider locale="en-US">
        <InlineEdit label="Project name" value="Portal" maxLength={12} required onSave={() => {}} />
      </SonidoProvider>,
    );
    await user.click(screen.getByRole("button", { name: "Edit Project name" }));
    const input = screen.getByRole("textbox", { name: "Project name" });
    expect(input).toHaveAttribute("maxlength", "12");
    expect(screen.getByText("6/12")).toBeInTheDocument();
    await user.clear(input);
    await user.click(screen.getByRole("button", { name: "Save" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Enter a value for Project name.");
    expect(screen.getByRole("button", { name: "Cancel" })).toBeInTheDocument();
  });

  it("desabilitado não abre edição e repassa className e atributos", () => {
    const { container } = render(
      <InlineEdit label="Nome" value="Ana" onSave={() => {}} disabled className="extra" data-x="1" />,
    );
    const root = container.querySelector('[data-slot="inline-edit"]');
    expect(root).toHaveClass("extra", "sn-inline-edit");
    expect(root).toHaveAttribute("data-x", "1");
    expect(root).toHaveAttribute("data-disabled", "true");
    const btn = screen.getByRole("button", { name: "Editar Nome" });
    expect(btn).toBeDisabled();
    fireEvent.click(btn);
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
  });

  it("ignora resolução pendente depois de desmontar", async () => {
    let resolve!: () => void;
    const pending = new Promise<void>((r) => {
      resolve = r;
    });
    const user = userEvent.setup();
    const { unmount } = render(<InlineEdit label="Nome" value="Ana" onSave={() => pending} />);
    await user.click(screen.getByRole("button", { name: "Editar Nome" }));
    await user.click(screen.getByRole("button", { name: "Salvar" }));
    unmount();
    await act(async () => {
      resolve();
      await pending;
    });
  });
});

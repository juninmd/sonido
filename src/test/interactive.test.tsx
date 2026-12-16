import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Overview } from "../../blocks";
import {
  ColumnToggle,
  Compare,
  DataTable,
  DateInput,
  HoldButton,
  LikeButton,
  Marquee,
  PasswordField,
  ProgressButton,
  PromptInput,
  TextReveal,
  TextRotate,
} from "..";

afterEach(() => vi.useRealTimers());

const tick = (ms: number) => act(() => vi.advanceTimersByTime(ms));

describe("HoldButton", () => {
  const setup = () => {
    vi.useFakeTimers();
    const onConfirm = vi.fn();
    render(
      <HoldButton duration={1000} onConfirm={onConfirm}>
        Apagar
      </HoldButton>,
    );
    return { onConfirm, button: screen.getByRole("button", { name: "Apagar" }) };
  };

  it("só confirma depois de segurar o tempo todo", () => {
    const { onConfirm, button } = setup();
    fireEvent.pointerDown(button, { button: 0 });
    tick(500);
    fireEvent.pointerUp(button);
    fireEvent.click(button, { detail: 1 });
    tick(1000);
    expect(onConfirm).not.toHaveBeenCalled();
    fireEvent.pointerDown(button, { button: 0 });
    tick(1000);
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it("funciona segurando Enter, e soltar cancela", () => {
    const { onConfirm, button } = setup();
    fireEvent.keyDown(button, { key: "Enter" });
    tick(400);
    fireEvent.keyUp(button, { key: "Enter" });
    tick(2000);
    expect(onConfirm).not.toHaveBeenCalled();
    fireEvent.keyDown(button, { key: " " });
    tick(1000);
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it("clique de tecnologia assistiva pede um segundo clique", () => {
    const { onConfirm, button } = setup();
    fireEvent.click(button);
    expect(onConfirm).not.toHaveBeenCalled();
    expect(button).toHaveTextContent("Clique de novo para confirmar");
    fireEvent.click(button);
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });
});

describe("ProgressButton", () => {
  it("ignora cliques enquanto trabalha e anuncia o fim", () => {
    const onClick = vi.fn();
    const { rerender } = render(
      <ProgressButton status="busy" progress={140} onClick={onClick}>
        Baixar
      </ProgressButton>,
    );
    const button = screen.getByRole("button", { name: "100%" });
    expect(button).toHaveAttribute("aria-disabled", "true");
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
    rerender(<ProgressButton status="done">Baixar</ProgressButton>);
    expect(screen.getByRole("status")).toHaveTextContent("Feito");
  });
});

describe("LikeButton", () => {
  it("alterna e soma a própria curtida", () => {
    const onChange = vi.fn();
    render(<LikeButton count={9} onChange={onChange} />);
    const button = screen.getByRole("button");
    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-pressed", "true");
    expect(button).toHaveAccessibleName(/^Curtir\s*10$/);
    expect(onChange).toHaveBeenCalledWith(true);
  });
});

describe("Marquee", () => {
  it("com movimento reduzido a faixa recebe foco para rolar com o teclado", () => {
    const original = window.matchMedia;
    // jsdom 31.3 já tem matchMedia nativo: espalhar o objeto perde os métodos do protótipo.
    window.matchMedia = (q) => Object.defineProperty(original(q), "matches", { value: true });
    const { container } = render(<Marquee>item</Marquee>);
    window.matchMedia = original;
    expect(container.querySelector(".sn-marquee__viewport")).toHaveAttribute("tabindex", "0");
  });
});

describe("PromptInput", () => {
  it("Enter envia o texto aparado e limpa; Shift+Enter não envia", () => {
    const onSubmit = vi.fn();
    render(<PromptInput label="Mensagem" onSubmit={onSubmit} />);
    const box = screen.getByRole("textbox", { name: "Mensagem" });
    fireEvent.change(box, { target: { value: "  oi  " } });
    fireEvent.keyDown(box, { key: "Enter", shiftKey: true });
    expect(onSubmit).not.toHaveBeenCalled();
    fireEvent.keyDown(box, { key: "Enter" });
    expect(onSubmit).toHaveBeenCalledWith("oi", []);
    expect(box).toHaveValue("");
  });

  it("durante a resposta mostra parar e não envia", () => {
    const onSubmit = vi.fn();
    const onStop = vi.fn();
    render(<PromptInput label="Mensagem" busy onStop={onStop} value="x" onSubmit={onSubmit} />);
    fireEvent.keyDown(screen.getByRole("textbox"), { key: "Enter" });
    fireEvent.click(screen.getByRole("button", { name: "Parar resposta" }));
    expect(onStop).toHaveBeenCalled();
    expect(onSubmit).not.toHaveBeenCalled();
  });
});

describe("PasswordField", () => {
  it("mostra a senha e mede a força", () => {
    render(<PasswordField label="Nova senha" strength />);
    const input = screen.getByLabelText("Nova senha");
    expect(screen.getByRole("status")).toHaveTextContent("Digite uma senha");
    fireEvent.change(input, { target: { value: "Segredo#2026" } });
    expect(screen.getByRole("status")).toHaveTextContent("Senha forte");
    fireEvent.click(screen.getByRole("button", { name: "Mostrar senha" }));
    expect(input).toHaveAttribute("type", "text");
  });
});

describe("DateInput", () => {
  const fill = (day: string, month: string, year: string) => {
    fireEvent.change(screen.getByRole("textbox", { name: "Dia" }), { target: { value: day } });
    fireEvent.change(screen.getByRole("textbox", { name: "Mês" }), { target: { value: month } });
    fireEvent.change(screen.getByRole("textbox", { name: "Ano" }), { target: { value: year } });
  };

  it("entrega AAAA-MM-DD só quando a data existe", () => {
    const onChange = vi.fn();
    render(<DateInput label="Nascimento" onChange={onChange} />);
    fill("31", "02", "2026");
    expect(onChange).toHaveBeenLastCalledWith("");
    expect(screen.getByRole("alert")).toBeInTheDocument();
    fill("28", "02", "2026");
    expect(onChange).toHaveBeenLastCalledWith("2026-02-28");
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("colar uma data preenche os três campos", () => {
    const onChange = vi.fn();
    render(<DateInput label="Nascimento" onChange={onChange} />);
    fireEvent.paste(screen.getByRole("textbox", { name: "Dia" }), {
      clipboardData: { getData: () => "28/11/1990" },
    });
    expect(onChange).toHaveBeenLastCalledWith("1990-11-28");
  });
});

describe("Compare", () => {
  it("o controle é um slider que move o divisor", () => {
    const onChange = vi.fn();
    render(<Compare before="a" after="b" onChange={onChange} />);
    fireEvent.change(screen.getByRole("slider"), { target: { value: "80" } });
    expect(onChange).toHaveBeenCalledWith(80);
    expect(screen.getByRole("slider")).toHaveAttribute("aria-valuetext", "80%");
  });
});

describe("texto animado", () => {
  it("leitor de tela recebe o texto inteiro", () => {
    const { container } = render(
      <>
        <TextReveal text="Olá mundo" by="char" />
        <TextRotate words={["um", "dois"]} />
      </>,
    );
    expect(container.querySelector(".sn-reveal .sn-visually-hidden")).toHaveTextContent("Olá mundo");
    expect(container.querySelector(".sn-rotate .sn-visually-hidden")).toHaveTextContent("um, dois");
  });

  it("TextRotate avança e pausa com o mouse em cima", () => {
    vi.useFakeTimers();
    const { container } = render(<TextRotate words={["um", "dois"]} interval={1000} />);
    const shown = () => container.querySelector(".sn-rotate__word")?.textContent;
    tick(1000);
    expect(shown()).toBe("dois");
    fireEvent.pointerEnter(container.firstElementChild as Element);
    tick(5000);
    expect(shown()).toBe("dois");
  });
});

describe("colunas da tabela", () => {
  const columns = [
    { key: "a", label: "Nome", render: () => "Ana" },
    { key: "b", label: "Cidade", render: () => "Recife" },
  ];

  it("DataTable não desenha a coluna escondida", () => {
    render(<DataTable label="t" columns={columns} hiddenColumns={new Set(["b"])} rows={[1]} rowKey={String} />);
    expect(screen.queryByText("Recife")).not.toBeInTheDocument();
    expect(screen.getByText("Ana")).toBeInTheDocument();
  });

  it("ColumnToggle não deixa esconder a última coluna visível", () => {
    render(<ColumnToggle columns={columns} hiddenColumns={new Set(["b"])} onChange={() => {}} />);
    fireEvent.click(screen.getByRole("button", { name: "Colunas" }));
    expect(screen.getByRole("checkbox", { name: "Nome" })).toHaveAttribute("aria-disabled", "true");
    expect(screen.getByRole("checkbox", { name: "Cidade" })).toBeEnabled();
  });

  it("o bloco Visão geral filtra a equipe", () => {
    render(<Overview />);
    fireEvent.change(screen.getByRole("searchbox", { name: "Filtrar pessoas" }), { target: { value: "bruno" } });
    expect(screen.getByText("Bruno Lima")).toBeInTheDocument();
    expect(screen.queryByText("Ana Souza")).not.toBeInTheDocument();
  });
});

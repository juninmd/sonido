import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "../components/Field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from "../components/InputGroup";
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "../components/InputOTP";
import { Label } from "../components/Label";
import { Slider } from "../components/Slider";

describe("Label e Field", () => {
  it("Label associa o rótulo ao controle pelo htmlFor", () => {
    render(
      <>
        <Label htmlFor="nome">Nome</Label>
        <input id="nome" />
      </>,
    );
    expect(screen.getByLabelText("Nome")).toBe(document.getElementById("nome"));
    expect(screen.getByText("Nome")).toHaveAttribute("data-slot", "label");
  });

  it("Field, FieldGroup e partes expõem data-slot e repassam className e atributos", () => {
    const { container } = render(
      <FieldGroup data-x="g" className="extra">
        <Field data-x="f" className="extra">
          <FieldLabel htmlFor="mail" data-x="l">
            E-mail
          </FieldLabel>
          <input id="mail" />
          <FieldDescription data-x="d">Sem spam.</FieldDescription>
        </Field>
      </FieldGroup>,
    );
    const group = container.querySelector('[data-slot="field-group"]');
    const field = container.querySelector('[data-slot="field"]');
    expect(group).toHaveClass("extra");
    expect(group).toHaveAttribute("data-x", "g");
    expect(field).toHaveAttribute("role", "group");
    expect(field).toHaveAttribute("data-orientation", "vertical");
    expect(field).toHaveAttribute("data-x", "f");
    expect(field).toHaveClass("extra");
    expect(screen.getByLabelText("E-mail")).toBe(document.getElementById("mail"));
    expect(screen.getByText("E-mail")).toHaveAttribute("data-x", "l");
    expect(screen.getByText("Sem spam.")).toHaveAttribute("data-slot", "field-description");
  });

  it("Field marca invalid e disabled e aceita orientação horizontal", () => {
    const { container } = render(<Field invalid disabled orientation="horizontal" />);
    const field = container.querySelector('[data-slot="field"]');
    expect(field).toHaveAttribute("data-invalid");
    expect(field).toHaveAttribute("data-disabled");
    expect(field).toHaveAttribute("data-orientation", "horizontal");
  });

  it("FieldError mostra a mensagem com role alert e some sem erro", () => {
    const { rerender, container } = render(<FieldError errors={[{ message: "Obrigatório" }]} />);
    const alert = screen.getByRole("alert");
    expect(alert).toHaveTextContent("Obrigatório");
    expect(alert).toHaveAttribute("data-slot", "field-error");
    rerender(<FieldError errors={[]} />);
    expect(container.querySelector('[data-slot="field-error"]')).toBeNull();
  });

  it("FieldError lista várias mensagens e prioriza children", () => {
    const { rerender } = render(<FieldError errors={[{ message: "Curto" }, undefined, { message: "Sem número" }]} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    rerender(<FieldError errors={[{ message: "Curto" }]}>Erro próprio</FieldError>);
    expect(screen.getByRole("alert")).toHaveTextContent("Erro próprio");
  });

  it("Field.* e as partes soltas são o mesmo componente", () => {
    expect(Field.Group).toBe(FieldGroup);
    expect(Field.Label).toBe(FieldLabel);
    expect(Field.Description).toBe(FieldDescription);
    expect(Field.Error).toBe(FieldError);
  });
});

describe("InputGroup", () => {
  it("partes expõem data-slot e repassam atributos", () => {
    const onClick = vi.fn();
    const { container } = render(
      <InputGroup data-x="grupo">
        <InputGroupAddon align="inline-end" data-x="a">
          R$
        </InputGroupAddon>
        <InputGroupText>https://</InputGroupText>
        <InputGroupInput aria-label="Valor" placeholder="0,00" data-x="i" />
        <InputGroupButton onClick={onClick} data-x="b">
          Copiar
        </InputGroupButton>
      </InputGroup>,
    );
    expect(container.querySelector('[data-slot="input-group"]')).toHaveAttribute("data-x", "grupo");
    expect(container.querySelector('[data-slot="input-group-addon"]')).toHaveAttribute("data-align", "inline-end");
    expect(container.querySelector('[data-slot="input-group-text"]')).toHaveTextContent("https://");
    const input = screen.getByLabelText("Valor");
    expect(input).toHaveAttribute("data-slot", "input-group-input");
    expect(input).toHaveAttribute("placeholder", "0,00");
    expect(input).toHaveAttribute("data-x", "i");
    const button = screen.getByRole("button", { name: "Copiar" });
    expect(button).toHaveAttribute("type", "button");
    expect(button).toHaveAttribute("data-slot", "input-group-button");
    expect(button).toHaveAttribute("data-x", "b");
    expect(button).toHaveClass("sn-input-group__button");
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("InputGroup.* é o mesmo componente que as partes soltas", () => {
    expect(InputGroup.Addon).toBe(InputGroupAddon);
    expect(InputGroup.Input).toBe(InputGroupInput);
    expect(InputGroup.Button).toBe(InputGroupButton);
    expect(InputGroup.Text).toBe(InputGroupText);
  });
});

function Otp({ onComplete, pattern }: { onComplete?: (v: string) => void; pattern?: RegExp }) {
  const [value, setValue] = useState("");
  return (
    <InputOTP
      value={value}
      onChange={setValue}
      onComplete={onComplete}
      pattern={pattern}
      maxLength={6}
      aria-label="Código"
    >
      <InputOTPGroup>
        {[0, 1, 2].map((i) => (
          <InputOTPSlot key={i} index={i} />
        ))}
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        {[3, 4, 5].map((i) => (
          <InputOTPSlot key={i} index={i} />
        ))}
      </InputOTPGroup>
    </InputOTP>
  );
}

function slotText(container: HTMLElement) {
  return [...container.querySelectorAll('[data-slot="input-otp-slot"]')].map((s) => s.textContent);
}

describe("InputOTP", () => {
  it("monta seis caixinhas, separador e entrada de uso único", () => {
    const { container } = render(<Otp />);
    expect(container.querySelectorAll('[data-slot="input-otp-slot"]')).toHaveLength(6);
    expect(screen.getByRole("separator")).toHaveAttribute("data-slot", "input-otp-separator");
    const input = screen.getByLabelText("Código");
    expect(input).toHaveAttribute("autocomplete", "one-time-code");
    expect(input).toHaveAttribute("inputmode", "numeric");
  });

  it("digita, ignora o que não é dígito e chama onComplete ao completar", async () => {
    const user = userEvent.setup();
    const onComplete = vi.fn();
    const { container } = render(<Otp onComplete={onComplete} />);
    await user.type(screen.getByLabelText("Código"), "1a2");
    expect(slotText(container)).toEqual(["1", "2", "", "", "", ""]);
    await user.type(screen.getByLabelText("Código"), "3456789");
    expect(slotText(container)).toEqual(["1", "2", "3", "4", "5", "6"]);
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(onComplete).toHaveBeenCalledWith("123456");
  });

  it("cola um código com espaços e traços, filtrando o que não casa", async () => {
    const user = userEvent.setup();
    const { container } = render(<Otp />);
    await user.click(screen.getByLabelText("Código"));
    await user.paste("12 34-56");
    expect(slotText(container)).toEqual(["1", "2", "3", "4", "5", "6"]);
  });

  it("backspace apaga o último dígito", async () => {
    const user = userEvent.setup();
    const { container } = render(<Otp />);
    const input = screen.getByLabelText("Código");
    await user.type(input, "123");
    await user.keyboard("{Backspace}");
    expect(slotText(container)).toEqual(["1", "2", "", "", "", ""]);
  });

  it("setas movem o cursor: a caixinha ativa acompanha e digitar insere ali", async () => {
    const user = userEvent.setup();
    const { container } = render(<Otp />);
    const input = screen.getByLabelText("Código");
    await user.type(input, "123");
    await user.keyboard("{ArrowLeft}{ArrowLeft}");
    const active = container.querySelector('[data-slot="input-otp-slot"][data-active]');
    expect(active).toBe(container.querySelectorAll('[data-slot="input-otp-slot"]')[1]);
    await user.keyboard("9");
    expect(slotText(container)).toEqual(["1", "9", "2", "3", "", ""]);
  });

  it("clicar numa caixinha foca a entrada e move o cursor até ela", async () => {
    const user = userEvent.setup();
    const { container } = render(<Otp />);
    await user.type(screen.getByLabelText("Código"), "12");
    const slot = container.querySelectorAll('[data-slot="input-otp-slot"]')[0];
    fireEvent.mouseDown(slot);
    expect(screen.getByLabelText("Código")).toHaveFocus();
    expect(slot).toHaveAttribute("data-active");
  });

  it("aceita pattern próprio (ex.: letras)", async () => {
    const user = userEvent.setup();
    const { container } = render(<Otp pattern={/[a-z]/} />);
    await user.type(screen.getByLabelText("Código"), "a1b");
    expect(slotText(container)).toEqual(["a", "b", "", "", "", ""]);
  });

  it("desabilitado não recebe digitação", () => {
    render(
      <InputOTP value="" onChange={() => {}} disabled aria-label="Código" maxLength={4}>
        <InputOTPSlot index={0} />
      </InputOTP>,
    );
    expect(screen.getByLabelText("Código")).toBeDisabled();
  });

  it("InputOTP.* é o mesmo componente que as partes soltas", () => {
    expect(InputOTP.Group).toBe(InputOTPGroup);
    expect(InputOTP.Slot).toBe(InputOTPSlot);
    expect(InputOTP.Separator).toBe(InputOTPSeparator);
  });
});

function Range({ initial, onChange }: { initial: number[]; onChange?: (v: number[]) => void }) {
  const [value, setValue] = useState(initial);
  return (
    <Slider
      label="Preço"
      min={0}
      max={100}
      step={5}
      value={value}
      format={(n) => `R$ ${n}`}
      onChange={(v) => {
        setValue(v);
        onChange?.(v);
      }}
    />
  );
}

describe("Slider", () => {
  it("mantém a API de um valor: input range único, valor formatado e onChange numérico", () => {
    const onChange = vi.fn();
    const { container } = render(
      <Slider label="Volume" value={40} min={0} max={100} format={(n) => `${n}%`} onChange={onChange} />,
    );
    expect(container.querySelector('[data-slot="slider"]')).not.toHaveClass("sn-slider--range");
    const input = screen.getByRole("slider", { name: "Volume" });
    expect(input).toHaveValue("40");
    expect(input).toHaveAttribute("aria-valuetext", "40%");
    fireEvent.change(input, { target: { value: "75" } });
    expect(onChange).toHaveBeenCalledWith(75);
  });

  it("value em array vira dois polegares com grupo rotulado e valor do trecho", () => {
    const { container } = render(<Range initial={[20, 70]} />);
    expect(container.querySelector('[data-slot="slider"]')).toHaveClass("sn-slider--range");
    const group = screen.getByRole("group", { name: "Preço" });
    expect(group).toHaveAttribute("data-slot", "slider");
    const [a, b] = screen.getAllByRole("slider");
    expect(a).toHaveAttribute("aria-label", "Início");
    expect(b).toHaveAttribute("aria-label", "Fim");
    expect(a).toHaveValue("20");
    expect(b).toHaveValue("70");
    expect(screen.getByText("R$ 20 – R$ 70")).toBeInTheDocument();
  });

  it("move cada polegar sem deixar o início passar do fim", () => {
    const onChange = vi.fn();
    render(<Range initial={[20, 70]} onChange={onChange} />);
    const [a, b] = screen.getAllByRole("slider");
    fireEvent.change(a, { target: { value: "35" } });
    expect(onChange).toHaveBeenLastCalledWith([35, 70]);
    fireEvent.change(b, { target: { value: "10" } });
    expect(onChange).toHaveBeenLastCalledWith([35, 35]);
    fireEvent.change(a, { target: { value: "90" } });
    expect(onChange).toHaveBeenLastCalledWith([35, 35]);
  });

  it("thumbLabels troca os nomes dos polegares", () => {
    render(<Slider label="Faixa" value={[1, 2]} onChange={() => {}} thumbLabels={["Mínimo", "Máximo"]} />);
    expect(screen.getByRole("slider", { name: "Mínimo" })).toBeInTheDocument();
    expect(screen.getByRole("slider", { name: "Máximo" })).toBeInTheDocument();
  });
});

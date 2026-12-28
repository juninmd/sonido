import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TimePicker } from "../index";

const getField = () => screen.getByRole("combobox", { name: "Hora" }) as HTMLInputElement;
const visit = () => {
  fireEvent.focus(getField());
  fireEvent.blur(getField());
};

describe("TimePicker só avisa mudança quando a pessoa edita", () => {
  it.each([
    ["com valor inicial", { defaultValue: "09:30" }],
    ["vazio", {}],
    ["controlado", { value: "09:30" }],
    ["com valor antes do mínimo", { defaultValue: "08:00", min: "09:00" }],
    ["em 12 horas", { defaultValue: "12:30", hourCycle: 12 as const, locale: "en-US" }],
  ])("entrar e sair não chama onChange: %s", (_nome, props) => {
    const onChange = vi.fn();
    render(<TimePicker label="Hora" onChange={onChange} {...props} />);
    const before = getField().value;
    visit();
    expect(onChange).not.toHaveBeenCalled();
    expect(getField().value).toBe(before);
  });

  it("Enter com a lista fechada e sem edição não avisa", () => {
    const onChange = vi.fn();
    render(<TimePicker label="Hora" defaultValue="09:30" onChange={onChange} />);
    fireEvent.focus(getField());
    fireEvent.keyDown(getField(), { key: "Enter" });
    expect(onChange).not.toHaveBeenCalled();
  });

  it("digitar avisa uma vez, e voltar ao campo depois não repete", () => {
    const onChange = vi.fn();
    render(<TimePicker label="Hora" defaultValue="09:30" onChange={onChange} />);
    fireEvent.focus(getField());
    fireEvent.change(getField(), { target: { value: "1045" } });
    fireEvent.blur(getField());
    visit();
    expect(onChange.mock.calls).toEqual([["10:45"]]);
  });

  it("escolher na lista e sair avisa uma vez só", () => {
    const onChange = vi.fn();
    render(<TimePicker label="Hora" defaultValue="09:30" step={60} onChange={onChange} />);
    fireEvent.focus(getField());
    fireEvent.keyDown(getField(), { key: "ArrowDown" });
    fireEvent.click(screen.getByRole("option", { name: "11:00" }));
    fireEvent.blur(getField());
    expect(onChange.mock.calls).toEqual([["11:00"]]);
  });

  it("apagar o texto avisa null uma vez", () => {
    const onChange = vi.fn();
    render(<TimePicker label="Hora" defaultValue="09:30" onChange={onChange} />);
    fireEvent.focus(getField());
    fireEvent.change(getField(), { target: { value: "" } });
    fireEvent.blur(getField());
    visit();
    expect(onChange.mock.calls).toEqual([[null]]);
  });

  it("desistir da edição com Escape não avisa", () => {
    const onChange = vi.fn();
    render(<TimePicker label="Hora" defaultValue="09:30" onChange={onChange} />);
    const before = getField().value;
    fireEvent.focus(getField());
    fireEvent.change(getField(), { target: { value: "1045" } });
    fireEvent.keyDown(getField(), { key: "Escape" });
    fireEvent.keyDown(getField(), { key: "Escape" });
    fireEvent.blur(getField());
    expect(onChange).not.toHaveBeenCalled();
    expect(getField().value).toBe(before);
  });

  it("valor trocado por fora durante o foco aparece ao sair e não é desfeito", () => {
    const onChange = vi.fn();
    const { rerender } = render(<TimePicker label="Hora" value="09:30" onChange={onChange} />);
    fireEvent.focus(getField());
    rerender(<TimePicker label="Hora" value="14:00" onChange={onChange} />);
    fireEvent.blur(getField());
    expect(onChange).not.toHaveBeenCalled();
    expect(getField().value).toBe("14:00");
  });
});

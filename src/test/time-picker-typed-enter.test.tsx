import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { formatTime, parseTyped } from "../components/TimePicker/time-utils";
import { TimePicker } from "../index";

const getField = () => screen.getByRole("combobox", { name: "Hora" }) as HTMLInputElement;
const type = (value: string) => fireEvent.change(getField(), { target: { value } });
const press = (key: string) => fireEvent.keyDown(getField(), { key });

describe("TimePicker: Enter confirma o horário digitado", () => {
  it.each([
    ["fora da grade", "9:37", "09:37"],
    ["fora da grade, sem dois-pontos", "1007", "10:07"],
    ["na grade", "10:30", "10:30"],
  ])("%s", (_nome, typed, expected) => {
    const onChange = vi.fn();
    render(<TimePicker label="Hora" defaultValue="08:00" onChange={onChange} />);
    type(typed);
    press("Enter");
    expect(onChange.mock.calls).toEqual([[expected]]);
    expect(screen.queryByRole("listbox")).toBeNull();
  });

  it("com as setas depois de digitar, Enter escolhe o item destacado", () => {
    const onChange = vi.fn();
    render(<TimePicker label="Hora" defaultValue="08:00" onChange={onChange} />);
    type("9:37");
    press("ArrowDown");
    press("Enter");
    expect(onChange.mock.calls).toEqual([["09:45"]]);
  });

  it("PageDown depois de digitar também escolhe pela lista", () => {
    const onChange = vi.fn();
    render(<TimePicker label="Hora" defaultValue="08:00" onChange={onChange} />);
    type("9:37");
    press("PageDown");
    press("Enter");
    expect(onChange.mock.calls).toEqual([["10:30"]]);
  });

  it("texto que deixa de ser hora válida volta ao último valor, não ao item destacado", () => {
    const onChange = vi.fn();
    render(<TimePicker label="Hora" defaultValue="08:00" onChange={onChange} />);
    type("9");
    type("9x");
    press("Enter");
    expect(onChange).toHaveBeenLastCalledWith("08:00");
    expect(screen.queryByRole("listbox")).toBeNull();
  });
});

describe("TimePicker em 12 horas", () => {
  it.each([
    ["en-US", 0, "12:00 AM"],
    ["en-US", 12 * 60 + 30, "12:30 PM"],
    ["pt-BR", 12 * 60 + 30, "12:30 PM"],
  ])("%s escreve %i minutos como %s", (locale, minutes, expected) => {
    expect(formatTime(minutes, locale, 12).replace(/\s/g, " ")).toBe(expected);
  });

  it("no japonês o meio-dia continua 0h, como o idioma escreve", () => {
    expect(formatTime(12 * 60 + 30, "ja-JP", 12)).toBe("午後0:30");
  });

  it.each(["en-US", "pt-BR", "es-ES", "es-MX"])("%s: o campo entende o próprio texto o dia inteiro", (locale) => {
    const wrong = Array.from({ length: 1440 }, (_, m) => m).filter(
      (m) => parseTyped(formatTime(m, locale, 12), locale) !== m,
    );
    expect(wrong).toEqual([]);
  });
});

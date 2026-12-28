import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { formatTime, parseTyped, resolveCycle } from "../components/TimePicker/time-utils";
import { SonidoProvider, TimePicker } from "../index";

const getField = () => screen.getByRole("combobox", { name: "Hora" }) as HTMLInputElement;
const shown = () => getField().value.replace(/\s/g, " ");

describe("TimePicker segue o ciclo de 12 ou 24 horas do idioma", () => {
  it.each([
    ["pt-BR", 24],
    ["en-GB", 24],
    ["es-ES", 24],
    ["en-US", 12],
    ["es-MX", 12],
  ])("%s usa %i horas", (locale, cycle) => {
    expect(resolveCycle(undefined, locale)).toBe(cycle);
  });

  it("no padrão, em português, continua em 24 horas com teclado numérico", () => {
    render(<TimePicker label="Hora" defaultValue="21:30" />);
    expect(shown()).toBe("21:30");
    expect(getField().inputMode).toBe("numeric");
  });

  it("em inglês mostra 12 horas no campo, na lista e no exemplo, e devolve HH:mm", () => {
    const onChange = vi.fn();
    render(
      <SonidoProvider locale="en-US">
        <TimePicker label="Hora" onChange={onChange} />
      </SonidoProvider>,
    );
    expect(getField().placeholder.replace(/\s/g, " ")).toBe("9:00 AM");
    fireEvent.focus(getField());
    fireEvent.change(getField(), { target: { value: "9:30 pm" } });
    expect(screen.getByRole("option", { name: /^9:30\sPM$/ })).toBeInTheDocument();
    fireEvent.blur(getField());
    expect(onChange.mock.calls).toEqual([["21:30"]]);
    expect(shown()).toBe("9:30 PM");
  });

  it("em 12 horas o teclado do celular tem letras, para escrever AM ou PM", () => {
    render(<TimePicker label="Hora" locale="en-US" />);
    expect(getField().inputMode).toBe("text");
  });

  it("hourCycle vence o idioma", () => {
    render(<TimePicker label="Hora" locale="en-US" hourCycle={24} defaultValue="21:30" />);
    expect(shown()).toBe("21:30");
  });

  // Em coreano e japonês o AM/PM vem antes da hora.
  it.each(["en-US", "es-MX", "hi-IN", "ko-KR", "ja-JP"])(
    "%s: o campo entende o próprio texto em 12 horas",
    (locale) => {
      const wrong = Array.from({ length: 1440 }, (_, m) => m).filter(
        (m) => parseTyped(formatTime(m, locale, 12), locale) !== m,
      );
      expect(wrong).toEqual([]);
    },
  );
});

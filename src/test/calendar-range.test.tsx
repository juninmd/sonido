import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { Calendar, type DateRange, DateRangePicker } from "../index";

const day = (c: HTMLElement, k: string) => c.querySelector<HTMLButtonElement>(`[data-day="${k}"]`) as HTMLButtonElement;
const d = (n: number) => new Date(2026, 4, n);

function Harness({ onRange }: { onRange: (r: DateRange) => void }) {
  const [r, setR] = useState<DateRange>({ start: d(10), end: null });
  return (
    <Calendar
      range={r}
      onRangeChange={(x) => {
        setR(x);
        onRange(x);
      }}
    />
  );
}

describe("Calendar em modo intervalo", () => {
  it("o 1º clique abre o intervalo e o 2º fecha com os dias do meio marcados", () => {
    const seen = vi.fn();
    const { container } = render(<Harness onRange={seen} />);
    fireEvent.click(day(container, "2026-5-14"));
    expect(seen).toHaveBeenLastCalledWith({ start: d(10), end: d(14) });
    expect(day(container, "2026-5-12")).toHaveClass("is-in-range");
    expect(day(container, "2026-5-10")).toHaveClass("is-selected");
    expect(day(container, "2026-5-14")).toHaveClass("is-selected");
  });

  it("clique anterior ao início inverte as pontas, sem intervalo negativo", () => {
    const seen = vi.fn();
    const { container } = render(<Harness onRange={seen} />);
    fireEvent.click(day(container, "2026-5-6"));
    expect(seen).toHaveBeenLastCalledWith({ start: d(6), end: d(10) });
  });

  it("depois de um intervalo completo, o próximo clique recomeça", () => {
    const seen = vi.fn();
    const { container } = render(<Harness onRange={seen} />);
    fireEvent.click(day(container, "2026-5-14"));
    fireEvent.click(day(container, "2026-5-20"));
    expect(seen).toHaveBeenLastCalledWith({ start: d(20), end: null });
  });

  it("o modo de data única segue igual", () => {
    const onChange = vi.fn();
    const { container } = render(<Calendar value={d(10)} onChange={onChange} />);
    fireEvent.click(day(container, "2026-5-12"));
    expect(onChange).toHaveBeenCalledWith(d(12));
  });
});

describe("DateRangePicker", () => {
  it("atalho 'Últimos 7 dias' termina hoje e cobre 7 dias", () => {
    const onChange = vi.fn();
    render(<DateRangePicker label="Período" value={{ start: null, end: null }} onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: /Período/ }));
    fireEvent.click(screen.getByRole("button", { name: "Últimos 7 dias" }));
    const { start, end } = onChange.mock.calls[0][0] as DateRange;
    expect(Math.round(((end as Date).getTime() - (start as Date).getTime()) / 864e5)).toBe(6);
  });
});

import { fireEvent, render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Calendar } from "../index";

const day = (container: HTMLElement, key: string) =>
  container.querySelector<HTMLButtonElement>(`[data-day="${key}"]`) as HTMLButtonElement;
const stops = (container: HTMLElement) =>
  Array.from(container.querySelectorAll<HTMLButtonElement>("[data-day][tabindex='0']"));

describe("Calendar: navegação por teclado pula dias desabilitados", () => {
  const value = new Date(2026, 4, 10); // 10 de maio de 2026

  it("ArrowRight pula o dia desabilitado seguinte", () => {
    const { container } = render(<Calendar value={value} onChange={() => {}} isDisabled={(d) => d.getDate() === 11} />);
    const start = day(container, "2026-5-10");
    start.focus();
    fireEvent.keyDown(start, { key: "ArrowRight" });

    expect(day(container, "2026-5-11")).toBeDisabled();
    expect(stops(container)).toEqual([day(container, "2026-5-12")]);
    expect(document.activeElement).toBe(day(container, "2026-5-12"));
  });

  it("ArrowDown pula o dia desabilitado e cai no próximo habilitado", () => {
    const { container } = render(<Calendar value={value} onChange={() => {}} isDisabled={(d) => d.getDate() === 17} />);
    const start = day(container, "2026-5-10");
    start.focus();
    fireEvent.keyDown(start, { key: "ArrowDown" });

    expect(stops(container)).toEqual([day(container, "2026-5-18")]);
    expect(document.activeElement).toBe(day(container, "2026-5-18"));
  });

  it("ArrowLeft não move o foco para fora do intervalo min", () => {
    const { container } = render(<Calendar value={value} onChange={() => {}} min={new Date(2026, 4, 10)} />);
    const start = day(container, "2026-5-10");
    start.focus();
    fireEvent.keyDown(start, { key: "ArrowLeft" });

    expect(stops(container)).toEqual([start]);
    expect(document.activeElement).toBe(start);
  });

  it("a grade continua alcançável pelo Tab depois de navegar", () => {
    const { container } = render(<Calendar value={value} onChange={() => {}} isDisabled={(d) => d.getDate() === 11} />);
    const start = day(container, "2026-5-10");
    start.focus();
    fireEvent.keyDown(start, { key: "ArrowRight" });

    const tabbable = stops(container);
    expect(tabbable).toHaveLength(1);
    expect(tabbable[0]).toBeEnabled();
  });
});

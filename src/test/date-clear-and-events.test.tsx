import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { DatePicker, EventCalendar, SonidoProvider } from "../index";

describe("DatePicker clearable", () => {
  const open = () => fireEvent.click(document.querySelector(".sn-datepicker__trigger") as Element);
  it("limpa a data, fecha o calendário e devolve o foco ao campo", () => {
    const change = vi.fn();
    render(<DatePicker label="Entrega" value={new Date(2026, 11, 10)} onChange={change} clearable />);
    open();
    fireEvent.click(screen.getByRole("button", { name: "Limpar" }));
    expect(change).toHaveBeenCalledExactlyOnceWith(null);
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.activeElement).toBe(document.querySelector(".sn-datepicker__trigger"));
  });
  it("não oferece limpar sem data ou sem a prop", () => {
    const { rerender } = render(<DatePicker label="Entrega" value={null} onChange={() => {}} clearable />);
    open();
    expect(screen.queryByRole("button", { name: "Limpar" })).toBeNull();
    rerender(<DatePicker label="Entrega" value={new Date(2026, 11, 10)} onChange={() => {}} />);
    expect(screen.queryByRole("button", { name: "Limpar" })).toBeNull();
  });
});

describe("EventCalendar lista por hora", () => {
  const list = (times: (string | undefined)[], locale: "pt-BR" | "en-US" = "pt-BR") => {
    const events = times.map((time, i) => ({
      id: String(i),
      date: "2026-03-05",
      time,
      title: `[${time ?? "dia todo"}]`,
    }));
    const { container, unmount } = render(
      <SonidoProvider locale={locale}>
        <EventCalendar defaultMonth="2026-03" events={events} />
      </SonidoProvider>,
    );
    fireEvent.click(container.querySelector(".sn-events__day--busy") as Element);
    const out = [...container.querySelectorAll(".sn-events__list li")].map(
      (li) => li.textContent?.match(/\[(.*)\]/)?.[1],
    );
    unmount();
    return out;
  };
  it("compara a hora, não o texto, e põe o dia todo primeiro", () => {
    expect(list(["14:00", "9:00", undefined, "10:30"])).toEqual(["dia todo", "9:00", "10:30", "14:00"]);
  });
  it("entende período, 9h30 e am/pm; texto livre vai para o fim", () => {
    expect(list(["a combinar", "14:00 – 15:30", "9h30", "8h"])).toEqual(["8h", "9h30", "14:00 – 15:30", "a combinar"]);
    expect(list(["2 pm", "11 am"], "en-US")).toEqual(["11 am", "2 pm"]);
  });
  it("mesma hora mantém a ordem recebida e a lista do app não muda", () => {
    const events = Object.freeze([
      { id: "a", date: "2026-03-05", time: "14:00", title: "A" },
      { id: "b", date: "2026-03-05", time: "09:00", title: "B" },
      { id: "c", date: "2026-03-05", time: "09:00", title: "C" },
    ]) as { id: string; date: string; time: string; title: string }[];
    const { container } = render(<EventCalendar defaultMonth="2026-03" events={events} />);
    fireEvent.click(container.querySelector(".sn-events__day--busy") as Element);
    const titles = [...container.querySelectorAll(".sn-events__list li")].map((li) => li.textContent?.slice(-1));
    expect(titles).toEqual(["B", "C", "A"]);
  });
});

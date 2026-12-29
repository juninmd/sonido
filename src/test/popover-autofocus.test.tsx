import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { DatePicker, DateRangePicker, Popover } from "../index";

const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;

describe("Popover: foco inicial respeita data-autofocus", () => {
  it("foca o elemento marcado com data-autofocus antes do primeiro focável", () => {
    render(
      <Popover label="Dia" trigger={(p) => <button {...p}>Abrir</button>}>
        <button type="button">Primeiro</button>
        <button type="button" data-autofocus>
          Dia
        </button>
      </Popover>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Abrir" }));
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Dia" }));
  });

  it("sem data-autofocus mantém o primeiro focável como fallback", () => {
    render(
      <Popover label="Menu" trigger={(p) => <button {...p}>Abrir</button>}>
        <button type="button">Primeiro</button>
        <button type="button">Segundo</button>
      </Popover>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Abrir" }));
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Primeiro" }));
  });

  it("ignora data-autofocus em botão desabilitado e foca o primeiro habilitado", () => {
    render(
      <Popover label="Menu" trigger={(p) => <button {...p}>Abrir</button>}>
        <button type="button">Primeiro</button>
        <button type="button" data-autofocus disabled>
          Dia
        </button>
      </Popover>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Abrir" }));
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Primeiro" }));
  });

  it("sem filhos focáveis foca a própria camada dialog", () => {
    render(
      <Popover label="Aviso" trigger={(p) => <button {...p}>Abrir</button>}>
        <p>Somente texto</p>
      </Popover>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Abrir" }));
    expect(document.activeElement).toBe(screen.getByRole("dialog", { name: "Aviso" }));
  });

  it("não rouba o foco quando o pai re-renderiza com onOpenChange inline", async () => {
    const user = userEvent.setup();
    function Form() {
      const [first, setFirst] = useState("");
      const [second, setSecond] = useState("");
      return (
        <Popover
          label="Contato"
          onOpenChange={() => {}}
          trigger={(p) => (
            <button type="button" {...p}>
              Abrir
            </button>
          )}
        >
          <input aria-label="Primeiro campo" value={first} onChange={(e) => setFirst(e.target.value)} />
          <input aria-label="Segundo campo" value={second} onChange={(e) => setSecond(e.target.value)} />
        </Popover>
      );
    }
    render(<Form />);
    await user.click(screen.getByRole("button", { name: "Abrir" }));
    const second = screen.getByLabelText("Segundo campo");
    await user.click(second);
    await user.keyboard("abc");
    expect(document.activeElement).toBe(second);
    expect(second).toHaveValue("abc");
    expect(screen.getByLabelText("Primeiro campo")).toHaveValue("");
  });
});

describe("DatePicker e DateRangePicker abrem com foco no dia ativo", () => {
  it("DatePicker aberto por clique foca o dia ativo com data-autofocus, não Mês anterior", () => {
    render(<DatePicker label="Entrega" value={new Date(2026, 11, 10)} onChange={() => {}} />);
    fireEvent.click(document.querySelector(".sn-datepicker__trigger") as Element);
    const active = document.activeElement as HTMLElement;
    expect(active).toHaveAttribute("data-day", "2026-12-10");
    expect(active).toHaveAttribute("data-autofocus");
    expect(active).not.toBe(screen.getByRole("button", { name: "Mês anterior" }));
  });

  it("DatePicker aberto pelo teclado escolhe o dia ativo com Enter e mantém o mês", async () => {
    const user = userEvent.setup();
    const change = vi.fn();
    render(<DatePicker label="Entrega" value={new Date(2026, 11, 10)} onChange={change} />);
    const trigger = document.querySelector(".sn-datepicker__trigger") as HTMLElement;
    trigger.focus();
    await user.keyboard("{Enter}");
    const title = screen.getByRole("heading", { level: 2 }).textContent;
    await user.keyboard("{Enter}");
    expect(change).toHaveBeenCalledTimes(1);
    expect(dayKey(change.mock.calls[0][0] as Date)).toBe("2026-12-10");
    expect(screen.queryByRole("dialog")).toBeNull();
    fireEvent.click(trigger);
    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe(title);
  });

  it("DateRangePicker aberto foca o dia ativo, não o atalho Últimos 7 dias", () => {
    render(<DateRangePicker label="Período" value={{ start: null, end: null }} onChange={() => {}} presets={[7]} />);
    fireEvent.click(document.querySelector(".sn-datepicker__trigger") as Element);
    const active = document.activeElement as HTMLElement;
    expect(active).toHaveAttribute("data-autofocus");
    expect(active).not.toBe(screen.getByRole("button", { name: "Últimos 7 dias" }));
    expect(active).toHaveAttribute("data-day", dayKey(new Date()));
  });

  it("DateRangePicker aberto pelo teclado inicia o intervalo com Enter sem fechar", async () => {
    const user = userEvent.setup();
    const change = vi.fn();
    render(<DateRangePicker label="Período" value={{ start: null, end: null }} onChange={change} presets={[7]} />);
    const trigger = document.querySelector(".sn-datepicker__trigger") as HTMLElement;
    trigger.focus();
    await user.keyboard("{Enter}");
    const active = document.activeElement as HTMLElement;
    const expectedDay = active.getAttribute("data-day");
    await user.keyboard("{Enter}");
    expect(change).toHaveBeenCalledTimes(1);
    const range = change.mock.calls[0][0] as { start: Date | null; end: Date | null };
    expect(range.end).toBeNull();
    expect(range.start && dayKey(range.start)).toBe(expectedDay);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("setas do Calendar respondem logo após abrir o DatePicker", async () => {
    const user = userEvent.setup();
    render(<DatePicker label="Entrega" value={new Date(2026, 11, 10)} onChange={() => {}} />);
    fireEvent.click(document.querySelector(".sn-datepicker__trigger") as Element);
    await user.keyboard("{ArrowRight}");
    expect(document.activeElement).toHaveAttribute("data-day", "2026-12-11");
  });

  it("com min bloqueando o dia inicial, foca o primeiro dia habilitado e Esc devolve o foco", () => {
    render(
      <DatePicker label="Entrega" value={new Date(2026, 11, 1)} min={new Date(2026, 11, 15)} onChange={() => {}} />,
    );
    const trigger = document.querySelector(".sn-datepicker__trigger") as HTMLElement;
    fireEvent.click(trigger);
    const active = document.activeElement as HTMLElement;
    expect(active).toHaveAttribute("data-day", "2026-12-15");
    expect(active).toHaveAttribute("data-autofocus");
    fireEvent.keyDown(active, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });
});

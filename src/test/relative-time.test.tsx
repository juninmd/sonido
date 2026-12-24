import { act, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { formatRelative, RelativeTime, SonidoProvider } from "..";

const now = Date.UTC(2026, 11, 24, 18, 0, 0);

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("formatRelative", () => {
  it("escolhe a unidade e o sinal no pt-BR", () => {
    expect(formatRelative(now - 20_000, now)).toBe("agora");
    expect(formatRelative(now - 5 * 60_000, now)).toBe("há 5 minutos");
    expect(formatRelative(now + 2 * 3600_000, now)).toBe("em 2 horas");
    expect(formatRelative(now - 26 * 3600_000, now)).toBe("ontem");
    expect(formatRelative(now - 3 * 86400_000, now)).toBe("há 3 dias");
    expect(formatRelative(now - 14 * 86400_000, now)).toBe("há 2 semanas");
    expect(formatRelative(now - 40 * 86400_000, now)).toBe("mês passado");
    expect(formatRelative(now - 400 * 86400_000, now)).toBe("ano passado");
  });

  it("aceita ISO, Date, epoch e respeita o locale", () => {
    const iso = new Date(now - 2 * 86400_000).toISOString();
    expect(formatRelative(iso, now)).toBe("anteontem");
    expect(formatRelative(new Date(now - 2 * 86400_000), now, "en-US")).toBe("2 days ago");
    expect(formatRelative(now + 3 * 3600_000, now, "es-AR")).toBe("dentro de 3 horas");
  });

  it("não vaza data inválida", () => {
    expect(formatRelative(null, now)).toBe("—");
    expect(formatRelative(undefined, now)).toBe("—");
    expect(formatRelative(Number.NaN, now)).toBe("—");
    expect(formatRelative("não é data", now)).toBe("—");
    expect(formatRelative(now, Number.NaN)).toBe("—");
  });
});

describe("RelativeTime", () => {
  it("renderiza <time> com ISO, dica absoluta e texto relativo", () => {
    const date = new Date(now - 3 * 3600_000);
    render(<RelativeTime date={date} now={now} />);
    const time = screen.getByText("há 3 horas");
    expect(time.tagName).toBe("TIME");
    expect(time).toHaveAttribute("datetime", date.toISOString());
    expect(time.getAttribute("title")).toContain("2026");
    expect(time).toHaveClass("sn-relative-time");
  });

  it("segue o locale do provider e aceita override", () => {
    const { rerender } = render(
      <SonidoProvider locale="en-US">
        <RelativeTime date={now - 2 * 86400_000} now={now} />
      </SonidoProvider>,
    );
    expect(screen.getByText("2 days ago")).toBeInTheDocument();
    rerender(
      <SonidoProvider locale="en-US">
        <RelativeTime date={now - 2 * 86400_000} now={now} locale="pt-BR" />
      </SonidoProvider>,
    );
    expect(screen.getByText("anteontem")).toBeInTheDocument();
  });

  it("data inválida usa fallback, sem dateTime", () => {
    render(<RelativeTime date="invalida" now={now} fallback="sem data" />);
    const time = screen.getByText("sem data");
    expect(time).not.toHaveAttribute("datetime");
    expect(time).toHaveAttribute("title", "sem data");
  });

  it("atualiza o relógio sozinho e para ao desmontar", () => {
    vi.useFakeTimers();
    vi.setSystemTime(now);
    const { unmount } = render(<RelativeTime date={now - 30_000} refresh={1000} />);
    expect(screen.getByText("agora")).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(31_000);
    });
    expect(screen.getByText("há 1 minuto")).toBeInTheDocument();
    const clear = vi.spyOn(globalThis, "clearInterval");
    unmount();
    expect(clear).toHaveBeenCalled();
  });

  it("refresh 0 ou now fixo desligam o temporizador", () => {
    vi.useFakeTimers();
    vi.setSystemTime(now);
    const set = vi.spyOn(globalThis, "setInterval");
    const { rerender } = render(<RelativeTime date={now - 30_000} refresh={0} />);
    expect(set).not.toHaveBeenCalled();
    rerender(<RelativeTime date={now - 30_000} now={now} />);
    expect(set).not.toHaveBeenCalled();
  });
});

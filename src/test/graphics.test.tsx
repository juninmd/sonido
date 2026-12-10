import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  applyMarkdown,
  Countdown,
  ExpandGallery,
  Gauge,
  Globe,
  ImageCropper,
  Kanban,
  Markdown,
  MarkdownEditor,
  RingCarousel,
  Tour,
} from "..";

afterEach(() => vi.useRealTimers());

describe("Markdown", () => {
  it("não gera link executável nem HTML cru", () => {
    const { container } = render(
      <Markdown source={'[x](javascript:alert(1)) [y](//mal.example) <img src=x onerror="a"> [ok](https://a.dev)'} />,
    );
    expect(screen.getAllByRole("link")).toHaveLength(1);
    expect(screen.getByRole("link", { name: "ok" })).toHaveAttribute("href", "https://a.dev");
    expect(container.querySelector("img")).toBeNull();
  });

  it("monta títulos, listas e destaque; # sem espaço é parágrafo", () => {
    const { container } = render(<Markdown source={"## T\n\n- **a**\n- b\n\n#solto"} />);
    expect(screen.getByRole("heading", { level: 4, name: "T" })).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(container.querySelector("strong")).toHaveTextContent("a");
    expect(container.querySelector("p")).toHaveTextContent("#solto");
  });

  it("formata a seleção e as linhas", () => {
    expect(applyMarkdown("ola mundo", 0, 3, "bold")).toEqual(["**ola** mundo", 2, 5]);
    expect(applyMarkdown("a\nb", 0, 3, "list")[0]).toBe("- a\n- b");
  });

  it("o editor alterna a prévia", () => {
    render(<MarkdownEditor label="Texto" defaultValue="**oi**" />);
    fireEvent.click(screen.getByRole("button", { name: "Prévia" }));
    expect(screen.getByText("oi").tagName).toBe("STRONG");
    expect(screen.getByRole("button", { name: "Negrito" })).toBeDisabled();
  });
});

describe("Countdown", () => {
  it("conta para baixo e avisa uma vez ao zerar", () => {
    vi.useFakeTimers();
    const done = vi.fn();
    const to = Date.now() + 2000;
    const { rerender } = render(<Countdown label="Fim" to={to} onComplete={done} />);
    expect(screen.getByRole("timer")).toHaveAccessibleName("Fim: 0 dias, 0 horas, 0 min, 2 seg");
    act(() => vi.advanceTimersByTime(3000));
    rerender(<Countdown label="Fim" to={to} onComplete={() => done()} />);
    expect(done).toHaveBeenCalledTimes(1);
  });
});

describe("Gauge", () => {
  it("limita o valor ao intervalo", () => {
    render(<Gauge label="Disco" value={140} />);
    expect(screen.getByRole("meter", { name: "Disco" })).toHaveAttribute("aria-valuenow", "100");
  });
});

describe("Kanban", () => {
  it("move pelo seletor e anuncia", () => {
    const onMove = vi.fn();
    render(
      <Kanban
        label="Q"
        columns={[
          { id: "a", title: "A fazer" },
          { id: "b", title: "Feito" },
        ]}
        cards={[{ id: "1", column: "a", title: "Conferir" }]}
        onMove={onMove}
      />,
    );
    fireEvent.change(screen.getByRole("combobox", { name: "Mover para: Conferir" }), { target: { value: "b" } });
    expect(onMove).toHaveBeenCalledWith("1", "b");
    expect(screen.getByRole("status")).toHaveTextContent("Conferir: Feito");
  });
});

describe("RingCarousel", () => {
  it("só o cartão da frente é interativo; setas giram", () => {
    const { container } = render(<RingCarousel label="Anel" items={["a", "b", "c"]} />);
    const inert = () => [...container.querySelectorAll("li > div")].map((d) => d.hasAttribute("inert"));
    expect(inert()).toEqual([false, true, true]);
    fireEvent.keyDown(screen.getByRole("group", { name: "Anel" }), { key: "ArrowLeft" });
    expect(inert()).toEqual([true, true, false]);
    expect(screen.getByText("3/3")).toBeInTheDocument();
  });
});

describe("ExpandGallery e Globe", () => {
  it("abre o painel escolhido", () => {
    render(<ExpandGallery items={[{ title: "Um" }, { title: "Dois" }]} />);
    fireEvent.click(screen.getByRole("button", { name: "Dois" }));
    expect(screen.getByRole("button", { name: "Dois" })).toHaveAttribute("aria-expanded", "true");
  });

  it("marcadores do globo são botões", () => {
    render(<Globe label="Mapa" markers={[{ label: "Recife", lat: -8, lng: -35 }]} />);
    fireEvent.click(screen.getByRole("button", { name: "Recife" }));
    expect(screen.getByRole("button", { name: "Recife" })).toHaveAttribute("aria-pressed", "true");
  });
});

describe("Tour e ImageCropper", () => {
  it("avança pelos passos e conclui", () => {
    const onClose = vi.fn();
    render(
      <Tour
        open
        onClose={onClose}
        steps={[
          { title: "Um", body: "a" },
          { title: "Dois", body: "b" },
        ]}
      />,
    );
    const dialog = screen.getByRole("dialog", { name: "Um" });
    fireEvent.click(within(dialog).getByRole("button", { name: "Próximo" }));
    fireEvent.click(screen.getByRole("button", { name: "Feito" }));
    expect(onClose).toHaveBeenCalled();
  });

  it("o recorte aceita setas sem quebrar", () => {
    render(<ImageCropper src="data:," onCrop={() => {}} />);
    fireEvent.keyDown(screen.getByRole("application"), { key: "ArrowLeft" });
    expect(screen.getByRole("slider", { name: "Zoom" })).toHaveValue("1");
  });
});

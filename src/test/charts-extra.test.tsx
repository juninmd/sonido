import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CandlestickChart, GanttChart, PinPad, QrCode, qrEncode, TableOfContents, UptimeBar, VideoPlayer } from "..";
import { sankeyLayout } from "../components/SankeyChart/sankeyLayout";

describe("qrEncode", () => {
  it("cresce de versão conforme o texto e recusa o que não cabe", () => {
    expect(qrEncode("a")).toHaveLength(21);
    expect(qrEncode("x".repeat(200))).toHaveLength(57);
    expect(qrEncode("x".repeat(412))).toHaveLength(77);
    expect(() => qrEncode("x".repeat(413))).toThrow(RangeError);
  });

  it("desenha os três padrões de localização", () => {
    const m = qrEncode("sonido");
    for (const [r, c] of [
      [0, 0],
      [0, 14],
      [14, 0],
    ] as const) {
      expect(m[r]?.slice(c, c + 7).every(Boolean)).toBe(true);
      expect(m[r + 1]?.[c + 1]).toBe(false);
      expect(m[r + 3]?.[c + 3]).toBe(true);
    }
  });

  it("grava a faixa de formato da norma (correção M) nas duas cópias", () => {
    // Tabela da ISO/IEC 18004: sequência de 15 bits para o nível M, máscaras 0 a 7.
    const valid = [
      "101010000010010",
      "101000100100101",
      "101111001111100",
      "101101101001011",
      "100010111111001",
      "100000011001110",
      "100111110010111",
      "100101010100000",
    ];
    for (const text of ["a", "https://exemplo.dev/pedido/1042", "x".repeat(300)]) {
      const m = qrEncode(text);
      const n = m.length;
      const bit = (r: number, c: number) => (m[r]?.[c] ? "1" : "0");
      const read = (cells: [number, number][]) =>
        cells
          .map(([r, c]) => bit(r, c))
          .reverse()
          .join("");
      const first: [number, number][] = Array.from({ length: 15 }, (_, i) =>
        i < 6 ? [i, 8] : i < 8 ? [i + 1, 8] : i === 8 ? [8, 7] : [8, 14 - i],
      );
      const second: [number, number][] = Array.from({ length: 15 }, (_, i) =>
        i < 8 ? [8, n - 1 - i] : [n - 15 + i, 8],
      );
      expect(valid).toContain(read(first));
      expect(read(second)).toBe(read(first));
    }
  });

  it("o componente tem nome acessível", () => {
    render(<QrCode value="oi" label="Pagar" />);
    expect(screen.getByRole("img", { name: "Pagar" })).toBeInTheDocument();
  });
});

describe("sankeyLayout", () => {
  it("coloca cada etapa numa coluna e não trava com ciclo", () => {
    const { nodes, columns } = sankeyLayout(
      [
        { from: "a", to: "b", value: 2 },
        { from: "b", to: "c", value: 2 },
        { from: "c", to: "a", value: 1 },
      ],
      100,
    );
    expect(columns).toBeLessThanOrEqual(3);
    expect(nodes.every((n) => Number.isFinite(n.y) && n.height >= 0)).toBe(true);
  });
});

describe("gráficos em texto", () => {
  it("candlestick e gantt têm os dados em tabela", () => {
    render(
      <>
        <CandlestickChart label="Cotação" data={[{ label: "D1", open: 1, high: 3, low: 0, close: 2 }]} />
        <GanttChart label="Plano" tasks={[{ id: "1", title: "Obra", start: "2026-03-02", end: "2026-03-04" }]} />
      </>,
    );
    expect(screen.getByRole("table", { name: "Cotação" })).toHaveTextContent("D11302");
    expect(screen.getByRole("table", { name: "Plano" })).toHaveTextContent("Obra");
  });

  it("uptime ignora dia sem dado no percentual e lista os problemas", () => {
    render(
      <UptimeBar
        label="API"
        days={[
          { label: "d1", status: "nodata" },
          { label: "d2", status: "ok" },
          { label: "d3", status: "down" },
        ]}
      />,
    );
    expect(screen.getByText("50%")).toBeInTheDocument();
    expect(screen.getByRole("listitem")).toHaveTextContent("d3: Fora do ar");
  });
});

describe("PinPad", () => {
  it("completa pela tela ou pelo teclado e limpa", () => {
    const onComplete = vi.fn();
    render(<PinPad label="PIN" onComplete={onComplete} />);
    for (const key of ["1", "2"]) fireEvent.click(screen.getByRole("button", { name: key }));
    const group = screen.getByRole("group", { name: "PIN" });
    fireEvent.keyDown(group, { key: "9" });
    fireEvent.keyDown(group, { key: "Backspace" });
    fireEvent.keyDown(group, { key: "3" });
    fireEvent.keyDown(group, { key: "4" });
    expect(onComplete).toHaveBeenCalledWith("1234");
    expect(screen.getByRole("status")).toHaveTextContent("0 de 4");
  });
});

describe("índice e vídeo", () => {
  it("marca a seção clicada", () => {
    render(
      <TableOfContents
        items={[
          { id: "a", label: "A" },
          { id: "b", label: "B" },
        ]}
      />,
    );
    fireEvent.click(screen.getByRole("link", { name: "B" }));
    expect(screen.getByRole("link", { name: "B" })).toHaveAttribute("aria-current", "location");
  });

  it("o player toca e pausa o vídeo", () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
    const { container } = render(<VideoPlayer src="v.mp4" label="Demo" />);
    fireEvent.click(container.querySelector("video") as HTMLVideoElement);
    expect(play).toHaveBeenCalled();
    play.mockRestore();
  });
});

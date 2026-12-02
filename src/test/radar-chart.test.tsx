import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { RadarChart } from "../index";

const data = [
  { label: "Fluência", value: 82 },
  { label: "Vocabulário", value: 68 },
  { label: "Precisão", value: 54 },
  { label: "Interação", value: 76 },
];

describe("RadarChart", () => {
  it("expõe uma tabela acessível com os valores", () => {
    render(<RadarChart label="Notas da aula" data={data} />);
    const table = screen.getByRole("table", { name: "Notas da aula" });
    expect(table).toHaveTextContent("Fluência");
    expect(table).toHaveTextContent("82");
    expect(table).toHaveTextContent("Interação");
  });

  it("mostra a lista de valores quando showValues está ligado", () => {
    render(<RadarChart label="Notas" data={data} showValues format={(value) => `${value}%`} />);
    expect(screen.getAllByText("82%").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Precisão").length).toBeGreaterThan(0);
  });

  it("limita valores acima do máximo", () => {
    const { container } = render(<RadarChart label="Notas" data={[{ label: "A", value: 500 }, ...data]} showValues />);
    expect(screen.getAllByText("100").length).toBeGreaterThan(0);
    expect(container.querySelector(".sn-radar__area")).not.toBeNull();
  });

  it("avisa quando há menos de três eixos", () => {
    render(<RadarChart label="Notas" data={data.slice(0, 2)} />);
    expect(screen.getByText(/pelo menos três eixos/i)).toBeInTheDocument();
  });

  it("mostra o esqueleto ao carregar", () => {
    const { container } = render(<RadarChart label="Notas" data={data} loading />);
    expect(container.querySelector("table")).toBeNull();
  });

  it("mostra o erro e chama onRetry", () => {
    const onRetry = vi.fn();
    render(<RadarChart label="Notas" data={[]} error="Falhou." onRetry={onRetry} />);
    expect(screen.getByRole("alert")).toHaveTextContent("Falhou.");
    fireEvent.click(screen.getByRole("button", { name: "Tentar de novo" }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("mostra o estado vazio", () => {
    render(<RadarChart label="Notas" data={[]} emptyTitle="Nenhuma nota ainda" />);
    expect(screen.getByText("Nenhuma nota ainda")).toBeInTheDocument();
  });
});

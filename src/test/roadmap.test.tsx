import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import {
  Calendar,
  Combobox,
  contrastRatio,
  crc16,
  createTheme,
  DatePicker,
  FileUpload,
  isValidCnpj,
  isValidCpf,
  MaskedField,
  maskBr,
  NumberInput,
  PixCard,
  parseLocaleNumber,
  pixPayload,
  SonidoProvider,
  TreeView,
  VirtualList,
} from "..";

describe("utilitários do Brasil", () => {
  it("mascara e valida CPF, CNPJ, CEP e telefone", () => {
    expect(maskBr("cpf", "12345678909")).toBe("123.456.789-09");
    expect(maskBr("cnpj", "11222333000181")).toBe("11.222.333/0001-81");
    expect(maskBr("cep", "01310100")).toBe("01310-100");
    expect(maskBr("phone", "11987654321")).toBe("(11) 98765-4321");
    expect(maskBr("phone", "1133334444")).toBe("(11) 3333-4444");
    expect(isValidCpf("123.456.789-09")).toBe(true);
    expect(isValidCpf("111.111.111-11")).toBe(false);
    expect(isValidCnpj("11.222.333/0001-81")).toBe(true);
    expect(isValidCnpj("11.222.333/0001-00")).toBe(false);
  });

  it("MaskedField entrega dígitos e acusa CPF inválido ao sair", () => {
    function T() {
      const [v, setV] = useState("");
      return <MaskedField label="CPF" mask="cpf" value={v} onChange={setV} />;
    }
    render(<T />);
    const input = screen.getByLabelText("CPF") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "11111111111" } });
    expect(input.value).toBe("111.111.111-11");
    fireEvent.blur(input);
    expect(screen.getByText("CPF inválido")).toBeInTheDocument();
  });
});

describe("Pix", () => {
  it("CRC16-CCITT bate com o vetor de referência", () => {
    expect(crc16("123456789")).toBe("29B1");
  });
  it("monta o BR Code com valor, nome sem acento e CRC final", () => {
    const p = pixPayload({ key: "a@b.com", name: "José Ávila", city: "São Paulo", amount: 10 });
    expect(p.startsWith("000201")).toBe(true);
    expect(p).toContain("0014br.gov.bcb.pix0107a@b.com");
    expect(p).toContain("540510.00");
    expect(p).toContain("5910Jose Avila");
    expect(p).toContain("6009Sao Paulo");
    expect(p.slice(-8, -4)).toBe("6304");
    expect(p.slice(-4)).toBe(crc16(p.slice(0, -4)));
  });
  it("PixCard mostra valor e copia o código", async () => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: () => Promise.resolve() },
    });
    const onCopy = vi.fn();
    render(<PixCard pixKey="a@b.com" name="Loja" city="Recife" amount={49.9} onCopy={onCopy} />);
    expect(screen.getByText(/49,90/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Copiar" }));
    await waitFor(() => expect(onCopy).toHaveBeenCalledWith(expect.stringContaining("br.gov.bcb.pix")));
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: undefined });
  });
});

describe("createTheme", () => {
  for (const accent of ["#ff3d6e", "#0ea5e9", "#facc15", "#16a34a", "#111111"]) {
    for (const mode of ["dark", "light"] as const) {
      it(`garante AA para ${accent} em ${mode}`, () => {
        const t = createTheme({ accent, mode });
        expect(contrastRatio(t["--sn-color-text"], t["--sn-color-surface"])).toBeGreaterThanOrEqual(4.5);
        expect(contrastRatio(t["--sn-color-text-dim"], t["--sn-color-surface-2"])).toBeGreaterThanOrEqual(4.5);
        expect(contrastRatio(t["--sn-color-on-accent"], t["--sn-color-accent"])).toBeGreaterThanOrEqual(4.5);
        expect(contrastRatio(t["--sn-color-accent"], t["--sn-color-surface"])).toBeGreaterThanOrEqual(3);
      });
    }
  }
});

describe("Combobox", () => {
  const opts = [
    { value: "pa", label: "Pará" },
    { value: "pr", label: "Paraná" },
    { value: "sp", label: "São Paulo" },
  ];
  it("filtra sem acento e escolhe com setas e Enter", () => {
    const onChange = vi.fn();
    render(<Combobox label="Estado" options={opts} value={null} onChange={onChange} />);
    const input = screen.getByRole("combobox", { name: "Estado" });
    fireEvent.change(input, { target: { value: "sao" } });
    expect(screen.getAllByRole("option")).toHaveLength(1);
    fireEvent.change(input, { target: { value: "par" } });
    expect(screen.getAllByRole("option")).toHaveLength(2);
    fireEvent.keyDown(input, { key: "ArrowDown" });
    expect(input).toHaveAttribute("aria-activedescendant", expect.stringContaining("-o-1"));
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onChange).toHaveBeenCalledWith("pr");
  });
  it("mostra o texto vazio do idioma do provider", () => {
    render(
      <SonidoProvider locale="en-US">
        <Combobox label="Search" options={opts} value={null} onChange={() => {}} />
      </SonidoProvider>,
    );
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "zzz" } });
    expect(screen.getByText("No results")).toBeInTheDocument();
  });
});

describe("Calendar e DatePicker", () => {
  it("navega com setas e PageDown e escolhe com Enter", () => {
    const onChange = vi.fn();
    render(<Calendar value={new Date(2026, 10, 28)} onChange={onChange} />);
    const day = screen.getByRole("button", { pressed: true });
    expect(day).toHaveTextContent("28");
    day.focus();
    fireEvent.keyDown(day, { key: "ArrowRight" });
    expect(document.activeElement).toHaveTextContent("29");
    fireEvent.keyDown(document.activeElement as Element, { key: "PageDown" });
    expect(screen.getByRole("heading")).toHaveTextContent(/dezembro/i);
    fireEvent.click(document.activeElement as Element);
    expect(onChange.mock.calls[0][0].getDate()).toBe(29);
  });
  it("usa o idioma do provider", () => {
    render(
      <SonidoProvider locale="en-US">
        <Calendar value={new Date(2026, 0, 5)} onChange={() => {}} />
      </SonidoProvider>,
    );
    expect(screen.getByRole("heading")).toHaveTextContent("January 2026");
    expect(screen.getByRole("button", { name: "Next month" })).toBeInTheDocument();
  });
  it("DatePicker abre o calendário, escolhe e fecha", () => {
    const onChange = vi.fn();
    render(<DatePicker label="Entrega" value={new Date(2026, 10, 10)} onChange={onChange} />);
    const trigger = screen.getByRole("button", { name: /Entrega/ });
    fireEvent.click(trigger);
    expect(screen.getByRole("dialog", { name: "Escolher data" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /12 de novembro/ }));
    expect(onChange.mock.calls[0][0].getDate()).toBe(12);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});

describe("NumberInput", () => {
  it("entende vírgula decimal", () => {
    expect(parseLocaleNumber("1.234,5", "pt-BR")).toBe(1234.5);
    expect(parseLocaleNumber("1,234.5", "en-US")).toBe(1234.5);
    expect(parseLocaleNumber("", "pt-BR")).toBeNull();
  });
  it("respeita min/max nas setas e nos botões", () => {
    function T() {
      const [v, setV] = useState<number | null>(9);
      return <NumberInput label="Qtd" value={v} onChange={setV} min={1} max={10} />;
    }
    render(<T />);
    const input = screen.getByRole("spinbutton", { name: "Qtd" });
    fireEvent.keyDown(input, { key: "ArrowUp" });
    fireEvent.keyDown(input, { key: "ArrowUp" });
    expect(input).toHaveAttribute("aria-valuenow", "10");
    expect(screen.getByRole("button", { name: "Aumentar" })).toBeDisabled();
    fireEvent.keyDown(input, { key: "Home" });
    expect(input).toHaveAttribute("aria-valuenow", "1");
  });
});

describe("FileUpload", () => {
  it("adiciona, recusa o que passa do limite e remove", () => {
    function T() {
      const [f, setF] = useState<File[]>([]);
      return <FileUpload label="Anexos" files={f} onChange={setF} maxSize={10} />;
    }
    render(<T />);
    const input = screen.getByLabelText(/Anexos/) as HTMLInputElement;
    fireEvent.change(input, {
      target: { files: [new File(["abc"], "a.txt"), new File(["x".repeat(50)], "grande.bin")] },
    });
    expect(screen.getByText("a.txt")).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("grande.bin");
    fireEvent.click(screen.getByRole("button", { name: "Remover a.txt" }));
    expect(screen.queryByText("a.txt")).not.toBeInTheDocument();
  });
});

describe("TreeView", () => {
  const items = [
    { id: "a", label: "Alfa", children: [{ id: "a1", label: "Um" }] },
    { id: "b", label: "Beta" },
  ];
  it("abre com seta à direita, navega e seleciona", () => {
    const onSelect = vi.fn();
    render(<TreeView label="Árvore" items={items} onSelect={onSelect} />);
    const alfa = screen.getByRole("treeitem", { name: "Alfa" });
    expect(alfa).toHaveAttribute("aria-expanded", "false");
    alfa.focus();
    fireEvent.keyDown(alfa, { key: "ArrowRight" });
    expect(alfa).toHaveAttribute("aria-expanded", "true");
    fireEvent.keyDown(alfa, { key: "ArrowDown" });
    expect(document.activeElement).toHaveTextContent("Um");
    fireEvent.keyDown(document.activeElement as Element, { key: "ArrowLeft" });
    expect(document.activeElement).toBe(alfa);
    fireEvent.keyDown(alfa, { key: "b" });
    expect(document.activeElement).toHaveTextContent("Beta");
    fireEvent.keyDown(document.activeElement as Element, { key: " " });
    expect(onSelect).toHaveBeenCalledWith("b", items[1]);
  });
});

describe("VirtualList", () => {
  it("renderiza só a janela visível de 100 mil itens", () => {
    const items = Array.from({ length: 100_000 }, (_, i) => i);
    render(<VirtualList label="Lista" items={items} itemHeight={40} height={200} renderItem={(i) => `Item ${i}`} />);
    const rows = screen.getAllByRole("listitem");
    expect(rows.length).toBeLessThan(20);
    expect(rows[0]).toHaveAttribute("aria-setsize", "100000");
    const region = screen.getByRole("region", { name: "Lista" });
    fireEvent.scroll(region, { target: { scrollTop: 40_000 } });
    expect(screen.getByText("Item 1000")).toBeInTheDocument();
  });
});

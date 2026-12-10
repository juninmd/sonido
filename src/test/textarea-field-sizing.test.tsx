import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { TextArea } from "..";

// Com field-sizing: content (Baseline 2026) o navegador cresce o campo e o JS não mede nada;
// sem suporte, o caminho antigo de altura em px continua valendo.
function mockSupports(value: boolean) {
  vi.spyOn(window.CSS, "supports").mockImplementation((query: string) =>
    query === "field-sizing: content" ? value : false,
  );
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("TextArea e field-sizing", () => {
  it("com suporte: emite as variáveis de linhas e não fixa altura inline", () => {
    mockSupports(true);
    render(<TextArea label="Bio" defaultValue="texto" minRows={4} maxRows={12} />);
    const ta = screen.getByLabelText("Bio") as HTMLTextAreaElement;
    expect(ta.style.height).toBe("");
    expect(ta.style.getPropertyValue("--sn-ta-min")).toBe("4");
    expect(ta.style.getPropertyValue("--sn-ta-max")).toBe("12");
  });

  it("expandido troca o teto de linhas pela variável", () => {
    mockSupports(true);
    render(<TextArea label="Bio" defaultValue="texto" expanded expandedRows={20} maxRows={12} />);
    const ta = screen.getByLabelText("Bio") as HTMLTextAreaElement;
    expect(ta.style.getPropertyValue("--sn-ta-max")).toBe("20");
  });

  it("sem suporte: volta a medir e fixar a altura em px (fallback)", () => {
    mockSupports(false);
    render(<TextArea label="Bio" defaultValue="texto" />);
    const ta = screen.getByLabelText("Bio") as HTMLTextAreaElement;
    expect(ta.style.height).toMatch(/px$/);
  });

  it("preserva o style de quem chama", () => {
    mockSupports(true);
    render(<TextArea label="Bio" defaultValue="texto" style={{ width: "42%" }} />);
    const ta = screen.getByLabelText("Bio") as HTMLTextAreaElement;
    expect(ta.style.width).toBe("42%");
    expect(ta.style.getPropertyValue("--sn-ta-max")).toBe("10");
  });
});

import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { FileUpload } from "..";

describe("FileUpload em modo simples", () => {
  it("não chama onChange quando nenhum arquivo é aceito, mantendo o atual", () => {
    const onChange = vi.fn();
    const atual = new File(["abc"], "atual.txt");
    render(<FileUpload label="Anexo" files={[atual]} onChange={onChange} multiple={false} maxSize={10} />);
    const zona = screen.getByLabelText(/Anexo/).closest("label") as HTMLElement;
    fireEvent.drop(zona, {
      dataTransfer: { files: [new File(["x".repeat(50)], "grande.bin")] },
    });
    expect(screen.getByRole("alert")).toHaveTextContent("grande.bin");
    expect(onChange).not.toHaveBeenCalled();
  });

  it("ainda troca o arquivo quando o novo é aceito", () => {
    const onChange = vi.fn();
    const atual = new File(["abc"], "atual.txt");
    render(<FileUpload label="Anexo" files={[atual]} onChange={onChange} multiple={false} maxSize={10} />);
    const input = screen.getByLabelText(/Anexo/) as HTMLInputElement;
    const novo = new File(["ok"], "novo.txt");
    fireEvent.change(input, { target: { files: [novo] } });
    expect(onChange).toHaveBeenCalledWith([novo]);
  });
});

import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { FileUpload } from "..";

describe("FileUpload sem arquivos duplicados", () => {
  it("ignora um arquivo idêntico já presente em add()", () => {
    const onChange = vi.fn();
    const a = new File(["abc"], "a.txt", { lastModified: 1 });
    render(<FileUpload label="Anexos" files={[a]} onChange={onChange} />);
    const input = screen.getByLabelText(/Anexos/) as HTMLInputElement;
    const igual = new File(["abc"], "a.txt", { lastModified: 1 });
    const outro = new File(["zz"], "b.txt", { lastModified: 2 });
    fireEvent.change(input, { target: { files: [igual, outro] } });
    expect(onChange).toHaveBeenCalledWith([a, outro]);
  });

  it("não repete um arquivo que vem duplicado no mesmo lote", () => {
    const onChange = vi.fn();
    render(<FileUpload label="Anexos" files={[]} onChange={onChange} />);
    const input = screen.getByLabelText(/Anexos/) as HTMLInputElement;
    const x1 = new File(["abc"], "a.txt", { lastModified: 1 });
    const x2 = new File(["abc"], "a.txt", { lastModified: 1 });
    fireEvent.change(input, { target: { files: [x1, x2] } });
    expect(onChange.mock.calls[0][0]).toHaveLength(1);
  });
});

import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { type SchemaLike, useForm } from "..";

type Dados = { a: boolean };

const schema: SchemaLike<Dados> = {
  safeParse(value) {
    const v = value as Dados;
    return v.a === true
      ? { success: true, data: v }
      : { success: false, error: { issues: [{ path: ["a"], message: "Marque a" }] } };
  },
};

describe("useForm.setValue", () => {
  it("validate() no mesmo handler enxerga o valor recém-definido por setValue", () => {
    const resultados: Array<Dados | null> = [];
    function T() {
      const form = useForm<Dados>({ schema, defaultValues: { a: false } });
      return (
        <button
          type="button"
          onClick={() => {
            form.setValue("a", true);
            resultados.push(form.validate());
          }}
        >
          Validar
        </button>
      );
    }
    render(<T />);
    fireEvent.click(screen.getByRole("button", { name: "Validar" }));
    expect(resultados).toEqual([{ a: true }]);
  });
});

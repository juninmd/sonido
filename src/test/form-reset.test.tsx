import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useForm } from "../components/Form/Form";

const schema = {
  safeParse(value: unknown) {
    const v = value as { nome: string };
    if (v.nome.trim()) return { success: true as const, data: v };
    return { success: false as const, error: { issues: [{ path: ["nome"], message: "Obrigatório" }] } };
  },
};

describe("useForm.reset", () => {
  it("valida os valores passados para reset na mesma sequência síncrona", () => {
    const { result } = renderHook(() => useForm({ schema, defaultValues: { nome: "" } }));

    let validado: unknown = "não chamado";
    act(() => {
      result.current.reset({ nome: "Ana" });
      validado = result.current.validate();
    });

    expect(validado).toEqual({ nome: "Ana" });
  });

  it("volta aos defaultValues quando reset é chamado sem argumento", () => {
    const { result } = renderHook(() => useForm({ schema, defaultValues: { nome: "" } }));

    act(() => result.current.setValue("nome", "Ana"));
    expect(result.current.validate()).toEqual({ nome: "Ana" });

    let validado: unknown = "não chamado";
    act(() => {
      result.current.reset();
      validado = result.current.validate();
    });

    expect(validado).toBeNull();
    expect(result.current.values).toEqual({ nome: "" });
  });
});

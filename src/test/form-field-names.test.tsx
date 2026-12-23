import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { NumberInput, RadioGroup, Slider } from "../index";

const post = (el: React.ReactElement) => {
  const { container } = render(<form>{el}</form>);
  return new FormData(container.querySelector("form") as HTMLFormElement);
};

describe("name chega ao formulário nativo", () => {
  it("RadioGroup posta a opção marcada com o name dado", () => {
    const data = post(
      <RadioGroup
        label="Plano"
        name="plano"
        options={[
          { value: "free", label: "Grátis" },
          { value: "pro", label: "Pro" },
        ]}
        value="pro"
        onChange={() => {}}
      />,
    );
    expect(data.get("plano")).toBe("pro");
  });

  it("NumberInput posta o número cru, não o texto formatado", () => {
    const data = post(
      <NumberInput
        label="Preço"
        name="preco"
        value={1234.5}
        onChange={() => {}}
        format={{ style: "currency", currency: "BRL" }}
      />,
    );
    expect(data.get("preco")).toBe("1234.5");
  });

  it("NumberInput vazio posta string vazia", () => {
    expect(post(<NumberInput label="Qtd" name="qtd" value={null} onChange={() => {}} />).get("qtd")).toBe("");
  });

  it("Slider posta o valor", () => {
    expect(post(<Slider label="Volume" name="volume" value={40} onChange={() => {}} />).get("volume")).toBe("40");
  });

  it("Slider de faixa posta início e fim sob o mesmo name", () => {
    const data = post(<Slider label="Preço" name="faixa" value={[10, 80]} onChange={() => {}} />);
    expect(data.getAll("faixa")).toEqual(["10", "80"]);
  });
});

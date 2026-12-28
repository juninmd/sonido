import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  ColorPicker,
  Combobox,
  DateInput,
  NumberInput,
  RadioGroup,
  SelectMenu,
  Slider,
  TagInput,
  TimePicker,
} from "../index";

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

describe("campo desabilitado fica fora do formulário, como no HTML nativo", () => {
  const options = [
    { value: "sp", label: "São Paulo" },
    { value: "mg", label: "Minas Gerais" },
  ];
  const noop = () => {};
  const fields: Array<[string, (disabled: boolean) => React.ReactElement, string[]]> = [
    [
      "TimePicker",
      (disabled) => <TimePicker label="Hora" name="campo" defaultValue="09:30" disabled={disabled} />,
      ["09:30"],
    ],
    [
      "TagInput",
      (disabled) => <TagInput label="Tags" name="campo" defaultValue={["react", "css"]} disabled={disabled} />,
      ["react", "css"],
    ],
    ["ColorPicker", (disabled) => <ColorPicker name="campo" defaultValue="#ff0000" disabled={disabled} />, ["#ff0000"]],
    [
      "SelectMenu",
      (disabled) => (
        <SelectMenu label="Estado" name="campo" options={options} value="mg" onChange={noop} disabled={disabled} />
      ),
      ["mg"],
    ],
    [
      "Combobox",
      (disabled) => (
        <Combobox label="Estado" name="campo" options={options} value="mg" onChange={noop} disabled={disabled} />
      ),
      ["mg"],
    ],
    [
      "NumberInput",
      (disabled) => <NumberInput label="Qtd" name="campo" value={3} onChange={noop} disabled={disabled} />,
      ["3"],
    ],
    [
      "DateInput",
      (disabled) => <DateInput label="Data" name="campo" defaultValue="2026-12-28" disabled={disabled} />,
      ["2026-12-28"],
    ],
  ];

  it.each(fields)("%s habilitado envia o valor", (_nome, field, expected) => {
    expect(post(field(false)).getAll("campo")).toEqual(expected);
  });

  it.each(fields)("%s desabilitado não envia nada", (_nome, field) => {
    expect([...post(field(true)).entries()]).toEqual([]);
  });
});

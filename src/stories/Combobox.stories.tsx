import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Combobox } from "../index";

const code = `function Demo() {
  const [uf, setUf] = useState("sp");
  const estados = [
    { value: "ba", label: "Bahia", description: "Salvador" },
    { value: "mg", label: "Minas Gerais", description: "Belo Horizonte" },
    { value: "pa", label: "Pará", description: "Belém" },
    { value: "pr", label: "Paraná", description: "Curitiba" },
    { value: "rj", label: "Rio de Janeiro", description: "Rio de Janeiro" },
    { value: "sp", label: "São Paulo", description: "São Paulo" },
    { value: "df", label: "Distrito Federal", description: "Brasília", disabled: true },
  ];
  return (
    <div style={{ maxWidth: 320, minHeight: 340 }}>
      <Combobox label="Estado" options={estados} value={uf} onChange={setUf} clearable hint="Digite para: aparecem Pará e Paraná." />
    </div>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Combobox> = {
  title: "Formulários/Combobox",
  component: Combobox,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Campo com sugestões (padrão combobox ARIA 1.2). Filtra ignorando acento e caixa; setas navegam, Enter escolhe e Esc fecha.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Combobox> = { render: () => <LiveExample code={code} /> };

export const Desabilitado: StoryObj<typeof Combobox> = {
  render: () => (
    <div style={{ maxWidth: 320 }}>
      <Combobox
        label="Estado"
        name="uf"
        options={[{ value: "sp", label: "São Paulo" }]}
        value="sp"
        onChange={() => {}}
        clearable
        disabled
        hint="Bloqueado: o endereço veio do cadastro."
      />
    </div>
  ),
};

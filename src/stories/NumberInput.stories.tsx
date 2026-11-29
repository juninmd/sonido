import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { NumberInput } from "../index";

const code = `function Demo() {
  const [qtd, setQtd] = useState(2);
  const [preco, setPreco] = useState(49.9);
  return (
    <div style={{ display: "grid", gap: 16, maxWidth: 240 }}>
      <NumberInput label="Quantidade" value={qtd} onChange={setQtd} min={1} max={10} />
      <NumberInput label="Preço" value={preco} onChange={setPreco} min={0} step={0.5} format={{ style: "currency", currency: "BRL" }} />
    </div>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof NumberInput> = {
  title: "Formulários/NumberInput",
  component: NumberInput,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Campo numérico com − e + (spinbutton ARIA). Entende vírgula decimal e formata no locale, inclusive moeda.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof NumberInput> = { render: () => <LiveExample code={code} /> };

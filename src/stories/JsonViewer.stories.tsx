import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { JsonViewer } from "../index";

const code = `function Demo() {
  return (
    <JsonViewer
      label="Resposta da API"
      value={{ id: "ped_1042", pago: true, total: 189.9, itens: [{ sku: "CAF-01", qtd: 2 }], cupom: null }}
    />
  );
}

render(<Demo />);
`;

const meta: Meta<typeof JsonViewer> = {
  title: "Exibição/JsonViewer",
  component: JsonViewer,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: "Árvore recolhível de um JSON com details nativo.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof JsonViewer> = { render: () => <LiveExample code={code} /> };

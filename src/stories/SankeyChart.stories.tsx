import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { SankeyChart } from "../index";

const code = `function Demo() {
  return (
    <SankeyChart
      label="Caminho das visitas"
      links={[
        { from: "Busca", to: "Produto", value: 540 },
        { from: "Anúncios", to: "Produto", value: 310 },
        { from: "Indicação", to: "Produto", value: 150 },
        { from: "Produto", to: "Carrinho", value: 420 },
        { from: "Produto", to: "Saiu", value: 580 },
        { from: "Carrinho", to: "Compra", value: 260 },
        { from: "Carrinho", to: "Desistiu", value: 160 },
      ]}
    />
  );
}

render(<Demo />);
`;

const meta: Meta<typeof SankeyChart> = {
  title: "Dados/SankeyChart",
  component: SankeyChart,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Fluxo de um total entre etapas: a espessura de cada faixa é o valor.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof SankeyChart> = { render: () => <LiveExample code={code} /> };

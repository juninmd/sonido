import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { FunnelChart } from "../index";

const code = `function Demo() {
  return (
    <FunnelChart
      label="Funil de compra"
      steps={[
        { label: "Visitas", value: 12000 },
        { label: "Produto", value: 6400 },
        { label: "Carrinho", value: 2100 },
        { label: "Compra", value: 940 },
      ]}
    />
  );
}

render(<Demo />);
`;

const meta: Meta<typeof FunnelChart> = {
  title: "Dados/FunnelChart",
  component: FunnelChart,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: "Funil de conversão com a parte que sobrou de cada etapa.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof FunnelChart> = { render: () => <LiveExample code={code} /> };

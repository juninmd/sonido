import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { DonutChart } from "../index";

const code = `function Demo() {
  return (
    <DonutChart
      label="Ouvintes por dispositivo"
      centerValue="58%"
      centerLabel="no celular"
      data={[
        { label: "Celular", value: 58 },
        { label: "Desktop", value: 27 },
        { label: "TV", value: 9 },
        { label: "Carro", value: 6 },
      ]}
    />
  );
}

render(<Demo />);
`;

const meta: Meta<typeof DonutChart> = {
  title: "Dados/DonutChart",
  component: DonutChart,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component:
          "Gráfico de rosca: fatias com respiro, valor e rótulo no centro e legenda com percentuais (formato próprio em `format`).",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof DonutChart> = { render: () => <LiveExample code={code} /> };

export const Erro: StoryObj<typeof DonutChart> = {
  render: () => (
    <DonutChart label="Dispositivos" data={[]} error="Não deu para carregar os dispositivos." onRetry={() => {}} />
  ),
};
export const Carregando: StoryObj<typeof DonutChart> = {
  render: () => <DonutChart label="Dispositivos" data={[]} loading />,
};

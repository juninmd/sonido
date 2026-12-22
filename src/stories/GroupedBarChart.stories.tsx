import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { GroupedBarChart } from "../index";

const code = `function Demo() {
  return (
    <GroupedBarChart
      label="Horas tocadas por dia"
      labels={["seg", "ter", "qua", "qui", "sex", "sáb", "dom"]}
      series={[
        { name: "Esta semana", values: [3.1, 3.6, 3.4, 4.2, 5.1, 6.8, 6.2], tone: "violet" },
        { name: "Semana passada", values: [2.8, 3.2, 3.5, 3.6, 4.4, 5.9, 5.5], tone: "gold" },
      ]}
      format={(n) => n.toLocaleString("pt-BR") + " mil"}
    />
  );
}

render(<Demo />);
`;

const meta: Meta<typeof GroupedBarChart> = {
  title: "Dados/GroupedBarChart",
  component: GroupedBarChart,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component:
          "Colunas agrupadas para comparar séries por categoria (esta semana × a passada). Valor negativo desce da linha do zero. Dica em cada coluna e tabela oculta.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof GroupedBarChart> = { render: () => <LiveExample code={code} /> };

export const Erro: StoryObj<typeof GroupedBarChart> = {
  render: () => (
    <GroupedBarChart
      label="Vendas"
      labels={[]}
      series={[]}
      error="Não deu para carregar as vendas."
      onRetry={() => {}}
    />
  ),
};
export const Carregando: StoryObj<typeof GroupedBarChart> = {
  render: () => <GroupedBarChart label="Vendas" labels={[]} series={[]} loading />,
};

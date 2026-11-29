import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { AreaChart } from "../index";

const code = `function Demo() {
  const dias = Array.from({ length: 30 }, (_, i) => i + 1 + " nov");
  const ouvintes = dias.map((_, i) => Math.round(4200 + i * 95 + Math.sin(i / 2.2) * 600));
  const novos = dias.map((_, i) => Math.round(900 + i * 30 + Math.cos(i / 3) * 220));
  return (
    <AreaChart
      label="Ouvintes por dia em novembro"
      labels={dias}
      series={[
        { name: "Ouvintes", values: ouvintes, tone: "accent" },
        { name: "Novos", values: novos, tone: "aqua" },
      ]}
      format={(n) => n.toLocaleString("pt-BR")}
    />
  );
}

render(<Demo />);
`;

const meta: Meta<typeof AreaChart> = {
  title: "Dados/AreaChart",
  component: AreaChart,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component:
          'Gráfico de área (ou `variant="line"`) com várias séries: grade, eixo com teto redondo, ponto final destacado e tooltip que segue o ponteiro com todas as séries. Cores vêm do tema (`tone` por série). Tem tabela oculta para leitores de tela.',
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof AreaChart> = { render: () => <LiveExample code={code} /> };

export const Erro: StoryObj<typeof AreaChart> = {
  render: () => (
    <AreaChart
      label="Ouvintes por dia"
      labels={[]}
      series={[]}
      error="Não deu para carregar os ouvintes. A conexão caiu às 14h32."
      onRetry={() => {}}
    />
  ),
};
export const Carregando: StoryObj<typeof AreaChart> = {
  render: () => <AreaChart label="Ouvintes por dia" labels={[]} series={[]} loading />,
};
export const Vazio: StoryObj<typeof AreaChart> = {
  render: () => <AreaChart label="Ouvintes por dia" labels={[]} series={[]} emptyTitle="Nenhum ouvinte ainda" />,
};

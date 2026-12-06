import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { ChangeSummary } from "../index";

const code = `function Demo() {
  return (
    <ChangeSummary
      period="Esta semana"
      changes={[
        { label: "Usuários ativos", change: "Subiu 6,1% para 18,2 mil", tone: "good", direction: "up" },
        { label: "Cancelamentos", change: "Desceu para 2,1% de 2,6%", tone: "good", direction: "down" },
        { label: "Chamados de suporte", change: "Subiu 14% para 312", tone: "bad", direction: "up" },
        { label: "Receita recorrente", change: "Estável em R$ 92 mil", tone: "neutral" },
      ]}
    />
  );
}

render(<Demo />);
`;

const meta: Meta<typeof ChangeSummary> = {
  title: "Dados/ChangeSummary",
  component: ChangeSummary,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Resumo do que mudou desde a última vez: uma métrica por linha numa lista de descrição, com a mudança em palavras e a seta colorida pelo tom (bom ou ruim para o negócio, não só subiu ou desceu). A seta é decorativa; o texto diz o que aconteceu. Para comparar valores ao longo do tempo, use um gráfico ou tabela.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof ChangeSummary> = { render: () => <LiveExample code={code} /> };

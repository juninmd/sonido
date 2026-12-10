import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { GanttChart } from "../index";

const code = `function Demo() {
  return (
    <GanttChart
      label="Abertura da loja nova"
      today="2026-03-14"
      tasks={[
        { id: "1", title: "Reforma", start: "2026-03-02", end: "2026-03-13", progress: 100 },
        { id: "2", title: "Estoque", start: "2026-03-09", end: "2026-03-20", progress: 60 },
        { id: "3", title: "Treinamento", start: "2026-03-16", end: "2026-03-24", progress: 0 },
        { id: "4", title: "Inauguração", start: "2026-03-27", end: "2026-03-28" },
      ]}
    />
  );
}

render(<Demo />);
`;

const meta: Meta<typeof GanttChart> = {
  title: "Dados/GanttChart",
  component: GanttChart,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Cronograma em tabela: uma linha por tarefa, barra do início ao fim, andamento e marca de hoje.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof GanttChart> = { render: () => <LiveExample code={code} /> };

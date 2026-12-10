import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { TaskPlan } from "../index";

const code = `function Demo() {
  return (
    <TaskPlan
      title="Fechar o caixa do dia"
      tasks={[
        { id: "1", title: "Conferir vendas no Pix", status: "done" },
        { id: "2", title: "Cruzar com a maquininha", status: "running", detail: "142 de 180 transações" },
        { id: "3", title: "Gerar relatório", status: "pending" },
        { id: "4", title: "Enviar por e-mail", status: "pending" },
      ]}
    />
  );
}

render(<Demo />);
`;

const meta: Meta<typeof TaskPlan> = {
  title: "IA/TaskPlan",
  component: TaskPlan,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: "Plano de um assistente: o que já fez, o que está fazendo e o que falta.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof TaskPlan> = { render: () => <LiveExample code={code} /> };

import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { ContextMeter } from "../index";

const code = `function Demo() {
  return (
    <ContextMeter
      limit={200000}
      parts={[
        { label: "Instruções", tokens: 12000 },
        { label: "Conversa", tokens: 64000 },
        { label: "Arquivos", tokens: 38000 },
      ]}
    />
  );
}

render(<Demo />);
`;

const meta: Meta<typeof ContextMeter> = {
  title: "IA/ContextMeter",
  component: ContextMeter,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: "Quanto da janela de contexto do modelo está ocupado, e por quê.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof ContextMeter> = { render: () => <LiveExample code={code} /> };

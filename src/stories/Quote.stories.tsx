import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Quote } from "../index";

const code = `function Demo() {
  return (
    <Stack gap="lg">
      <Quote author="Ana Souza" source="Loja Flor de Sal" avatar={<Avatar name="Ana Souza" />}>
        O fechamento do dia agora leva cinco minutos.
      </Quote>
      <Quote variant="pull" tone="aqua">
        Menos telas, menos dúvida.
      </Quote>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Quote> = {
  title: "Exibição/Quote",
  component: Quote,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Citação com autoria, no corpo do texto ou como destaque.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Quote> = { render: () => <LiveExample code={code} /> };

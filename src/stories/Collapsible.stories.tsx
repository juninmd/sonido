import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Collapsible } from "../index";

const code = `function Demo() {
  return (
    <Collapsible defaultOpen>
      <Collapsible.Trigger>
        <Text>Detalhes do pedido</Text>
      </Collapsible.Trigger>
      <Collapsible.Content>
        <Text tone="dim">Três itens, entrega prevista para sexta.</Text>
      </Collapsible.Content>
    </Collapsible>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Collapsible> = {
  title: "Layout/Collapsible",
  component: Collapsible,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Seção que abre e fecha um conteúdo. O gatilho é um botão com \`aria-expanded\` e \`aria-controls\`. Controlado com \`open\` e \`onOpenChange\`.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Collapsible> = { render: () => <LiveExample code={code} /> };

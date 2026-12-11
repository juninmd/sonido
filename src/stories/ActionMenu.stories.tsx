import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { ActionMenu } from "../index";

const code = `function Demo() {
  const [last, setLast] = useState("");
  return (
    <Stack gap="sm" align="end" style={{ minHeight: 240 }} justify="end">
      <Text tone="dim" size="xs">{last}</Text>
      <ActionMenu
        label="Criar"
        items={[
          { id: "order", label: "Pedido", hint: "Venda no balcão ou entrega", onSelect: () => setLast("Novo pedido") },
          { id: "product", label: "Produto", hint: "Entra no catálogo", onSelect: () => setLast("Novo produto") },
          { id: "client", label: "Cliente", onSelect: () => setLast("Novo cliente") },
        ]}
      />
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof ActionMenu> = {
  title: "Ações/ActionMenu",
  component: ActionMenu,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: "Botão redondo de criar que abre as ações possíveis.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof ActionMenu> = { render: () => <LiveExample code={code} /> };

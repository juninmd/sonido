import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { ActionBar } from "../index";

const code = `function Demo() {
  const orders = ["Pedido #1040", "Pedido #1041", "Pedido #1042"];
  const [selected, setSelected] = useState([orders[0], orders[1]]);
  return (
    <Stack gap="md">
      {orders.map((order) => (
        <Checkbox
          key={order}
          label={order}
          checked={selected.includes(order)}
          onChange={() =>
            setSelected(selected.includes(order) ? selected.filter((o) => o !== order) : [...selected, order])
          }
        />
      ))}
      <ActionBar count={selected.length} onClear={() => setSelected([])}>
        <Button size="sm">Marcar como enviado</Button>
        <Button size="sm" variant="secondary">Exportar</Button>
      </ActionBar>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof ActionBar> = {
  title: "Ações/ActionBar",
  component: ActionBar,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: "Barra flutuante de ações em lote, presa ao pé da área enquanto há seleção.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof ActionBar> = { render: () => <LiveExample code={code} /> };

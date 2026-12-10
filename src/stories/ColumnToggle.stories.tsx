import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { ColumnToggle } from "../index";

const code = `function Demo() {
  const [hidden, setHidden] = useState(new Set());
  const columns = [
    { key: "name", label: "Nome", render: (r) => r.name, sort: (r) => r.name },
    { key: "city", label: "Cidade", render: (r) => r.city },
    { key: "total", label: "Total", align: "end", render: (r) => formatBrl(r.total) },
  ];
  const rows = [
    { name: "Ana", city: "Recife", total: 289.9 },
    { name: "Bruno", city: "Curitiba", total: 74.5 },
  ];
  return (
    <Stack gap="sm">
      <Stack direction="row">
        <ColumnToggle columns={columns} hiddenColumns={hidden} onChange={setHidden} />
      </Stack>
      <DataTable label="Clientes" columns={columns} hiddenColumns={hidden} rows={rows} rowKey={(r) => r.name} />
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof ColumnToggle> = {
  title: "Dados/ColumnToggle",
  component: ColumnToggle,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Botão Colunas para escolher o que a DataTable mostra; a última coluna visível não pode ser escondida.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof ColumnToggle> = { render: () => <LiveExample code={code} /> };

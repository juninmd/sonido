import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { DataState } from "../index";

const code = `function Demo() {
  const [state, setState] = useState("loading");
  const rows = [
    { id: 1, titulo: "Hades", horas: 62 },
    { id: 2, titulo: "Celeste", horas: 18 },
  ];
  return (
    <Stack gap="lg">
      <SubTabs
        label="Estado"
        value={state}
        onChange={setState}
        items={[
          { key: "loading", label: "Carregando" },
          { key: "error", label: "Erro" },
          { key: "empty", label: "Vazio" },
          { key: "ready", label: "Pronto" },
        ]}
      />
      <DataState
        loading={state === "loading"}
        error={state === "error" && "A loja não respondeu. Confira sua conexão."}
        onRetry={() => setState("ready")}
        empty={state === "empty"}
        emptyDescription="Adicione um jogo para ver as horas aqui."
        minHeight="180px"
        id="horas-por-jogo"
        action={
          <Button size="sm" variant="secondary">
            Ver status
          </Button>
        }
      >
        <DataTable
          label="Horas por jogo"
          rows={rows}
          rowKey={(r) => String(r.id)}
          columns={[
            { key: "titulo", label: "Título", render: (r) => r.titulo },
            { key: "horas", label: "Horas", align: "end", render: (r) => r.horas + "h" },
          ]}
        />
      </DataState>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof DataState> = {
  title: "Feedback/DataState",
  component: DataState,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Os quatro estados de uma região de dados com o mesmo desenho em todo o app: \`loading\` (esqueleto), \`error\` (com "Tentar de novo" via \`onRetry\`), \`empty\` e pronto. \`action\` fica junto de "Tentar de novo" no erro e, sem \`emptyAction\`, no vazio. \`DataTable\`, \`VirtualList\`, \`BarChart\`, \`StackedColumns\`, \`Treemap\`, \`Sunburst\` e \`Heatmap\` já aceitam \`loading\`, \`error\` e \`onRetry\` e mostram o vazio sozinhos quando não há dados.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof DataState> = { render: () => <LiveExample code={code} /> };

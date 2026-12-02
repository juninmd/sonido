import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { ResultPanel } from "../index";

const code = `function Demo() {
  const [q, setQ] = useState(["4k", "1080p"]);
  const link = "https://app.exemplo.com/addon/q=" + (q.join(",") || "todas") + "/manifest.json";
  return (
    <Grid min="300px" gap="xl" align="start">
      <Card>
        <SettingRow title="Qualidade de vídeo" meta={q.length + " selecionadas"}>
          <FilterChips
            multiple
            check
            label="Qualidade de vídeo"
            chips={[
              { key: "4k", label: "4K" },
              { key: "1080p", label: "1080p" },
              { key: "720p", label: "720p" },
            ]}
            values={q}
            onChangeValues={setQ}
          />
        </SettingRow>
      </Card>
      <ResultPanel
        title="Tudo pronto para começar."
        description="O link muda conforme as opções escolhidas."
        summary={<Badge>{q.length} qualidades</Badge>}
        updateKey={link}
        actions={<Button variant="primary">Instalar</Button>}
        footnote="As escolhas são aplicadas ao link."
      >
        <CopyField label="Link personalizado" value={link} />
      </ResultPanel>
    </Grid>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof ResultPanel> = {
  title: "Formulários/ResultPanel",
  component: ResultPanel,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Painel de resultado ao vivo para telas de configuração em duas colunas: o que a pessoa montou, o selo "Atualizado agora" (o ponto pulsa quando \`updateKey\` muda) e as ações.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof ResultPanel> = { render: () => <LiveExample code={code} /> };

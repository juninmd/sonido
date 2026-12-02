import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { SettingRow } from "../index";

const code = `function Demo() {
  const [q, setQ] = useState(["4k", "1080p"]);
  const [fallback, setFallback] = useState(true);
  return (
    <Stack gap="lg">
      <SettingRow
        title="Qualidade de vídeo"
        description="Selecione as resoluções que deseja encontrar."
        meta={q.length + " selecionadas"}
      >
        <FilterChips
          multiple
          check
          label="Qualidade de vídeo"
          chips={[
            { key: "4k", label: "4K" },
            { key: "1080p", label: "1080p" },
            { key: "720p", label: "720p" },
            { key: "cam", label: "CAM/TS" },
          ]}
          values={q}
          onChangeValues={setQ}
        />
      </SettingRow>
      <SettingSwitch
        label="Fallback automático"
        description="Mostra alternativas se a sua preferência não estiver disponível."
        checked={fallback}
        onChange={setFallback}
      />
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof SettingRow> = {
  title: "Formulários/SettingRow",
  component: SettingRow,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Linha de configuração: título, descrição, resumo da escolha ("4 selecionadas") e o controle. \`SettingSwitch\` é a versão liga/desliga em cartão. Combine com \`FilterChips check\`.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof SettingRow> = { render: () => <LiveExample code={code} /> };

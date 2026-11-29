import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { SaveIndicator } from "../index";

const code = `const ST = [
  ["dirty", "Alterado"],
  ["saving", "Salvando"],
  ["saved", "Salvo"],
  ["error", "Erro"],
];
function Demo() {
  const [value, setValue] = useState("saving");
  return (
    <Stack direction="row" gap="lg">
      <Tabs
        variant="pill"
        label="Estado"
        items={ST.map(([key, label]) => ({ key, label }))}
        value={value}
        onChange={setValue}
      />
      <SaveIndicator state={value} error="Sem conexão" hideAfter={60000} />
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof SaveIndicator> = {
  title: "Feedback/SaveIndicator",
  component: SaveIndicator,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Estado do salvamento automático (mika): \`dirty\` pisca um ponto, \`saving\` gira, \`saved\` aparece com mola e some em 3s, \`error\` vira \`role=alert\` com a mensagem no title.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof SaveIndicator> = { render: () => <LiveExample code={code} /> };

import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { SegmentedControl } from "../index";

const code = `function Demo() {
  const [periodo, setPeriodo] = useState("semana");
  return (
    <Stack align="start">
      <SegmentedControl
        label="Período do relatório"
        value={periodo}
        onChange={setPeriodo}
        options={[
          { value: "dia", label: "Dia" },
          { value: "semana", label: "Semana" },
          { value: "mes", label: "Mês" },
          { value: "ano", label: "Ano" },
        ]}
      />
      <Text size="xs" tone="dim">Mostrando: {periodo}</Text>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof SegmentedControl> = {
  title: "Formulários/SegmentedControl",
  component: SegmentedControl,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Escolha única entre 2 e 6 opções, com um polegar que desliza e pode ser arrastado. Diferente de Tabs, escolhe um valor e não troca de painel.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof SegmentedControl> = { render: () => <LiveExample code={code} /> };

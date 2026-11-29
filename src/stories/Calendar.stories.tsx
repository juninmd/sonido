import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Calendar } from "../index";

const code = `function Demo() {
  const [dia, setDia] = useState(new Date(2026, 10, 28));
  return (
    <Stack gap="md" align="start">
      <Card>
        <Calendar value={dia} onChange={setDia} isDisabled={(d) => d.getDay() === 0} />
      </Card>
      <Text size="xs" tone="dim">
        Domingos bloqueados. Escolhido: {dia.toLocaleDateString("pt-BR")}
      </Text>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Calendar> = {
  title: "Formulários/Calendar",
  component: Calendar,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Calendário mensal com mês e dias da semana no locale do \`SonidoProvider\`. Setas, Home/End e PageUp/PageDown navegam; \`min\`, \`max\` e \`isDisabled\` bloqueiam dias.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Calendar> = { render: () => <LiveExample code={code} /> };

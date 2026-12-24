import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { RelativeTime } from "../index";

const code = `function Demo() {
  const now = new Date("2026-12-24T18:00:00Z").getTime();
  const items = [
    { label: "Mensagem recebida", date: now - 24 * 60_000 },
    { label: "Arquivo enviado", date: now - 3 * 3600_000 },
    { label: "Deploy agendado", date: now + 2 * 3600_000 },
    { label: "Contrato renovado", date: now - 40 * 86400_000 },
  ];
  return (
    <Stack style={{ maxWidth: 420 }}>
      <Card padding="lg">
        <Stack gap="lg">
          <Stack gap="xs">
            <Text size="lg" weight="strong">Atividade recente</Text>
            <Text tone="dim">Horários relativos atualizam sozinhos. A data completa fica na dica do elemento.</Text>
          </Stack>
          <Stack gap="sm">
            {items.map((item) => (
              <Stack key={item.label} direction="row" justify="between" align="center" gap="md">
                <Text>{item.label}</Text>
                <Text tone="dim" numeric><RelativeTime date={item.date} now={now} /></Text>
              </Stack>
            ))}
          </Stack>
        </Stack>
      </Card>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof RelativeTime> = {
  title: "Exibição/RelativeTime",
  component: RelativeTime,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Data em tempo relativo próprio do idioma ("agora", "há 3 dias", "em 2 horas"), com a data absoluta na dica. Atualiza sozinho a cada 30 segundos, aceita ser congelado pela prop now e respeita o locale do SonidoProvider.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof RelativeTime> = { render: () => <LiveExample code={code} /> };

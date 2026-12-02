import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { StatusBanner } from "../index";

const code = `function Demo() {
  const online = useOnline();
  return (
    <Stack>
      <StatusBanner show={!online} sticky={false} icon={<Icon name="gear" />}>
        Sem conexão. Mostrando os dados salvos.
      </StatusBanner>
      <StatusBanner tone="info" sticky={false} icon={<Icon name="star" />}>
        Modo leitura: a sincronização volta às 22h.
      </StatusBanner>
      <StatusBanner
        tone="danger"
        sticky={false}
        action={
          <Button size="sm" variant="secondary">
            Tentar agora
          </Button>
        }
      >
        A Steam não respondeu.
      </StatusBanner>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof StatusBanner> = {
  title: "Feedback/StatusBanner",
  component: StatusBanner,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Faixa de estado do app inteiro (sem conexão, modo leitura, manutenção) acima do conteúdo. O hook \`useOnline\` diz se o navegador está online.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof StatusBanner> = { render: () => <LiveExample code={code} /> };

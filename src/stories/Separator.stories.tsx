import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Separator } from "../index";

const code = `function Demo() {
  return (
    <Stack gap="md">
      <Text>Conta</Text>
      <Separator />
      <Stack direction="row" gap="md" wrap={false}>
        <Text tone="dim">Perfil</Text>
        <Separator orientation="vertical" />
        <Text tone="dim">Segurança</Text>
        <Separator orientation="vertical" />
        <Text tone="dim">Faturamento</Text>
      </Stack>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Separator> = {
  title: "Layout/Separator",
  component: Separator,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Linha fina que separa blocos. Decorativa por padrão (\`decorative\`); com \`decorative={false}\` vira \`role="separator"\` para leitores de tela.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Separator> = { render: () => <LiveExample code={code} /> };

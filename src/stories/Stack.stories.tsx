import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Stack } from "../index";

const code = `function Demo() {
  return (
    <Stack gap="xl">
      <Stack gap="xs">
        <strong>Notificações</strong>
        <span>Escolha o que chega no seu e-mail.</span>
      </Stack>
      <Stack gap="md">
        <Switch label="Ofertas da lista de desejos" defaultChecked />
        <Switch label="Conquistas dos amigos" />
      </Stack>
      <Stack direction="row" gap="sm" align="center">
        <Text className={STACK_GROW_CLASS} tone="dim">Entrega em 2 dias úteis</Text>
        <Button variant="ghost">Alterar</Button>
      </Stack>
      <Stack direction="row" gap="sm" justify="end">
        <Button variant="ghost">Cancelar</Button>
        <Button>Salvar</Button>
      </Stack>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Stack> = {
  title: "Layout/Stack",
  component: Stack,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Empilha ou alinha filhos com espaço da escala (\`gap="xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl"\`). Use no lugar de \`div\` com \`display: flex\` e \`gap\` em px. Em \`direction="row"\` a linha quebra no celular em vez de vazar; \`justify="between"\` empurra o último item para a ponta. Um filho com \`className={STACK_GROW_CLASS}\` ocupa o espaço que sobra numa linha (campo ao lado de um botão). \`hidden\` esconde o bloco mesmo com \`direction="row"\`.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Stack> = { render: () => <LiveExample code={code} /> };

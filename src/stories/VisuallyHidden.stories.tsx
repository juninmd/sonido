import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { VisuallyHidden } from "../index";

const code = `function Demo() {
  return (
    <Stack gap="md">
      <VisuallyHidden as="a" focusable href="#conteudo">
        Pular para o conteúdo
      </VisuallyHidden>
      <Button variant="ghost">
        <Icon name="plus" />
        <VisuallyHidden>Adicionar à lista</VisuallyHidden>
      </Button>
      <Text id="conteudo" tabIndex={-1} tone="dim">
        Conteúdo principal. Use Tab a partir do topo para ver o link de pular.
      </Text>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof VisuallyHidden> = {
  title: "Layout/VisuallyHidden",
  component: VisuallyHidden,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Texto só para leitor de tela: fica na árvore de acessibilidade e some da tela. Use para dar nome a um botão só com ícone ou para o link "Pular para o conteúdo". Com \`focusable\`, o elemento aparece quando recebe foco do teclado.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof VisuallyHidden> = { render: () => <LiveExample code={code} /> };

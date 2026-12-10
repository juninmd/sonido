import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { SkipLink } from "../index";

const code = `function Demo() {
  return (
    <Stack gap="md">
      <SkipLink />
      <Text>Use Tab a partir do topo da página para ver o selo aparecer no canto.</Text>
      <Text id="conteudo" tabIndex={-1} tone="dim">
        Conteúdo principal. O salto vem para cá.
      </Text>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof SkipLink> = {
  title: "Layout/SkipLink",
  component: SkipLink,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Link "Pular para o conteúdo" (WCAG 2.4.1): invisível até receber foco do teclado, quando aparece como selo fixo no canto sem empurrar o layout. O destino padrão é \`#conteudo\`; dê \`tabIndex={-1}\` ao elemento com esse id para o foco acompanhar o salto. É a mesma peça que o bloco AppShell usa.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof SkipLink> = { render: () => <LiveExample code={code} /> };

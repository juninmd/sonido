import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Container } from "../index";

const code = `function Demo() {
  return (
    <Container size="sm" gutter={false}>
      <Card>
        <Stack gap="md">
          <strong>Formulário estreito</strong>
          <TextField label="Nome da coleção" placeholder="Ex.: Zerar em 2027" />
          <Stack direction="row" justify="end">
            <Button>Criar coleção</Button>
          </Stack>
        </Stack>
      </Card>
    </Container>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Container> = {
  title: "Layout/Container",
  component: Container,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Centraliza a página com largura máxima (\`sm\` 640px para formulário e leitura, \`md\` 960px, \`lg\` 1200px) e margem lateral responsiva. Use um por região da página.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Container> = { render: () => <LiveExample code={code} /> };

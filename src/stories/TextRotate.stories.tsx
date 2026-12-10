import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { TextRotate } from "../index";

const code = `function Demo() {
  return (
    <Stack gap="md">
      <Text size="lg">
        Painéis para <TextRotate words={["lojas", "clínicas", "escolas"]} />
      </Text>
      <Text size="lg">
        Pergunte sobre <TextRotate effect="type" words={["estoque", "vendas do mês", "clientes"]} />
      </Text>
      <Text size="lg">
        Status: <TextRotate effect="scramble" words={["compilando", "testando", "publicando"]} />
      </Text>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof TextRotate> = {
  title: "Movimento/TextRotate",
  component: TextRotate,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Alterna palavras no meio de uma frase sem mexer no layout: deslizando, datilografando ou embaralhando. Pausa com o mouse em cima.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof TextRotate> = { render: () => <LiveExample code={code} /> };

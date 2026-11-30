import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { ScrollProgress } from "../index";

const code = `function Demo() {
  return (
    <Stack gap="sm">
      <ScrollProgress label="Progresso de leitura" />
      <Text>Role a página: a barra aparece no topo depois de 5% e cresce até o fim.</Text>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof ScrollProgress> = {
  title: "Feedback/ScrollProgress",
  component: ScrollProgress,
  parameters: {
    sonido: { code },
    docs: {
      description: { component: `Barra fina no topo da página que cresce com a rolagem, para progresso de leitura.` },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof ScrollProgress> = { render: () => <LiveExample code={code} /> };

import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { ScrollStack } from "../index";

const code = `function Demo() {
  const items = ["Cadastre os produtos", "Receba pedidos", "Cobre por Pix", "Acompanhe o caixa"].map((title) => (
    <Stack key={title} gap="xs" style={{ minHeight: 140 }}>
      <Text weight="strong" size="lg">
        {title}
      </Text>
      <Text tone="dim">Role para ver o próximo passo subir.</Text>
    </Stack>
  ));
  return <ScrollStack items={items} />;
}

render(<Demo />);
`;

const meta: Meta<typeof ScrollStack> = {
  title: "Movimento/ScrollStack",
  component: ScrollStack,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Cartões que se empilham conforme a página rola. CSS puro, com os de trás encolhendo onde há animação por rolagem.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof ScrollStack> = { render: () => <LiveExample code={code} /> };

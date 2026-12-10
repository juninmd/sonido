import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { RingCarousel } from "../index";

const code = `function Demo() {
  const items = ["Pedidos", "Estoque", "Clientes", "Caixa", "Metas", "Relatórios", "Equipe"].map((name) => (
    <Card key={name}>
      <Text weight="strong">{name}</Text>
      <Text tone="dim">Resumo do dia</Text>
    </Card>
  ));
  return <RingCarousel label="Áreas da loja" items={items} />;
}

render(<Demo />);
`;

const meta: Meta<typeof RingCarousel> = {
  title: "Mídia/RingCarousel",
  component: RingCarousel,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Carrossel em anel 3D: arraste, use as setas ou toque num cartão para trazê-lo à frente.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof RingCarousel> = { render: () => <LiveExample code={code} /> };

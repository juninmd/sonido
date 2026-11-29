import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { VirtualList } from "../index";

const code = `function Demo() {
  const itens = Array.from({ length: 100000 }, (_, i) => ({ id: i, nome: "Pedido #" + (i + 1) }));
  return (
    <VirtualList
      label="Pedidos"
      items={itens}
      itemHeight={44}
      height={280}
      getKey={(p) => p.id}
      renderItem={(p, i) => (
        <span style={{ display: "flex", justifyContent: "space-between", width: "100%" }}>
          <span>{p.nome}</span>
          <Badge tone={i % 3 === 0 ? "success" : "neutral"}>{i % 3 === 0 ? "pago" : "aberto"}</Badge>
        </span>
      )}
    />
  );
}

render(<Demo />);
`;

const meta: Meta<typeof VirtualList> = {
  title: "Dados/VirtualList",
  component: VirtualList,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Lista virtualizada: só as linhas visíveis vão para o DOM. Leitores de tela recebem a posição no total.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof VirtualList> = { render: () => <LiveExample code={code} /> };

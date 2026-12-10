import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Marquee } from "../index";

const code = `function Demo() {
  const items = ["Pix aprovado", "Pedido enviado", "Estoque reposto", "Cliente novo", "Meta batida"].map(
    (text) => (
      <Card key={text}>
        <Text>{text}</Text>
      </Card>
    ),
  );
  return (
    <Stack gap="lg">
      <Marquee>{items}</Marquee>
      <Marquee direction="up" speed={25} style={{ height: 260 }}>
        {items}
      </Marquee>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Marquee> = {
  title: "Widgets/Marquee",
  component: Marquee,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Faixa infinita de qualquer conteúdo, horizontal ou vertical, com botão de pausar. Vira lista estática com movimento reduzido.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Marquee> = { render: () => <LiveExample code={code} /> };

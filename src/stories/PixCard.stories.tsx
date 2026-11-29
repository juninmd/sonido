import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { PixCard } from "../index";

const code = `function Demo() {
  return <PixCard pixKey="contato@sonido.dev" name="Sonido Pagamentos" city="Sao Paulo" amount={49.9} txid="PEDIDO42" />;
}

render(<Demo />);
`;

const meta: Meta<typeof PixCard> = {
  title: "Widgets/PixCard",
  component: PixCard,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Cobrança Pix com o copia e cola no padrão BR Code do Banco Central (com CRC16). O QR fica num slot: gere-o a partir de \`payload\` com a lib que preferir.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof PixCard> = { render: () => <LiveExample code={code} /> };

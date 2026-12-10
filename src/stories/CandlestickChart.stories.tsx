import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { CandlestickChart } from "../index";

const code = `function Demo() {
  const closes = [102, 108, 104, 111, 118, 115, 121, 117, 126, 131, 128, 135];
  const data = closes.map((close, i) => {
    const open = i === 0 ? 100 : closes[i - 1];
    return {
      label: "Dia " + (i + 1),
      open,
      close,
      high: Math.max(open, close) + 3,
      low: Math.min(open, close) - 4,
    };
  });
  return <CandlestickChart label="Cotação diária" data={data} format={formatBrl} />;
}

render(<Demo />);
`;

const meta: Meta<typeof CandlestickChart> = {
  title: "Dados/CandlestickChart",
  component: CandlestickChart,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Abertura, máxima, mínima e fechamento por período. Alta vazada e baixa cheia, com tabela para leitor de tela.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof CandlestickChart> = { render: () => <LiveExample code={code} /> };

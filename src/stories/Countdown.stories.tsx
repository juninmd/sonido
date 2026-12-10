import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Countdown } from "../index";

const code = `function Demo() {
  const [end] = useState(() => Date.now() + 2 * 86400000 + 3 * 3600000);
  return <Countdown label="Oferta termina em" to={end} />;
}

render(<Demo />);
`;

const meta: Meta<typeof Countdown> = {
  title: "Exibição/Countdown",
  component: Countdown,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Contagem regressiva em dias, horas, minutos e segundos para lançamentos e ofertas.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Countdown> = { render: () => <LiveExample code={code} /> };

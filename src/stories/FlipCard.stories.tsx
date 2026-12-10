import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { FlipCard } from "../index";

const code = `function Demo() {
  return (
    <div style={{ maxWidth: 320 }}>
      <FlipCard
        front={<Text weight="strong">Plano Pro</Text>}
        back={<Text tone="dim">Usuários ilimitados, suporte em 1 dia útil.</Text>}
      />
    </div>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof FlipCard> = {
  title: "Exibição/FlipCard",
  component: FlipCard,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: "Cartão de duas faces que vira por botão.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof FlipCard> = { render: () => <LiveExample code={code} /> };

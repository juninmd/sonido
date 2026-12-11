import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { StreakCard } from "../index";

const code = `function Demo() {
  return (
    <div style={{ maxWidth: 360 }}>
      <StreakCard
        title="Caixa fechado no prazo"
        streak={12}
        days={["seg", "ter", "qua", "qui", "sex", "sáb", "dom"].map((label, i) => ({ label, done: i < 5 }))}
      />
    </div>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof StreakCard> = {
  title: "Exibição/StreakCard",
  component: StreakCard,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: "Sequência de dias cumpridos, com a semana marcada.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof StreakCard> = { render: () => <LiveExample code={code} /> };

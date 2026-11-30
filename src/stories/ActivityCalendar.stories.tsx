import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { ActivityCalendar } from "../index";

const code = `function Demo() {
  const pad = (n) => String(n).padStart(2, "0");
  const iso = (d) => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  const start = new Date(2026, 0, 1);
  const data = Array.from({ length: 365 }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const value = Math.max(0, Math.round(3 + Math.sin(i / 5) * 2 + (i % 7 === 0 ? 4 : 0)));
    return { date: iso(d), value };
  });
  return (
    <ActivityCalendar
      start="2026-01-01"
      data={data}
      label="Ocorrências por dia em 2026"
      onSelect={() => {}}
    />
  );
}

render(<Demo />);
`;

const meta: Meta<typeof ActivityCalendar> = {
  title: "Dados/ActivityCalendar",
  component: ActivityCalendar,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component:
          "Um ano em dias: 53 semanas em colunas e sete dias em linhas, com cinco faixas por quantil. As setas andam um dia ou uma semana e cada célula anuncia data, valor e detalhe.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof ActivityCalendar> = { render: () => <LiveExample code={code} /> };

import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { EventCalendar } from "../index";

const code = `function Demo() {
  return (
    <EventCalendar
      defaultMonth="2026-03"
      events={[
        { id: "1", date: "2026-03-05", time: "09:00", title: "Entrega do fornecedor" },
        { id: "2", date: "2026-03-05", time: "14:00", title: "Treinamento" },
        { id: "3", date: "2026-03-18", title: "Inventário" },
        { id: "4", date: "2026-03-27", time: "10:00", title: "Inauguração" },
      ]}
    />
  );
}

render(<Demo />);
`;

const meta: Meta<typeof EventCalendar> = {
  title: "Dados/EventCalendar",
  component: EventCalendar,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: "Mês com compromissos marcados; o dia escolhido lista os seus por hora.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof EventCalendar> = { render: () => <LiveExample code={code} /> };

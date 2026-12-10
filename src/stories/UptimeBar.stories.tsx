import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { UptimeBar } from "../index";

const code = `function Demo() {
  const days = Array.from({ length: 45 }, (_, i) => ({
    label: "Dia " + (i + 1),
    status: i === 12 ? "down" : i === 30 || i === 31 ? "degraded" : i < 3 ? "nodata" : "ok",
  }));
  return (
    <Stack gap="lg">
      <UptimeBar label="Checkout" days={days} />
      <UptimeBar label="Pix" days={days.map((d) => ({ ...d, status: "ok" }))} />
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof UptimeBar> = {
  title: "Feedback/UptimeBar",
  component: UptimeBar,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Histórico de disponibilidade, um traço por dia, com percentual do período.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof UptimeBar> = { render: () => <LiveExample code={code} /> };

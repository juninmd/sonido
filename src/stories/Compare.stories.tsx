import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Compare } from "../index";

const code = `function Demo() {
  const panel = (title, background) => (
    <div style={{ height: 220, display: "grid", placeItems: "center", background }}>
      <Text weight="strong">{title}</Text>
    </div>
  );
  return (
    <Compare
      beforeLabel="Antes"
      afterLabel="Depois"
      before={panel("Planilha solta", "var(--sn-color-surface)")}
      after={panel("Painel organizado", "var(--sn-color-surface-hover)")}
    />
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Compare> = {
  title: "Mídia/Compare",
  component: Compare,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Antes e depois com divisor arrastável, por mouse, toque ou setas do teclado.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Compare> = { render: () => <LiveExample code={code} /> };

import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Lens } from "../index";

const code = `const horas = [30, 42, 38, 55, 61, 48, 72, 88, 100, 80, 58, 40];

function Demo() {
  return (
    <Surface padding="none" style={{ maxWidth: 520 }}>
      <Lens zoom={2} initial={{ x: 330, y: 100 }}>
        <Stack gap="sm" style={{ padding: "var(--sn-space-4)" }}>
          <Text weight="strong">Ouvintes por hora</Text>
          <Text size="xs" tone="dim">Pico às 21h, com 4,8 mil sessões simultâneas.</Text>
          <BarChart label="Ouvintes por hora" data={horas.map((v, i) => ({ label: \`\${12 + i}h\`, value: v }))} height={120} />
        </Stack>
      </Lens>
    </Surface>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Lens> = {
  title: "Dados/Lens",
  component: Lens,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Lupa arrastável com aro de vidro para inspecionar gráficos densos e mapas. Setas movem (Shift acelera), + e − mudam o zoom. A cópia ampliada fica oculta para leitor de tela.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Lens> = { render: () => <LiveExample code={code} /> };

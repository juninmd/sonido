import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { LiquidGlass } from "../index";

const code = `function Demo() {
  const rows = Array.from({ length: 9 }, (_, i) => "Pedido #" + (1040 + i) + " · Café especial 250 g · pago via Pix");
  return (
    <div style={{ position: "relative", overflow: "hidden" }}>
      <Stack gap="sm">
        {rows.map((row, i) => (
          <Stack key={row} direction="row" gap="sm" align="center">
            <span
              style={{
                width: 28,
                height: 28,
                borderRadius: 8,
                background: i % 3 === 0 ? "var(--sn-color-accent)" : "var(--sn-color-accent-2)",
              }}
            />
            <Text>{row}</Text>
          </Stack>
        ))}
      </Stack>
      <LiquidGlass style={{ position: "absolute", left: 16, right: 16, top: 90, padding: "var(--sn-space-4)" }}>
        <Stack direction="row" gap="sm" justify="between" align="center" wrap>
          <Text weight="strong">9 pedidos hoje</Text>
          <Button size="sm">Exportar</Button>
        </Stack>
      </LiquidGlass>
    </div>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof LiquidGlass> = {
  title: "Superfícies/LiquidGlass",
  component: LiquidGlass,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component:
          "Vidro que curva o fundo nas bordas. Refração no Chromium, vidro fosco nos demais, opaco com transparência reduzida.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof LiquidGlass> = { render: () => <LiveExample code={code} /> };

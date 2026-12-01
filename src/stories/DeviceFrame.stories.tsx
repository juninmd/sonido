import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { DeviceFrame } from "../index";

const code = `function Tela() {
  return (
    <Stack gap="xs" style={{ padding: "var(--sn-space-3)", height: "100%" }}>
      <Text size="xs" weight="strong">Painel</Text>
      <Text size="xs" tone="dim">Receita do mês</Text>
      <Text size="lg" weight="strong">R$ 48,2 mil</Text>
      <Sparkline fluid area label="Receita nos últimos 12 meses" data={[12, 18, 15, 22, 28, 25, 31, 35, 33, 41, 44, 48]} />
    </Stack>
  );
}

function Demo() {
  return (
    <Stack direction="row" gap="lg" align="end" justify="center">
      <DeviceFrame device="laptop" label="Painel do Sonido num notebook" style={{ width: "min(100%, 380px)" }}>
        <Tela />
      </DeviceFrame>
      <DeviceFrame device="phone" label="Painel do Sonido num celular" style={{ width: 110 }}>
        <Tela />
      </DeviceFrame>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof DeviceFrame> = {
  title: "Mídia/DeviceFrame",
  component: DeviceFrame,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Moldura de notebook ou celular em CSS puro, para documentação, landing e blocos. Com \`label\` vira ilustração (\`role="img"\`); sem ele, o conteúdo da tela continua navegável.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof DeviceFrame> = { render: () => <LiveExample code={code} /> };

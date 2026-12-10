import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Gauge } from "../index";

const code = `function Demo() {
  const [value, setValue] = useState(72);
  const zones = [
    { from: 70, tone: "warning" },
    { from: 90, tone: "danger" },
  ];
  return (
    <Stack gap="md">
      <Stack direction="row">
        <Gauge label="Disco usado" value={value} zones={zones} format={(n) => n + "%"} />
        <Gauge label="Nota da loja" value={4.7} max={5} tone="success" />
      </Stack>
      <Slider label="Uso" value={value} onChange={setValue} />
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Gauge> = {
  title: "Dados/Gauge",
  component: Gauge,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Medidor em meia-lua com faixas de cor para uso, cota ou pontuação.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Gauge> = { render: () => <LiveExample code={code} /> };

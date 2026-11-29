import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { LiveBadge } from "../index";

const code = `function Demo() {
  const [live, setLive] = useState(true);
  return (
    <Stack direction="row" gap="lg">
      <LiveBadge live={live} />
      <Stack direction="row" gap="sm" wrap={false}>
        Ana falando
        <Equalizer active={live} color="var(--sn-color-aqua)" />
      </Stack>
      <Stack direction="row" gap="sm" wrap={false}>
        Bruno
        <Equalizer active={live} color="var(--sn-color-accent-2)" />
      </Stack>
      <Switch checked={live} onChange={setLive} label="Transmitindo" />
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof LiveBadge> = {
  title: "Feedback/LiveBadge",
  component: LiveBadge,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Selo AO VIVO com ponto de tally e \`Equalizer\`, a onda de fala de 4 barras (treta-aovivo). Corrigido: com reduced-motion as barras ficam visíveis.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof LiveBadge> = { render: () => <LiveExample code={code} /> };

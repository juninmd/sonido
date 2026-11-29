import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { WeatherIcon } from "../index";

const code = `const C = [
  ["clear", "Céu limpo"],
  ["cloudy", "Nublado"],
  ["fog", "Neblina"],
  ["drizzle", "Garoa"],
  ["rain", "Chuva"],
  ["storm", "Tempestade"],
  ["snow", "Neve"],
];
function Demo() {
  return (
    <Stack gap="xl">
      {[false, true].map((night) => (
        <Grid key={String(night)} min="88px" gap="md">
          {C.map(([c, nome]) => (
            <Stack key={c} gap="xs" align="center">
              <WeatherIcon condition={c} night={night} size={44} label={nome} />
              <Text size="xs" tone="dim">{nome}</Text>
            </Stack>
          ))}
        </Grid>
      ))}
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof WeatherIcon> = {
  title: "Widgets/WeatherIcon",
  component: WeatherIcon,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Ícones SVG animados do canto-widget: raios do sol girando, nuvem que flutua, gotas e flocos caindo, raio piscando, lua com estrelas. Parados com reduced-motion.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof WeatherIcon> = { render: () => <LiveExample code={code} /> };

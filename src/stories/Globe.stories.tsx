import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Globe } from "../index";

const code = `function Demo() {
  return (
    <Globe
      label="Centros de distribuição"
      markers={[
        { label: "São Paulo", lat: -23.5, lng: -46.6 },
        { label: "Recife", lat: -8, lng: -34.9 },
        { label: "Lisboa", lat: 38.7, lng: -9.1 },
        { label: "Nova York", lat: 40.7, lng: -74 },
      ]}
      arcs={[
        [0, 1],
        [0, 2],
        [0, 3],
      ]}
    />
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Globe> = {
  title: "Dados/Globe",
  component: Globe,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Globo de pontos com marcadores e arcos. Gira arrastando, com as setas ou escolhendo um marcador.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Globe> = { render: () => <LiveExample code={code} /> };

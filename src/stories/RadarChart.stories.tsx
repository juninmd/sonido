import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { RadarChart } from "../index";

const code = `function Demo() {
  return (
    <RadarChart
      label="Notas da aula de conversa"
      showValues
      max={100}
      data={[
        { label: "Fluência", value: 82 },
        { label: "Vocabulário", value: 68 },
        { label: "Precisão", value: 54 },
        { label: "Interação", value: 76 },
      ]}
    />
  );
}

render(<Demo />);
`;

const meta: Meta<typeof RadarChart> = {
  title: "Dados/RadarChart",
  component: RadarChart,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component:
          "Radar de 3 a 8 eixos em SVG puro: grade, eixos, área da série e rótulos. Sempre inclui uma tabela acessível com os valores.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof RadarChart> = { render: () => <LiveExample code={code} /> };

export const ComValores: StoryObj<typeof RadarChart> = {
  render: () => (
    <RadarChart
      label="Habilidades"
      size={340}
      showValues
      data={[
        { label: "Escuta", value: 90 },
        { label: "Fala", value: 62 },
        { label: "Leitura", value: 84 },
        { label: "Escrita", value: 71 },
        { label: "Gramática", value: 58 },
      ]}
    />
  ),
};

export const Erro: StoryObj<typeof RadarChart> = {
  render: () => (
    <RadarChart label="Habilidades" size={340} data={[]} error="Não deu para carregar as notas." onRetry={() => {}} />
  ),
};

export const Carregando: StoryObj<typeof RadarChart> = {
  render: () => <RadarChart label="Habilidades" size={340} data={[]} loading />,
};

export const Vazio: StoryObj<typeof RadarChart> = {
  render: () => <RadarChart label="Habilidades" size={340} data={[]} emptyTitle="Nenhuma nota ainda" />,
};

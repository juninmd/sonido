import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { SmartRecommendation } from "../index";

const code = `function Demo() {
  const options = [
    { id: "incremental", label: "Sincronizar só o novo", reason: "Só 4% das linhas mudaram desde ontem.", signal: 3 },
    { id: "completa", label: "Atualizar tudo", reason: "Reconstrói cada tabela do zero.", signal: 1 },
    { id: "manual", label: "Perguntar antes", reason: "Nada roda sem a sua confirmação.", signal: 0 },
  ];
  return <SmartRecommendation options={options} onAccept={() => {}} onUndo={() => {}} />;
}

render(<Demo />);
`;

const meta: Meta<typeof SmartRecommendation> = {
  title: "Assistente/SmartRecommendation",
  component: SmartRecommendation,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Cartão de sugestão com sinal de confiança em palavras e barrinhas: a primeira opção é a recomendada, as outras ficam em "Outras opções" para trocar antes de aceitar. Aceitar confirma no lugar e oferece desfazer. Para escolhas sem favorita clara, mostre as opções lado a lado.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof SmartRecommendation> = { render: () => <LiveExample code={code} /> };

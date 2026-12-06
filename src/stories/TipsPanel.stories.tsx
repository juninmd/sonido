import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { TipsPanel } from "../index";

const code = `function Demo() {
  const tips = [
    {
      id: "busca",
      title: "Busca rápida",
      description: (
        <span>
          Aperte <Kbd>Ctrl</Kbd> <Kbd>K</Kbd> para chegar a qualquer tela.
        </span>
      ),
      action: "Experimentar",
      primary: true,
    },
    {
      id: "tema",
      title: "Troque o tema",
      description: "Oito temas com contraste conferido. O dark é o padrão.",
      action: "Ver os temas",
    },
    {
      id: "cli",
      title: "Crie um app",
      description: "npx @juninmd/sonido create meu-app sobe o Vite com o pacote.",
      action: "Começar",
    },
    {
      id: "blocos",
      title: "Blocos prontos",
      description: "Painel, login, checkout Pix e preços para começar do cópia e cola.",
      action: "Explorar",
      done: true,
    },
  ];
  return <TipsPanel tips={tips} onClose={() => {}} />;
}

render(<Demo />);
`;

const meta: Meta<typeof TipsPanel> = {
  title: "Feedback/TipsPanel",
  component: TipsPanel,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Grade de dicas curtas com uma ação cada, para apontar recursos novos no painel ou num diálogo. Ao agir, a dica vira concluída e a contagem no cabeçalho anuncia a mudança. Para passos que dependem uns dos outros, use o \`ProgressTracker\`.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof TipsPanel> = { render: () => <LiveExample code={code} /> };

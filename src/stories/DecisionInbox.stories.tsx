import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { DecisionInbox } from "../index";

const code = `function Demo() {
  const decisions = [
    {
      id: "renovar",
      title: "Renovar a assinatura do Figma?",
      detail: "12 licenças · R$ 9.600 por ano · renova em 5 dias",
      primary: "Renovar",
      secondary: "Trocar licenças",
    },
    {
      id: "remoto",
      title: "Aprovar sexta remota da equipe?",
      detail: "8 pessoas pediram · política atual permite 1 dia por semana",
      primary: "Aprovar",
      secondary: "Manter como está",
    },
    {
      id: "projeto",
      title: "Arquivar o projeto legado?",
      detail: "Sem acesso há 90 dias · 3 pessoas ainda têm link salvo",
      primary: "Arquivar",
      secondary: "Adiar",
      collapsed: true,
    },
  ];
  return <DecisionInbox decisions={decisions} onDecide={() => {}} />;
}

render(<Demo />);
`;

const meta: Meta<typeof DecisionInbox> = {
  title: "Assistente/DecisionInbox",
  component: DecisionInbox,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Decisões abertas com duas respostas rápidas cada, para aprovações, renovações e alertas de um clique. Ao responder, a linha confirma e dobra (dá para reabrir), e o título com a contagem é uma região ao vivo. Decisões que pedem formulário devem linkar para a página em vez de morar aqui.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof DecisionInbox> = { render: () => <LiveExample code={code} /> };

import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { ProgressTracker } from "../index";

const code = `function Demo() {
  const [steps, setSteps] = useState([
    { id: "importar", label: "Conectar as ferramentas que você já usa" },
    { id: "projeto", label: "Criar o primeiro projeto", done: true },
    { id: "convite", label: "Convidar alguém do time" },
    { id: "tema", label: "Escolher um tema" },
  ]);
  return <ProgressTracker steps={steps} onChange={setSteps} />;
}

render(<Demo />);
`;

const meta: Meta<typeof ProgressTracker> = {
  title: "Feedback/ProgressTracker",
  component: ProgressTracker,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component:
          `Checklist de primeiros passos com barra de progresso: cada passo é uma caixa de seleção ("feito" risca o rótulo e desenha o visto) e a barra anuncia "x de y". O ` +
          "`autoPlay`" +
          ` marca um passo por vez para demonstração e para na primeira interação. Para passos em ordem obrigatória, use o \`Stepper\`.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof ProgressTracker> = { render: () => <LiveExample code={code} /> };

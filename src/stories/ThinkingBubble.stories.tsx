import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { ThinkingBubble } from "../index";

const code = `function Demo() {
  const [long, setLong] = useState(false);
  return (
    <Stack direction="row" gap="xl" align="start">
      <ThinkingBubble
        long={long}
        transcript="Qual é a previsão para amanhã em Franca?"
        tool="weather.forecast"
        steps={[
          { id: 1, label: "Entender o pedido", status: "done" },
          { id: 2, label: "Buscar a previsão", status: "active" },
          { id: 3, label: "Responder em voz", status: "pending" },
        ]}
      />
      <Stack>
        <Stack direction="row">
          <BreathingDots />
          <OrbitSpinner />
        </Stack>
        <Switch checked={long} onChange={setLong} label="Demorando (órbita)" />
      </Stack>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof ThinkingBubble> = {
  title: "Assistente/ThinkingBubble",
  component: ThinkingBubble,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Bolha de "pensando" do mika: vidro com uma mancha em gradiente, \`BreathingDots\` (ou \`OrbitSpinner\` quando demora), a fala ouvida, a ferramenta em uso e os passos (pendente, ativo, feito, erro). Os pontos param e continuam visíveis com reduced-motion.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof ThinkingBubble> = { render: () => <LiveExample code={code} /> };

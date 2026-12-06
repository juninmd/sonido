import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { ThinkingLoader } from "../index";

const code = `function Demo() {
  return (
    <Stack gap="md">
      <ThinkingLoader phases={["Pensando", "Buscando na web", "Lendo as fontes", "Escrevendo a resposta"]} interval={1600} />
      <ThinkingLoader done doneLabel="Pensou por 4,2s" />
      <ThinkingLoader variant="plain" size="sm" loop phases={["Procurando", "Comparando", "Resumindo"]} interval={1200} />
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof ThinkingLoader> = {
  title: "Assistente/ThinkingLoader",
  component: ThinkingLoader,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component:
          `Pílula de espera entre enviar o prompt e o primeiro token: spinner de oito raios e rótulo que passa pelas fases (ou índice controlado), até virar check com o tempo decorrido quando \`done\`. É um ` +
          "`status`" +
          ` educado para leitores de tela. Para ver fontes e cada passo, use o \`ThinkingBubble\`.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof ThinkingLoader> = { render: () => <LiveExample code={code} /> };

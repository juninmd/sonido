import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Captions } from "../index";

const code = `function Demo() {
  const [offset, setOffset] = useState(0);
  const cues = [
    { start: 0, end: 3.2, text: "Agora a gente entra na casa." },
    { start: 3.2, end: 6.8, text: "A luz da sala estava apagada." },
    { start: 6.8, end: 9.4, text: "Ninguém respondeu." },
  ];
  return (
    <Captions
      cues={cues}
      activeIndex={1}
      offsetMs={offset}
      onOffsetChange={setOffset}
      size="md"
      background={60}
      captionsStyle={{ letterSpacing: "0.01em" }}
    />
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Captions> = {
  title: "Mídia/Captions",
  component: Captions,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component:
          "Faixa de legenda sobre o vídeo: uma fala por vez, com tamanho, cor e opacidade de fundo. Com `onOffsetChange`, adianta ou atrasa em passos de 100 ms.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Captions> = { render: () => <LiveExample code={code} /> };

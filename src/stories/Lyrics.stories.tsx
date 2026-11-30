import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Lyrics } from "../index";

const code = `function Demo() {
  const [active, setActive] = useState(2);
  const lines = [
    { time: 0, text: "(intro)" },
    { time: 12, text: "I'm giving you a night call" },
    { time: 16, text: "to tell you how I feel" },
    { time: 21, text: "I want to drive you through the night" },
    { time: 26, text: "down the hills" },
  ];
  return (
    <Lyrics
      lines={lines}
      activeIndex={active}
      onSeek={(seconds) => setActive(lines.findIndex((line) => line.time === seconds))}
      source="LRCLIB"
    />
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Lyrics> = {
  title: "Mídia/Lyrics",
  component: Lyrics,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component:
          "Letra sincronizada: a linha ativa fica centralizada e clicável, e buscar um verso chama `onSeek`. Sem `time` nas linhas, é texto puro, sem sincronia falsa.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Lyrics> = { render: () => <LiveExample code={code} /> };

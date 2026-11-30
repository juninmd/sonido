import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { AudioClipPlayer } from "../index";

const code = `function Demo() {
  return (
    <AudioClipPlayer
      src="https://example.com/frase.mp3"
      label="Frase em inglês: I have been learning English for two years."
      attribution="Tatoeba, CC BY 2.0"
      rates={[1, 0.75]}
    />
  );
}

render(<Demo />);
`;

const meta: Meta<typeof AudioClipPlayer> = {
  title: "Mídia/AudioClipPlayer",
  component: AudioClipPlayer,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component:
          "Player de um trecho curto: áudio nativo com controles e um botão que alterna a velocidade (1× e 0.75× por padrão). A atribuição fica ao lado, obrigatória em clips de terceiros.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof AudioClipPlayer> = { render: () => <LiveExample code={code} /> };

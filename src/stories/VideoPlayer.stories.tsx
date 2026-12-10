import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { VideoPlayer } from "../index";

const code = `function Demo() {
  return (
    <VideoPlayer
      label="Apresentação do produto"
      src="data:video/mp4;base64,"
      tracks={[{ src: "data:text/vtt,WEBVTT", lang: "pt-BR", label: "Português" }]}
    />
  );
}

render(<Demo />);
`;

const meta: Meta<typeof VideoPlayer> = {
  title: "Mídia/VideoPlayer",
  component: VideoPlayer,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Vídeo já ligado aos controles do Sonido: busca, volume, velocidade, legendas, picture-in-picture, tela cheia e atalhos.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof VideoPlayer> = { render: () => <LiveExample code={code} /> };

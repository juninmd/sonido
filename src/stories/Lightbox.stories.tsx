import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Lightbox } from "../index";

const code = `function Demo() {
  const mk = (n) => {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500"><rect width="800" height="500" fill="hsl(' + n * 70 + ',60%,45%)"/><text x="400" y="270" font-size="80" fill="white" text-anchor="middle">' + n + "</text></svg>";
    return { url: "data:image/svg+xml;utf8," + encodeURIComponent(svg), alt: "Imagem " + n, credit: "Sonido" };
  };
  const images = [1, 2, 3, 4].map(mk);
  return <ImageGallery images={images} label="Galeria de exemplo" />;
}

render(<Demo />);
`;

const meta: Meta<typeof Lightbox> = {
  title: "Superfícies/Lightbox",
  component: Lightbox,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Visualizador de imagens em tela cheia (Lightbox) e a faixa de miniaturas que o abre (ImageGallery). Setas e deslize navegam; Esc fecha só o visualizador.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Lightbox> = { render: () => <LiveExample code={code} /> };

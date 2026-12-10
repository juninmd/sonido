import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { ExpandGallery } from "../index";

const code = `const art = (a, b) =>
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><defs><linearGradient id="g" x2="1" y2="1">' +
      '<stop stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient></defs>' +
      '<rect width="600" height="400" fill="url(#g)"/><circle cx="430" cy="130" r="70" fill="white" opacity="0.7"/>' +
      '<path d="M0 400 220 200 360 330 450 250 600 400Z" fill="black" opacity="0.35"/></svg>',
  );

function Demo() {
  return (
    <ExpandGallery
      items={[
        { title: "Serra", description: "Trilha de dois dias", src: art("#315c8c", "#7b4fb0") },
        { title: "Litoral", description: "Praia e barco", src: art("#0f7c74", "#2f9bd0") },
        { title: "Sertão", description: "Estrada e céu", src: art("#a8562a", "#c99a2e") },
        { title: "Mata", description: "Cachoeiras", src: art("#2c6b3f", "#7ca63a") },
      ]}
    />
  );
}

render(<Demo />);
`;

const meta: Meta<typeof ExpandGallery> = {
  title: "Mídia/ExpandGallery",
  component: ExpandGallery,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Painéis lado a lado em que o escolhido se abre, por mouse, toque ou teclado. Empilha no celular.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof ExpandGallery> = { render: () => <LiveExample code={code} /> };

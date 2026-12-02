import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { DropOverlay } from "../index";

const code = `function Demo() {
  const [files, setFiles] = useState([]);
  return (
    <Stack>
      <Text>Arraste imagens para qualquer lugar da página.</Text>
      <Text tone="dim">{files.length ? files.map((f) => f.name).join(", ") : "Nada solto ainda."}</Text>
      <DropOverlay
        accept={["image/*"]}
        hint="A imagem vira a capa do jogo aberto."
        icon={<Icon name="star" />}
        onDrop={setFiles}
      />
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof DropOverlay> = {
  title: "Dados/DropOverlay",
  component: DropOverlay,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Camada de "solte aqui" na janela inteira. Filtra por \`accept\`; \`active\` controla por fora quando o drop é nativo (Tauri). Mantenha um \`FileUpload\` como caminho por teclado.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof DropOverlay> = { render: () => <LiveExample code={code} /> };

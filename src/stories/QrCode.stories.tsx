import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { QrCode } from "../index";

const code = `function Demo() {
  const [text, setText] = useState("https://juninmd.github.io/sonido/");
  return (
    <Stack gap="md" align="start">
      <QrCode value={text} label="Abrir a documentação" />
      <TextField label="Conteúdo" value={text} maxLength={200} onChange={(e) => setText(e.target.value)} />
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof QrCode> = {
  title: "Exibição/QrCode",
  component: QrCode,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `QR Code em SVG sem dependência, para link ou Pix copia e cola.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof QrCode> = { render: () => <LiveExample code={code} /> };

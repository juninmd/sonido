import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { FileUpload } from "../index";

const code = `function Demo() {
  const [files, setFiles] = useState([
    new File(["x".repeat(182000)], "nota-fiscal-novembro.pdf"),
    new File(["x".repeat(48000)], "comprovante.png"),
  ]);
  return (
    <div style={{ maxWidth: 420 }}>
      <FileUpload label="Comprovantes" files={files} onChange={setFiles} accept="image/*,.pdf" maxSize={5 * 1024 * 1024} hint="PDF ou imagem, até 5 MB." />
    </div>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof FileUpload> = {
  title: "Formulários/FileUpload",
  component: FileUpload,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Área de soltar arquivos sobre o input de arquivo nativo. Recusa arquivos acima de \`maxSize\` com aviso.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof FileUpload> = { render: () => <LiveExample code={code} /> };

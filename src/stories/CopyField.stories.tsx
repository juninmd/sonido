import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { CopyField } from "../index";

const code = `function Demo() {
  return (
    <CopyField
      label="Link personalizado"
      value="https://app.exemplo.com/addon/qualities=4k,1080p,720p|audio=dublado,legendado|fallback=1/manifest.json"
    />
  );
}

render(<Demo />);
`;

const meta: Meta<typeof CopyField> = {
  title: "Formulários/CopyField",
  component: CopyField,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Campo só de leitura com botão de copiar. O valor quebra em linhas, o botão confirma só quando a cópia termina e o resultado é anunciado a leitores de tela.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof CopyField> = { render: () => <LiveExample code={code} /> };

import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { ThemeEditor } from "../index";

const code = `function Demo() {
  return (
    <ThemeEditor
      name="minha-marca"
      onApply={(vars) => {
        for (const [k, v] of Object.entries(vars)) document.documentElement.style.setProperty(k, v);
      }}
    />
  );
}

render(<Demo />);
`;

const meta: Meta<typeof ThemeEditor> = {
  title: "Temas/ThemeEditor",
  component: ThemeEditor,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component:
          "Editor de tema ao vivo: parte de um dos 10 temas, troca as cores (ação, foco, progresso, destaque, fundo, superfície, texto), o raio e a fonte de títulos, mostra o contraste AA de cada par e gera o CSS com os tokens `--sn-*`. `onApply` recebe as variáveis para aplicar na página.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof ThemeEditor> = { render: () => <LiveExample code={code} /> };

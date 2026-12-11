import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Terminal } from "../index";

const code = `function Demo() {
  return (
    <Terminal
      label="Instalação"
      copyable
      lines={[
        { kind: "command", text: "npm install @juninmd/sonido" },
        { text: "added 1 package in 2s" },
        { kind: "command", text: "npx sonido lint src" },
        { kind: "error", text: "src/App.tsx: botão sem type" },
      ]}
    />
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Terminal> = {
  title: "Exibição/Terminal",
  component: Terminal,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: "Saída de terminal com os comandos separados da resposta.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Terminal> = { render: () => <LiveExample code={code} /> };

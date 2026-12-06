import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { ToolCallCard } from "../index";

const code = `function Demo() {
  return (
    <ToolCallGroup defaultOpen>
      <ToolCallCard
        name="search_web"
        summary="Preço do Sonido no npm"
        status="success"
        duration={842}
        args={{ query: "@juninmd/sonido", limit: 3 }}
        result={{ name: "@juninmd/sonido", version: "2.47.0" }}
        defaultOpen
      />
      <ToolCallCard
        name="read_file"
        summary="package.json"
        status="success"
        duration={120}
        args={{ path: "package.json" }}
        result="linhas 1 a 40 de package.json"
      />
      <ToolCallCard
        name="run_tests"
        summary="vitest run"
        status="running"
        duration={2400}
        args={{ command: "npm run test" }}
      />
      <ToolCallCard
        name="deploy"
        summary="Publicar no npm"
        status="error"
        duration={3100}
        args={{ tag: "latest" }}
        error="Token sem permissão de publicação."
        onRetry={() => {}}
        defaultOpen
      />
    </ToolCallGroup>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof ToolCallCard> = {
  title: "Assistente/ToolCallCard",
  component: ToolCallCard,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Uma chamada de ferramenta do agente em uma linha: nome, resumo, estado e duração, com cronômetro ao vivo enquanto roda. Ao abrir, mostra argumentos e resultado em \`CodeBlock\` com cópia separada, a mensagem de erro com botão de tentar de novo, e abre sozinho quando falha. O \`ToolCallGroup\` resume várias chamadas sob um cabeçalho que conta quantas foram e quanto levaram no total.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof ToolCallCard> = { render: () => <LiveExample code={code} /> };

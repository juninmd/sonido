import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { CommentThread } from "../index";

const code = `function Demo() {
  const me = { name: "Lena Hartmann" };
  const atlas = { name: "Atlas", assistant: true };
  const initial = [
    {
      id: "1",
      author: me,
      text: "@Atlas confere o ciclo de vida do token nos testes?",
      createdAt: "agora",
    },
    {
      id: "2",
      author: atlas,
      text: "Confirmei: o token expira em 15 minutos e o refresh roda no interceptor.",
      createdAt: "há 1 min",
      status: {
        label: "Buscou em 4 arquivos",
        details: "src/auth/token.ts, src/auth/interceptor.ts, test/auth.spec.ts",
      },
    },
  ];
  return (
    <CommentThread
      messages={initial}
      currentUser={me}
      assistant={atlas}
      onClose={() => {}}
      onReply={async (text) => {
        await new Promise((r) => setTimeout(r, 700));
        return {
          id: "r" + Date.now(),
          author: atlas,
          text: "Recebido. Vou verificar " + text + " e já respondo aqui.",
          createdAt: "agora",
        };
      }}
    />
  );
}

render(<Demo />);
`;

const meta: Meta<typeof CommentThread> = {
  title: "Assistente/CommentThread",
  component: CommentThread,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Uma conversa anexa a uma seleção ou célula: autor, hora, menções destacadas e a linha de status do assistente com detalhes dobráveis. Responder com Enter posta a mensagem e, se \`onReply\` devolver uma mensagem, ela entra na sequência com o assistente "pensando" no meio. Para um feed de muitos comentários, monte a lista com este bloco por item.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof CommentThread> = { render: () => <LiveExample code={code} /> };

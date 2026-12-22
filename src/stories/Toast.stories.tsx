import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { ToastProvider } from "../index";

const code = `function Inner() {
  const t = useToast();
  return (
    <Stack direction="row">
      <Button
        onClick={() => {
          t({ title: "Jogo adicionado", description: "Hades está na sua biblioteca." });
        }}
      >
        Toast
      </Button>
      <Button
        variant="secondary"
        onClick={() => {
          t({ title: "Salvo", tone: "success" });
        }}
      >
        Sucesso
      </Button>
      <Button
        variant="secondary"
        onClick={() => {
          t({
            title: "Falha ao sincronizar",
            description: "Sem conexão com a Steam.",
            tone: "danger",
            action: { label: "Tentar", onClick: () => {} },
          });
        }}
      >
        Erro
      </Button>
      <Button
        variant="secondary"
        onClick={() => {
          t({
            title: "Movimento detectado",
            description: "Câmera da sala gravou um clipe.",
            tone: "danger",
            media: (
              <div style={{ width: "100%", height: "100%", background: "linear-gradient(135deg, #7c5cff, #ff3d6e)" }} />
            ),
          });
        }}
      >
        Com mídia
      </Button>
      <Button
        variant="secondary"
        onClick={() => {
          t.success("3 faixas arquivadas", { action: { label: "Desfazer", onClick: () => {} }, duration: 7000 });
        }}
      >
        Com desfazer
      </Button>
      <Button
        onClick={() => {
          t.promise(new Promise((ok) => setTimeout(() => ok(97), 1800)), {
            loading: "Enviando build…",
            success: (n) => \`Build enviado: \${n} componentes\`,
            error: "Build falhou",
          });
        }}
      >
        Promessa
      </Button>
    </Stack>
  );
}
function Demo() {
  return (
    <ToastProvider position="bottom-right" visibleToasts={3}>
      <Inner />
    </ToastProvider>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof ToastProvider> = {
  title: "Feedback/Toast",
  component: ToastProvider,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `\`ToastProvider\` uma vez no app (escolha \`position\`, \`visibleToasts\` e \`expand\`) e \`useToast()\` para disparar: \`toast({...})\`, \`toast.success\`, \`toast.error\`, \`toast.info\`, \`toast.warning\`, \`toast.promise\` (carregando e depois sucesso ou erro), \`toast.update\` e \`toast.dismiss\`. Os toasts se empilham; passe o mouse ou foque para abrir a pilha, o que também pausa o tempo (a barra do rodapé). Com tom, descrição, mídia e ação opcionais. Com um diálogo aberto, aparecem dentro dele e continuam clicáveis. Anunciados por \`aria-live\`.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof ToastProvider> = { render: () => <LiveExample code={code} /> };

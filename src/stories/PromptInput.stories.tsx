import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { PromptInput } from "../index";

const code = `function Demo() {
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState("");
  return (
    <Stack gap="md">
      <PromptInput
        label="Mensagem para o assistente"
        placeholder="Pergunte alguma coisa"
        accept="image/*,.pdf,.csv"
        busy={busy}
        onStop={() => setBusy(false)}
        onSubmit={(text, files) => {
          setSent(text || files.length + " anexo(s)");
          setBusy(true);
        }}
        tools={<Badge tone="violet">Modo análise</Badge>}
      />
      <Text tone="dim" size="xs">
        {sent ? "Enviado: " + sent : "Nada enviado ainda."}
      </Text>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof PromptInput> = {
  title: "Assistente/PromptInput",
  component: PromptInput,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Compositor de mensagem: cresce com o texto, Enter envia, Shift+Enter quebra linha, aceita anexos e troca enviar por parar durante a resposta.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof PromptInput> = { render: () => <LiveExample code={code} /> };

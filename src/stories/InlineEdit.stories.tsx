import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { InlineEdit } from "../index";

const code = `function Demo() {
  const [project, setProject] = useState("Portal do cliente");
  const [note, setNote] = useState("");
  const [status, setStatus] = useState("Nome salvo no projeto.");
  async function saveProject(next) {
    await new Promise((resolve) => setTimeout(resolve, 400));
    if (!next.includes(" ")) throw new Error("Use pelo menos duas palavras.");
    setProject(next);
    setStatus(\`Nome atualizado para "\${next}".\`);
  }
  return (
    <Stack style={{ maxWidth: 460 }} gap="lg">
      <Card padding="lg">
        <Stack gap="md">
          <Stack gap="xs">
            <Text weight="strong">Dados do projeto</Text>
            <Text size="xs" tone="dim">
              Clique no lápis para editar no lugar. Enter salva, Esc cancela.
            </Text>
          </Stack>
          <Stack gap="xs">
            <Text size="xs" tone="dim">Nome do projeto</Text>
            <InlineEdit
              label="Nome do projeto"
              value={project}
              onSave={saveProject}
              maxLength={40}
              required
            />
          </Stack>
          <Stack gap="xs">
            <Text size="xs" tone="dim">Observação</Text>
            <InlineEdit
              label="Observação"
              value={note}
              emptyText="Adicionar observação"
              placeholder="Escreva uma observação curta"
              maxLength={80}
              onSave={(next) => setNote(next)}
            />
          </Stack>
          <Text size="xs" tone="dim">{status}</Text>
        </Stack>
      </Card>
      <Card padding="lg">
        <Stack gap="md">
          <Text weight="strong">Salvamento com validação do servidor</Text>
          <InlineEdit
            label="Nome da conta"
            value="Conta principal"
            onSave={async (next) => {
              await new Promise((resolve) => setTimeout(resolve, 250));
              if (!next.includes(" ")) throw new Error("Use pelo menos duas palavras.");
            }}
          />
          <Text size="xs" tone="dim">
            Digite uma frase separada por espaços para simular o sucesso, ou uma palavra só para ver o erro do servidor.
          </Text>
        </Stack>
      </Card>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof InlineEdit> = {
  title: "Formulários/InlineEdit",
  component: InlineEdit,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Edição no lugar para nomes, títulos e anotações: o valor vira campo ao clicar no lápis, confirma com Enter ou "Salvar", volta com Esc ou "Cancelar" e devolve o foco ao botão. Salvamento assíncrono mostra progresso, valida vazio e mantém a edição aberta quando o servidor rejeita.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof InlineEdit> = { render: () => <LiveExample code={code} /> };

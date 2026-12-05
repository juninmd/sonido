import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { TextArea } from "../index";

const code = `function Demo() {
  const [text, setText] = useState("Resumo curto da coleção em duas linhas.");
  const [saved, setSaved] = useState("");
  return (
    <Stack gap="xl">
      <Grid min="260px">
        <TextArea
          label="Resumo da coleção"
          hint="Aparece no topo da biblioteca. Ctrl+Enter salva."
          placeholder="Escreva em até duas linhas..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={200}
          counter
          expandable
          onSubmitShortcut={(value) => setSaved(value)}
        />
        <TextArea
          label="Notas internas"
          optional
          placeholder="Só a equipe vê isto."
          minRows={2}
          maxRows={4}
        />
      </Grid>
      {saved && <Text tone="dim">Salvo: {saved}</Text>}
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof TextArea> = {
  title: "Formulários/TextArea",
  component: TextArea,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Área de texto multilinha no mesmo visual do \`TextField\`: rótulo, dica, erro e contador ligados por \`aria-describedby\`. Ela cresce com o texto entre \`minRows\` e \`maxRows\` e depois rola por dentro; \`expandable\` dá mais espaço com um botão, e Ctrl+Enter (Cmd+Enter no Mac) chama \`onSubmitShortcut\` sem trocar a quebra de linha do Enter.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof TextArea> = { render: () => <LiveExample code={code} /> };

import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { InputGroup } from "../index";

const code = `function Demo() {
  const [link, setLink] = useState("minha-colecao");
  const { state, copy } = useCopy();
  return (
    <Stack gap="md" style={{ maxWidth: 420 }}>
      <InputGroup>
        <InputGroup.Text>sonido.dev/</InputGroup.Text>
        <InputGroup.Input
          aria-label="Endereço da coleção"
          value={link}
          onChange={(e) => setLink(e.target.value)}
        />
        <InputGroup.Button onClick={() => copy(link)}>{state === "copied" ? "Copiado" : "Copiar"}</InputGroup.Button>
      </InputGroup>
      <InputGroup>
        <InputGroup.Addon>R$</InputGroup.Addon>
        <InputGroup.Input aria-label="Valor" inputMode="decimal" placeholder="0,00" />
        <InputGroup.Addon align="inline-end">BRL</InputGroup.Addon>
      </InputGroup>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof InputGroup> = {
  title: "Formulários/InputGroup",
  component: InputGroup,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Campo com texto, ícone ou botão colados na mesma borda. Use \`InputGroup.Input\` como o único campo de texto do grupo; os demais elementos são decorativos ou botões.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof InputGroup> = { render: () => <LiveExample code={code} /> };
